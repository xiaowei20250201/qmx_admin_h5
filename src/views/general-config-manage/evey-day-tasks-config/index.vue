<template>
  <div class="search">
    <Card>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="100" :model="searchForm" inline>
          <FormItem label="任务名称" prop="taskName" class="form-item-box">
            <Input
              v-model="searchForm.taskName"
              class="inputWidth180"
              clearable
              placeholder="请输入任务名称"
              type="text"
            />
          </FormItem>
          <FormItem label="任务类型" prop="type" class="form-item-box">
            <Select
              v-model="searchForm.type"
              class="inputWidth180"
              clearable
              placeholder="请选择"
            >
              <Option
                :key="item.code"
                :value="Number(item.code)"
                v-for="item in dictEveyDayTasksBigStatus"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <FormItem
            label="子任务类型"
            prop="businessType"
            class="form-item-box"
          >
            <Select
              v-model="searchForm.businessType"
              class="inputWidth180"
              clearable
              placeholder="请选择"
            >
              <Option
                :key="item.code"
                :value="Number(item.code)"
                v-for="item in dictEveyDayTasksStatus"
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
          :page-size-opts="[10, 15, 20, 50]"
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
  getTaskConfigByPage,
  lotteryConfigDelete,
  updateBoxConfig,
} from "@/api/app-api";
import {
  dictEveyDayTasksBigStatus,
  dictEveyDayTasksStatus, dictIsTrueStatus,
  dictRewardType,
  getLabel,
  getLabelColor,
} from "@/libs/dict";
import { convertEmptyStringsToNull } from "@/libs/util";
export default {
  name: "evey-day-tasks-config",
  mixins: [mixins, permissionsMins],
  components: {
    addEditModal,
  },
  computed: {
    dictEveyDayTasksStatus() {
      return dictEveyDayTasksStatus;
    },
    dictEveyDayTasksBigStatus() {
      return dictEveyDayTasksBigStatus;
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
        pageSize: 15,
        businessType: null,
        taskName: null,
        type: null,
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
        //   title: "ID",
        //   key: "id",
        //   width: 120,
        //   align: "center",
        //   render: (h, { row }) => {
        //     return h("div", row.id || "--");
        //   },
        // },
        {
          title: "任务名称",
          key: "taskName",
          align: "center",
          width: 220,
          render: (h, { row }) => {
            return h("div", row.taskName || "--");
          },
        },
        {
          title: "任务类型",
          key: "taskType",
          align: "center",
          width: 100,
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(
                      dictEveyDayTasksBigStatus,
                      row.taskType
                    ),
                  },
                },
                getLabel(dictEveyDayTasksBigStatus, row.taskType)
              ),
            ]);
          },
        },
        {
          title: "子任务类型",
          key: "businessType",
          align: "center",
          width: 160,
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(
                      dictEveyDayTasksStatus,
                      row.businessType
                    ),
                  },
                },
                getLabel(dictEveyDayTasksStatus, row.businessType)
              ),
            ]);
          },
        },
        {
          title: "原任务金额限制",
          key: "oldAmountLimit",
          align: "center",
          sortable: true,
          width: 160,
          render: (h, { row }) => {
            return h("div", row.oldAmountLimit || "--");
          },
        },
        {
          title: "任务金额限制",
          key: "amountLimit",
          align: "center",
          width: 150,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.amountLimit || "--");
          },
        },
        {
          title: "生效时间",
          key: "validTime",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", row.validTime || "--");
          },
        },
        {
          title: "奖励类型",
          key: "taskRewardType",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(dictRewardType, row.taskRewardType),
                  },
                },
                getLabel(dictRewardType, row.taskRewardType)
              ),
            ]);
          },
        },
        {
          title: "任务奖励数量",
          key: "taskRewardNum",
          align: "center",
          width: 140,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.taskRewardNum || "--");
          },
        },
        {
          title: "奖励卡片数量",
          key: "cardCount",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            return h("div", row.cardCount || "--");
          },
        },
        {
          title: "是否奖励卡片",
          key: "isCard",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            return h(
              "Tag",
              {
                props: {
                  color: getLabelColor(dictIsTrueStatus, row.isCard),
                },
              },
              getLabel(dictIsTrueStatus, row.isCard)
            );
          },
        },
        // {
        //   title: "审核状态",
        //   key: "reviewType",
        //   align: "center",
        //   width: 110,
        //   render: (h, { row }) => {
        //     return h("div", [
        //       h(
        //         "Tag",
        //         {
        //           props: {
        //             color: getLabelColor(dictTasksReviwStatus, row.reviewType),
        //           },
        //         },
        //         getLabel(dictTasksReviwStatus, row.reviewType)
        //       ),
        //     ]);
        //   },
        // },
        // {
        //   title: "跳转类型",
        //   key: "jumpType",
        //   align: "center",
        //   width: 110,
        //   render: (h, { row }) => {
        //     return h("div", [
        //       h(
        //         "Tag",
        //         {
        //           props: {
        //             color: getLabelColor(dictTasksJumpStatus, row.jumpType),
        //           },
        //         },
        //         getLabel(dictTasksJumpStatus, row.jumpType)
        //       ),
        //     ]);
        //   },
        // },
        // {
        //   title: "跳转地址",
        //   key: "url",
        //   align: "center",
        //   render: (h, { row }) => {
        //     return h("div", row.url || "--");
        //   },
        // },
        {
          title: "排序",
          key: "sort",
          align: "center",
          sortable: true,
          width: 85,
          render: (h, { row }) => {
            return h("div", row.sort || "--");
          },
        },
        {
          title: "是否开启",
          key: "isEnabled",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            return h("div", [
              h("i-switch", {
                props: {
                  value: row.isEnabled,
                  disabled: !this.permissions.includes("edit"),
                },
                on: {
                  input: (newValue) => {
                    updateBoxConfig({ ...row, isEnabled: newValue }).then(
                      (res) => {
                        if (res.success) {
                          this.getDataList();
                          this.$Message.success("操作成功");
                        }
                      }
                    );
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
      getTaskConfigByPage(params).then((res) => {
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
          lotteryConfigDelete({ id: row.id })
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
