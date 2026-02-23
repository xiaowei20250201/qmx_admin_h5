<template>
  <div class="search">
    <Card>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="70" :model="searchForm" inline>
          <FormItem label="标题" prop="title" class="form-item-box">
            <Input
              v-model="searchForm.title"
              class="inputWidth180"
              clearable
              placeholder="请输入公告标题"
              type="text"
            />
          </FormItem>
          <!--          <FormItem label="跳转类型" prop="skipType" class="form-item-box">-->
          <!--            <Select-->
          <!--              v-model="searchForm.skipType"-->
          <!--              class="inputWidth180"-->
          <!--              clearable-->
          <!--              placeholder="请选择"-->
          <!--            >-->
          <!--              <Option-->
          <!--                :key="item.code"-->
          <!--                :value="Number(item.code)"-->
          <!--                v-for="item in dictBannerGoUrlType"-->
          <!--                >{{ item.label }}</Option-->
          <!--              >-->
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
                v-for="item in dictDefaultType"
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
  bannerConfigQueryAll,
  getNoticeAllList,
  updateConfigupdate,
} from "@/api/app-api";
import { dictDefaultType } from "@/libs/dict";
import { convertEmptyStringsToNull, viewImage } from "@/libs/util";
export default {
  name: "banner-manage",
  mixins: [mixins, permissionsMins],
  components: {
    addEditModal,
  },
  computed: {
    dictDefaultType() {
      return dictDefaultType;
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
      noticeAllList: [], // 公告列表
      searchForm: {
        title: null,
        skipType: null,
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
          title: "标题",
          key: "title",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.title || "--");
          },
        },
        {
          title: "封面",
          key: "imgUrl",
          align: "center",
          width: "140",
          render: (h, { row }) => {
            if (!row.imgUrl) {
              return h("div", "--");
            }
            return h("img", {
              attrs: {
                src: row.imgUrl,
              },
              style: {
                display: "inline-block",
                width: "80px",
                height: "auto",
                marginTop: "5px",
                cursor: "pointer",
              },
              on: {
                click: () => viewImage(row.imgUrl),
              },
            });
          },
        },
        // {
        //   title: "跳转类型",
        //   key: "skipType",
        //   align: "center",
        //   width: 110,
        //   render: (h, { row }) => {
        //     return h("div", [
        //       h(
        //         "Tag",
        //         {
        //           props: {
        //             color: getLabelColor(dictBannerGoUrlType, row.skipType),
        //           },
        //         },
        //         getLabel(dictBannerGoUrlType, row.skipType)
        //       ),
        //     ]);
        //   },
        // },
        // {
        //   title: "路径类型",
        //   key: "isCompleteUrl",
        //   align: "center",
        //   width: 115,
        //   render: (h, { row }) => {
        //     // 如果不跳转的路径直接显示--
        //     if (row.skipType === 0) {
        //       return h("div", "--");
        //     }
        //     return h("div", [
        //       h(
        //         "Tag",
        //         {
        //           props: {
        //             color: getLabelColor(dictBannerUrlType, row.isCompleteUrl),
        //           },
        //         },
        //         getLabel(dictBannerUrlType, row.isCompleteUrl)
        //       ),
        //     ]);
        //   },
        // },
        // {
        //   title: "跳转地址",
        //   key: "baseUrl",
        //   align: "center",
        //   render: (h, { row }) => {
        //     // 如果不跳转的路径直接显示--
        //     if (row.skipType === 0) {
        //       return h("div", "--");
        //     }
        //     return h("div", row.baseUrl || "--");
        //   },
        // },
        {
          title: "跳转公告id",
          key: "skipParam",
          align: "center",
          render: (h, { row }) => {
            // 如果不跳转的路径直接显示--
            // if (row.skipType === 0) {
            //   return h("div", "--");
            // }
            return h("div", row.skipParam || "--");
          },
        },
        {
          title: "排序",
          sortable: true,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.sort || "--");
          },
        },
        {
          title: "是否开启",
          key: "status",
          align: "center",
          render: (h, { row }) => {
            return h("div", [
              h("i-switch", {
                props: {
                  value: row.status === 1 ? true : false,
                  disabled: !this.permissions.includes("edit"),
                },
                on: {
                  input: (newValue) => {
                    updateConfigupdate({
                      ...row,
                      status: newValue ? 1 : 2,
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
      bannerConfigQueryAll(params).then((res) => {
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
    // 查询所有公告
    getNoticeAllListReq() {
      getNoticeAllList({}).then((res) => {
        this.loading = false;
        if (res.code === 200) {
          this.noticeAllList = res.result;
        }
      });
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
