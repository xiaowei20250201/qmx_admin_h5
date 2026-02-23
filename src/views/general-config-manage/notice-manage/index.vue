<template>
  <div class="search">
    <Card>
      <div class="tab-box-v">
        <Tabs type="card" @on-click="tabChange" v-model="tabInitValue">
          <TabPane label="全部"></TabPane>
          <TabPane
            :label="item.label"
            v-for="item in dictNoticeType()"
          ></TabPane>
        </Tabs>
      </div>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="90" :model="searchForm" inline>
          <FormItem label="公告标题" prop="title" class="form-item-box">
            <Input
              v-model="searchForm.title"
              class="inputWidth180"
              clearable
              placeholder="请输入公告标题"
              type="text"
            />
          </FormItem>
          <!--          <FormItem label="公告类型" prop="type" class="form-item-box">-->
          <!--            <Select-->
          <!--              v-model="searchForm.type"-->
          <!--              class="inputWidth180"-->
          <!--              clearable-->
          <!--              placeholder="请选择"-->
          <!--            >-->
          <!--              &lt;!&ndash; 类型 1: 公告 2：活动 3: 新闻&ndash;&gt;-->
          <!--              <Option-->
          <!--                :value="Number(item.code)"-->
          <!--                v-for="item in dictNoticeType()"-->
          <!--                :key="item.code"-->
          <!--              >-->
          <!--                {{ item.label }}-->
          <!--              </Option>-->
          <!--            </Select>-->
          <!--          </FormItem>-->
          <FormItem label="状态" prop="status" class="form-item-box">
            <Select
              v-model="searchForm.status"
              class="inputWidth180"
              clearable
              placeholder="请选择"
            >
              <Option
                :value="Number(item.code)"
                v-for="item in dictDefaultReverseType()"
                :key="item.code"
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
          >添加</Button
        >
      </Row>
      <Table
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
      @on-submit="addEditRest"
    />
  </div>
</template>

<script>
import addEditModal from "./modal/addEditModal.vue";
import mixins from "@views/mixins";
import permissionsMins from "@views/permissionsMins";
import { getNoticeConfigs, noticeDelete, noticeUpdate } from "@/api/app-api";
import {
  dictDefaultReverseType,
  dictIsShowWindow,
  dictNoticeType,
  getLabel,
  getLabelColor,
} from "@/libs/dict";
import { convertEmptyStringsToNull, viewImage } from "@/libs/util";
export default {
  name: "notice-manage",
  mixins: [mixins, permissionsMins],
  components: {
    addEditModal,
  },
  data() {
    return {
      drop: true,
      dropDownContent: "收起",
      dropDownIcon: "ios-arrow-up",
      showType: "1",
      visible: false,
      loading: true,
      tabInitValue: 0,
      searchForm: {
        title: null,
        status: null,
      },
      form: {},
      columns: [
        {
          type: "index",
          width: 60,
          align: "center",
          fixed: "left",
        },
        {
          title: "ID",
          key: "id",
          width: 120,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.id || "--");
          },
        },
        {
          title: "标题",
          key: "title",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.title || "--");
          },
        },
        {
          title: "封面",
          key: "cover",
          align: "center",
          width: "120px",
          render: (h, { row }) => {
            if (!row.cover) {
              return h("div", "--");
            }
            return h("img", {
              attrs: {
                src: row.cover,
                alt: "图片",
              },
              style: {
                width: "80px",
                height: "auto",
                marginTop: "5px",
                cursor: "pointer",
              },
              on: {
                click: () => viewImage(row.cover),
              },
            });
          },
        },
        {
          title: "类型",
          key: "type",
          align: "center",
          width: 90,
          render: (h, { row }) => {
            // 类型 1: 公告 2：活动 3: 新闻
            return h("div", [
              h(
                "Tag",
                { props: { color: getLabelColor(dictNoticeType, row.type) } },
                getLabel(dictNoticeType, row.type)
              ),
            ]);
          },
        },
        {
          title: "是否首页弹窗",
          key: "isPop",
          width: 130,
          align: "center",
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: { color: getLabelColor(dictIsShowWindow, row.isPop) },
                },
                getLabel(dictIsShowWindow, row.isPop)
              ),
            ]);
          },
        },
        {
          title: "摘要",
          key: "liteContent",
          align: "center",
          render: (h, { row }) => {
            return h(
              "div",
              { class: "ellipsis-cell" },
              row.liteContent || "--"
            );
          },
        },
        // {
        //   title: "创建时间",
        //   key: "createdTime",
        //   align: "center",
        //   render: (h, { row }) => {
        //     return h("div", row.createdTime || "--");
        //   },
        // },
        {
          title: "发布时间",
          key: "releaseTime",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.releaseTime || "--");
          },
        },
        // {
        //   title: "结束时间",
        //   key: "endTime",
        //   align: "center",
        //   render: (h, { row }) => {
        //     return h("div", row.endTime || "--");
        //   },
        // },
        {
          title: "是否开启",
          key: "status",
          align: "center",
          width: 120,
          render: (h, { row }) => {
            return h("div", [
              h("i-switch", {
                props: {
                  value: row.status === 0 ? true : false,
                  disabled: !this.permissions.includes("edit"),
                },
                on: {
                  input: (newValue) => {
                    noticeUpdate({
                      ...row,
                      status: newValue ? 0 : 1,
                    }).then((res) => {
                      if (res.success) {
                        this.getDataList();
                        this.$Message.success("操作成功");
                      }
                    });
                  },
                },
              }),
            ]);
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
                ),
            ]);
          },
        },
      ],
    };
  },
  methods: {
    dictDefaultReverseType() {
      return dictDefaultReverseType;
    },
    dictNoticeType() {
      return dictNoticeType;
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
      getNoticeConfigs(params).then((res) => {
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
          noticeDelete({ id: row.id })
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
    tabChange(value) {
      this.searchForm.type = value ? value : null;
      this.handleSearch();
    },
    addEditRest() {
      if (this.showType == "0") {
        this.searchForm.page = 1;
      }
      // 重新加载数据
      this.getDataList();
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
<style>

</style>
