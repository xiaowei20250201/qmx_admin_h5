<template>
  <div class="search">
    <Card>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="70" :model="searchForm" inline>
          <FormItem label="卡名称" prop="name" class="form-item-box">
            <Input
              v-model="searchForm.name"
              class="inputWidth200"
              clearable
              placeholder="请输入名称"
              type="text"
            />
          </FormItem>
          <!--<FormItem label="状态" prop="status" class="form-item-box5">
            <Select
              v-model="searchForm.status"
              class="inputWidth150"
              placeholder="请选择"
              clearable
            >
              <Option :value="0">禁用</Option>
              <Option :value="1">启用</Option>
            </Select>
          </FormItem>-->
          <FormItem label="任务类型" prop="type">
            <Select
              v-model="searchForm.type"
              class="inputWidth150"
              placeholder="请选择任务类型"
              clearable
            >
              <Option
                :value="Number(item.code)"
                v-for="item in dictStarCardType"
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
        row-key="id"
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
      :star-card-list="starCardList"
      @on-submit="addEditRest"
    />
  </div>
</template>

<script>
import addEditModal from "./modal/addEditModal.vue";
import mixins from "@views/mixins";
import permissionsMins from "@views/permissionsMins";
import {
  getStarCardList,
  getStarCardTaskList,
  editStarCardTask,
  deleteStarCardTask
} from "@/api/general-config-api";
import {convertEmptyStringsToNull, viewImage} from "@/libs/util";
import {
  dailyTaskTypeChild,
  dictStarCardType,
  getLabel,
  getLabelColor,
  signInTypeChild,
  starGroupBuyingTypeChild,
  starPlanTypeChild,
  exclusiveDictType
} from "@/libs/dict";

export default {
  name: "star-card-config",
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
      starCardList: [],
      searchForm: {
        name: null,
        status: ''
      },
      dataList: [],
      form: {},
      columns: [
        {
          type: "index",
          width: 60,
          align: "center",
          fixed: "left",
        },
        {
          title: "卡名称",
          key: "cardName",
          align: "center",
        },
        {
          title: "任务类型",
          key: "taskType",
          align: "center",
          width: 120,
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(dictStarCardType, row.taskType),
                  },
                },
                getLabel(dictStarCardType, row.taskType)
              ),
            ]);
          },
        },
        {
          title: "子任务类型",
          key: "typeChild",
          align: "center",
          width: 180,
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(dictStarCardType, row.taskType),
                  },
                },
                getLabel([...signInTypeChild, ...dailyTaskTypeChild, ...starPlanTypeChild, ...starGroupBuyingTypeChild, ...exclusiveDictType], row.typeChild)
              ),
            ]);
          },
        },
        {
          title: "随机率",
          key: "weight",
          align: "center",
        },

        // {
        //   title: "排序",
        //   key: "sort",
        //   align: "center",
        //   sortable: true,
        //   width: 85,
        //   render: (h, { row }) => {
        //     return h("div", row.sort || "--");
        //   },
        // },
        {
          title: "是否启用",
          key: "status",
          align: "center",
          render: (h, { row, index }) => {
            return h("div", [
              h("i-switch", {
                props: {
                  value: row.status === 1,
                  disabled: !this.permissions.includes("edit"),
                },
                on: {
                  input: (newValue) => {
                    editStarCardTask({
                      ...row,
                      status: newValue ? 1 : 0,
                    }).then((res) => {
                      if (res.success) {
                        this.$Message.success("操作成功");
                        this.getDataList();
                      } else {
                        this.dataList = []
                        this.$nextTick(() => {
                          this.getDataList();
                        })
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
          key: "createdTime",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.createdTime || "--");
          },
        },
        {
          title: "更新时间",
          key: "updatedTime",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.updatedTime || "--");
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
              h("Button", {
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
              }),
              this.permissions.includes("delete") &&
              h("Button", {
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
              }),
            ]);
          },
        },
      ],

      dictStarCardType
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
      getStarCardTaskList(params).then((res) => {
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
      this.searchForm.description = null;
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
          deleteStarCardTask({ id: row.id })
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

    // 查询所有公告
    getStarCardListData() {
      getStarCardList({}).then((res) => {
        if (res.code === 200) {
          this.starCardList = res.result;
        }
      });
    },
  },
  mounted() {
    this.getDataList();
    this.getStarCardListData();
  },
};
</script>
