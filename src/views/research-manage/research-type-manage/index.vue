<template>
  <div class="search">
    <Card>
<!--      <Row @keydown.enter.native="handleSearch">-->
<!--        <Form ref="searchForm" :label-width="70" :model="searchForm" inline>-->
<!--          <FormItem label="产品名称" prop="title" class="form-item-box">-->
<!--            <Input-->
<!--              v-model="searchForm.name"-->
<!--              class="inputWidth180"-->
<!--              clearable-->
<!--              placeholder="请输入产品名称"-->
<!--              type="text"-->
<!--            />-->
<!--          </FormItem>-->
<!--          <FormItem class="br" style="margin-left: -35px">-->
<!--            <Button icon="ios-search" type="primary" @click="handleSearch"-->
<!--              >搜索</Button-->
<!--            >-->
<!--            <Button @click="handleReset">重置</Button>-->
<!--          </FormItem>-->
<!--        </Form>-->
<!--      </Row>-->
      <Row class="operation">
        <Button icon="md-refresh" @click="handleReset">刷新</Button>
        <Button icon="md-add" type="primary" @click="add" v-has="'add'"
          >添加</Button
        >
      </Row>
      <Table
          rowKey="id"
        ref="table"
        :columns="columns"
        :data="dataList"
        :loading="loading"
        border
      ></Table>
<!--      <Row class="page" justify="end" type="flex">-->
<!--        <Page-->
<!--          :current="searchForm.page"-->
<!--          :page-size="searchForm.pageSize"-->
<!--          :page-size-opts="[10, 20, 50]"-->
<!--          :total="total"-->
<!--          show-elevator-->
<!--          show-sizer-->
<!--          show-total-->
<!--          size="small"-->
<!--          @on-change="changePage"-->
<!--          @on-page-size-change="changePageSize"-->
<!--        ></Page>-->
      </Row>
    </Card>

    <!--新增，编辑-->
    <addEditModal
      v-model="visible"
      :data="form"
      :type="showType"
      @on-submit="addEditRest"
      :noticeAllList="noticeAllList"
    />
  </div>
</template>

<script>
import addEditModal from "./modal/addEditModal.vue";
import mixins from "@views/mixins";
import permissionsMins from "@views/permissionsMins";
import {
  bannerConfigDelete,
} from "@/api/app-api";
import { convertEmptyStringsToNull, viewImage } from "@/libs/util";
import {
  researchEcologyProList,
  researchEcologyUpdate,
  scaleEcologyProList,
  scaleEcologyUpdate
} from "@/api/products-api";
export default {
  name: "research-type-manage1",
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
      noticeAllList: [], // 公告列表
      searchForm: {
        isDel: 0,
        title: null,
        status: null,
      },
      form: {},
      columns: [
        {
          type: "index",
          width: 60,
          align: "center",
        },
        {
          title: "ID",
          key: "id",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.id || "--");
          },
        },
        {
          title: "产品名称",
          key: "name",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.name || "--");
          },
        },
        {
          title: "排序",
          sortable: true,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.sort || "0");
          },
        },
        {
          title: "是否开启",
          key: "isDel",
          align: "center",
          render: (h, { row }) => {
            return h("div", [
              h("i-switch", {
                key: `isDel-${row.id || row._index}`, // 保证唯一性
                props: {
                  value: row.isDel === 0 ? true : false,
                  disabled: !this.permissions.includes("edit"),
                },
                on: {
                  input: (newValue) => {
                    researchEcologyUpdate({
                      ...row,
                      isDel: newValue ? 0 : 1,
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
          title: "创建时间",
          sortable: true,
          key: "createdTime",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.createdTime || "--");
          },
        },
        {
          title: "修改时间",
          sortable: true,
          key: "updatedTime",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.updatedTime || "--");
          },
        },
        {
          title: "操作",
          key: "action",
          width: 100,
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
                    on: {
                      click: () => {
                        this.edit(row);
                      },
                    },
                  },
                ),
              // this.permissions.includes("delete") &&
              //   h(
              //     "Button",
              //     {
              //       props: {
              //         type: "error",
              //         size: "small",
              //         icon: "ios-trash-outline",
              //       },
              //       style: { marginLeft: "5px" },
              //       on: {
              //         click: () => {
              //           this.remove(row);
              //         },
              //       },
              //     },
              //   ),
            ]);
          },
        },
      ],
    };
  },
  methods: {
    changePage(v) {
      this.searchForm.page = v;
      this.getDataList();
    },
    changePageSize(v) {
      this.searchForm.pageSize = v;
      this.getDataList();
    },
    getDataList() {
      this.loading = true;
      const params = convertEmptyStringsToNull(this.searchForm);
      researchEcologyProList(params).then((res) => {
        this.loading = false;
        if (res.code === 200) {
          this.dataList = res.result;
          // this.total = res.result.total;
          // if (this.dataList.length == 0 && this.searchForm.page > 1) {
          //   this.searchForm.page -= 1;
          //   this.getDataList();
          // }
        }
      });
    },
    handleSearch() {
      this.searchForm.page = 1;
      this.getDataList();
    },
    handleReset() {
      // this.$refs.searchForm.resetFields();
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
          bannerConfigDelete({ id: row.id })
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
    this.getNoticeAllListReq();
  },
};
</script>
