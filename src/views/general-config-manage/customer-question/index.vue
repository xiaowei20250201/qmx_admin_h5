<template>
  <div class="search">
    <Card>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="80" :model="searchForm" inline>
          <FormItem label="标题" prop="title" class="form-item-box">
            <Input
              v-model="searchForm.title"
              class="inputWidth180"
              clearable
              placeholder="请输入标题"
              type="text"
            />
          </FormItem>

          <FormItem label="状态" prop="isOpen" class="form-item-box">
            <Select
              v-model="searchForm.isOpen"
              class="inputWidth180"
              clearable
              placeholder="请选择"
            >
              <Option
                :key="Number(item.code)"
                :value="Number(item.code)"
                v-for="item in dictDefaultType"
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
import {
  customerQuestionDel,
  customerQuestionEdit,
  customerQuestionList,
} from "@/api/app-api";
import { dictDefaultType } from "@/libs/dict";
import { convertEmptyStringsToNull } from "@/libs/util";
export default {
  name: "customer-question",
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
      searchForm: {
        title: null,
        isOpen: null,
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
          title: "问题标题",
          key: "title",
          align: "center",
          minWidth: 200,
          render: (h, { row }) => {
            return h("div", row.title || "--");
          },
        },
        {
          title: "答案",
          key: "answer",
          align: "center",
          minWidth: 800,
          render: (h, { row }) => {
            return h("div", row.answer);
          },
        },
        {
          title: "排序",
          key: "sort",
          align: "center",
          minWidth: 90,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.sort || "--");
          },
        },
        {
          title: "是否开启",
          key: "isOpen",
          align: "center",
          minWidth: 100,
          fixed: "right",
          render: (h, { row }) => {
            return h("div", [
              h("i-switch", {
                props: {
                  value: row.isOpen === 1 ? true : false,
                  disabled: !this.permissions.includes("edit"),
                },
                on: {
                  input: (newValue) => {
                    customerQuestionEdit({
                      ...row,
                      isOpen: newValue ? 1 : 0,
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
      customerQuestionList(params).then((res) => {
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
