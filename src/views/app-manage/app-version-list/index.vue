<template>
  <div class="search">
    <Card>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="85" :model="searchForm" inline>
          <!--          <FormItem label="平台类型" prop="type" class="form-item-box">-->
          <!--            <Select-->
          <!--              v-model="searchForm.type"-->
          <!--              class="inputWidth180"-->
          <!--              placeholder="请选择"-->
          <!--            >-->
          <!--              <Option-->
          <!--                :key="item.code"-->
          <!--                :value="Number(item.code)"-->
          <!--                v-for="item in dictPlatformStatus"-->
          <!--              >-->
          <!--                {{ item.label }}-->
          <!--              </Option>-->
          <!--            </Select>-->
          <!--          </FormItem>-->
          <FormItem label="版本号" prop="version" class="form-item-box">
            <Input
              v-model="searchForm.version"
              class="inputWidth180"
              placeholder="请输入版本号"
              type="text"
            />
          </FormItem>
          <!--          <FormItem label="build号" prop="buildId" class="form-item-box">-->
          <!--            <Input-->
          <!--              v-model="searchForm.buildId"-->
          <!--              class="inputWidth180"-->
          <!--              placeholder="请输入build号"-->
          <!--              type="text"-->
          <!--            />-->
          <!--          </FormItem>-->
          <FormItem label="更新类型" prop="updateType" class="form-item-box">
            <Select
              v-model="searchForm.updateType"
              class="inputWidth180"
              placeholder="请选择"
            >
              <Option
                :key="item.code"
                :value="Number(item.code)"
                v-for="item in dictForceStatus"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <FormItem class="br" style="margin-left: -35px">
            <Button icon="ios-search" type="primary" @click="handleSearch"
              >搜索</Button
            >
            <Button @click="handleReset">重置</Button>
          </FormItem>
        </Form>
      </Row>
      <Row class="operation">
        <Button icon="md-refresh" @click="handleReset">刷新</Button>
        <Button icon="md-add" type="primary" @click="add" v-has="'add'"
          >新增APP链接</Button
        >
      </Row>
      <Table
        :height="tableHeight()"
        style="overflowy: auto"
        ref="table"
        :columns="columns"
        :data="dataList"
        :loading="loading"
        border
      ></Table>
      <Row class="page" justify="end" type="flex">
        <Page
          :current="searchForm.page"
          :page-size="searchForm.pageSize"
          :page-size-opts="[10, 20, 50]"
          :total="total"
          show-elevator
          show-sizer
          show-total
          size="small"
          @on-change="changePage"
          @on-page-size-change="changePageSize"
        ></Page>
      </Row>
    </Card>

    <!--新增，编辑-->
    <addEditModal
      v-model="visible"
      :data="form"
      :type="showType"
      @on-submit="getDataList"
    />
  </div>
</template>

<script>
import addEditModal from "./modal/addEditModal.vue";
import mixins from "@views/mixins";
import permissionsMins from "@views/permissionsMins";
import { getVersionList, versionDelete } from "@/api/app-api";
import {
  dictForceStatus,
  dictPlatformStatus,
  getLabel,
  getLabelColor,
  tableHeight,
} from "@/libs/dict";
import { convertEmptyStringsToNull } from "@/libs/util";

