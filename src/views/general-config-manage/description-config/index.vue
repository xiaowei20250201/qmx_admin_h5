<template>
  <div class="search">
    <Card>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="80" :model="searchForm" inline>
          <FormItem label="唯一标识" prop="mark" class="form-item-box">
            <Input
              v-model="searchForm.mark"
              class="inputWidth180"
              clearable
              placeholder="请输入唯一标识"
              type="text"
            />
          </FormItem>
          <FormItem label="标识描述" prop="title" class="form-item-box">
            <Input
              v-model="searchForm.title"
              class="inputWidth180"
              clearable
              placeholder="请输入标识描述"
              type="text"
            />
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
import { customerQuestionDel, getTaskConfigByPageList } from "@/api/app-api";
import { convertEmptyStringsToNull } from "@/libs/util";
export default {
  name: "description-config",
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
      searchForm: {
        title: null,
        mark: null,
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
          title: "唯一标识",
          key: "mark",
          align: "center",
          minWidth: 270,
        },
        {
          title: "标识描述",
          key: "title",
          align: "center",
          minWidth: 200,
          render: (h, { row }) => {
            return h(
              "div",
              { style: { fontWeight: "bold" } },
              row.title || "--"
            );
          },
        },
        {
          title: "文案说明",
          key: "content",
          align: "center",
          minWidth: 500,
          render: (h, { row }) => {
            const content = row.content || "--";
            const parser = new DOMParser();
            const doc = parser.parseFromString(content, "text/html");
            const imgElements = doc.body.querySelectorAll("img"); // 查找所有的 <img> 标签
            const videoElements = doc.body.querySelectorAll("video")
            // 如果文案中包含 <img> 标签，显示 ['图片']
            if (imgElements.length > 0 || videoElements.length > 0) {
              return h("a", {
                attrs: {
                  href: "javascript:void(0);", // 这里可以替换成查看详情的逻辑
                },
                on: {
                  click: () => {
                    this.edit(row);
                  },
                },
                class: "view-details-link"
              }, "查看详情");
            }

            // 如果没有 <img> 标签，直接渲染文案内容
            return h("div", {
              class: "ellipsis",
              domProps: {
                innerHTML: content,
              },
            });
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
              // this.permissions.includes("delete") &&
              //   h(
              //     "Button",
              //     {
              //       props: {
              //         type: "error",
              //         size: "small",
              //         icon: "ios-trash-outline",
              //       },
              //       style: { marginRight: "5px", marginTop: "8px" },
              //       on: {
              //         click: () => {
              //           this.remove(row);
              //         },
              //       },
              //     },
              //     "删除"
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
      // 多条件搜索用户列表
      this.loading = true;
      const params = convertEmptyStringsToNull(this.searchForm);
      getTaskConfigByPageList(params).then((res) => {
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
          customerQuestionDel({ id: row.id })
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
  },
};
</script>