export default {
  name: "app-version-list",
  mixins: [mixins, permissionsMins],
  components: {
    addEditModal,
  },
  computed: {
    dictPlatformStatus() {
      return dictPlatformStatus;
    },
    dictForceStatus() {
      return dictForceStatus;
    },
  },
  data() {
    return {
      drop: true,
      dropDownContent: "收起",
      dropDownIcon: "ios-arrow-up",
      showType: "1",
      visible: false,
      loading: true,
      searchForm: {
        // type: null, // 1 : IOS  2 Android
        version: null,
        // buildId: null,
        updateType: null, // 1 : 强制更新  0 否
      },
      form: {},
      columns: [
        {
          type: "index",
          width: 60,
          align: "center",
          fixed: "left",
        },
        // {
        //   title: "平台类型",
        //   key: "type",
        //   align: "center",
        //   render: (h, { row }) => {
        //     return h(
        //       "Tag",
        //       {
        //         props: {
        //           color: getLabelColor(dictPlatformStatus, row.type),
        //         },
        //       },
        //       getLabel(dictPlatformStatus, row.type)
        //     );
        //   },
        // },
        {
          title: "版本号",
          key: "version",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.version || "--");
          },
        },
        // {
        //   title: "build号",
        //   key: "buildId",
        //   align: "center",
        //   render: (h, { row }) => {
        //     return h("div", row.buildId || "--");
        //   },
        // },
        {
          title: "下载地址",
          key: "downLoadUrl",
          align: "center",
          width: 350,
          render: (h, { row }) => {
            return h("div", row.downLoadUrl || "--");
          },
        },
        {
          title: "版本描述",
          key: "desc",
          align: "center",
          width: 500,
          render: (h, { row }) => {
            return h("div", row.desc || "--");
          },
        },
        {
          title: "更新类型",
          key: "updateType",
          align: "center",
          render: (h, { row }) => {
            return h(
              "Tag",
              {
                props: {
                  color: getLabelColor(dictForceStatus, row.updateType),
                },
              },
              getLabel(dictForceStatus, row.updateType)
            );
          },
        },
        {
          title: "创建时间",
          key: "createdTime",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.createdTime || "--");
          },
        },
        {
          title: "操作",
          key: "action",
          width: 110,
          align: "center",
          fixed: "right",
          render: (h, { row }) => {
            return h("div", { style: { margin: "5px" } }, [
              this.permissions.includes("edit") &&
                h(
                  "Button",
                  {
                    props: {
                      type: "default",
                      size: "small",
                      icon: "ios-create-outline",
                    },
                    style: { marginRight: "5px", marginTop: "5px" },
                    on: {
                      click: () => {
                        this.edit(row);
                      },
                    },
                  },
                  "编辑"
                ),
              this.permissions.includes("delete") &&
                h(
                  "Button",
                  {
                    props: {
                      type: "error",
                      size: "small",
                      icon: "ios-trash-outline",
                    },
                    style: { marginRight: "5px", marginTop: "8px" },
                    on: {
                      click: () => {
                        this.remove(row);
                      },
                    },
                  },
                  "删除"
                ),
            ]);
          },
        },
      ],
    };
  },
  methods: {
    tableHeight() {
      return tableHeight;
    },
    changePage(v) {
      this.searchForm.page = v;
      this.getDataList();
    },
    changePageSize(v) {
      this.searchForm.pageSize = v;
      this.getDataList();
    },
    getDataList() {
      // 多条件搜索用户列表
      this.loading = true;
      const params = convertEmptyStringsToNull(this.searchForm);
      getVersionList(params).then((res) => {
        this.loading = false;
        if (res.code === 200) {
          this.dataList = res.result.records;
          this.total = res.result.total;
          if (this.dataList.length == 0 && this.searchForm.page > 1) {
            this.searchForm.page -= 1;
            this.getDataList();
          }
        }
      });
    },
    handleSearch() {
      this.searchForm.page = 1;
      this.getDataList();
    },
    handleReset() {
      this.$refs.searchForm.resetFields();
      this.searchForm.page = 1;
      this.searchForm.pageSize = 10;
      // 重新加载数据
      this.getDataList();
    },
    // 删除
    remove(row) {
      this.$Modal.confirm({
        title: `温馨提示`,
        content: `删除后无法恢复，请谨慎操作!`,
        loading: true,
        onOk: () => {
          versionDelete({ id: row.id })
            .then((res) => {
              this.$Modal.remove();
              if (res.success) {
                this.$Message.success("删除成功");
                this.getDataList();
              }
            })
            .finally(() => {
              this.$Modal.remove();
            });
        },
      });
    },
    add() {
      this.showType = "0";
      this.visible = true;
    },
    // 编辑
    edit(v) {
      for (let attr in v) {
        if (v[attr] == null) {
          v[attr] = "";
        }
      }
      let str = JSON.stringify(v);
      let data = JSON.parse(str);
      this.form = data;
      this.showType = "1";
      this.visible = true;
    },
  },
  mounted() {
    this.getDataList();
  },
};
</script>
