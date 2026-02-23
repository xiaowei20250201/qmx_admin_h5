<template>
  <div class="search">
    <Card>
      <div class="tab-box-v">
        <Tabs type="card" @on-click="tabChange" v-model="tabInitValue">
          <TabPane label="全部"></TabPane>
          <TabPane :label="item.label" v-for="item in dictBoxStatus"></TabPane>
        </Tabs>
      </div>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="90" :model="searchForm" inline>
          <FormItem label="手机号" prop="phone" class="form-item-box">
            <InputNumber
              :min="0"
              :max="999999999999999"
              v-model="searchForm.phone"
              class="inputWidth150"
              placeholder="请输入手机号"
            />
          </FormItem>
          <FormItem label="拖账号" prop="isTest" class="form-item-box">
            <Select
              v-model="searchForm.isTest"
              class="inputWidth150"
              placeholder="请选择"
            >
              <Option
                :key="item.code"
                :value="Number(item.code)"
                v-for="item in dictIsTrueStatus"
                >{{ item.label }}</Option
              >
            </Select>
          </FormItem>
          <FormItem label="状态" prop="status" class="form-item-box">
            <Select
              v-model="searchForm.status"
              class="inputWidth150"
              clearable
              placeholder="请选择"
            >
              <Option
                :key="item.code"
                :value="Number(item.code)"
                v-for="item in dictBoxStatusSerWinPrize"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <FormItem label="奖励时间" class="form-item-box">
            <DatePicker
              :editable="false"
              v-model="selectDate"
              :options="{ shortcuts: shortcuts() }"
              class="inputWidth180"
              format="yyyy-MM-dd"
              placeholder="选择起-始时间"
              type="daterange"
              @on-change="selectDateRange"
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
          >新增指定中奖会员</Button
        >
        <Button
          icon="md-exit"
          style="background: #888888; color: #fff; margin-right: 20px"
          @click="exportAll()"
          >导出</Button
        >
      </Row>
      <Table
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
          :page-size-opts="[10, 15, 20, 50, 100, 200, 300, 500]"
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
import {
  lotteryConfigDelete,
  specifyAwardDel,
  specifyAwardList,
} from "@/api/app-api";
import {
  dictBoxStatus,
  dictBoxStatusSerWinPrize,
  dictIsTrueStatus,
  getLabel,
  getLabelColor,
} from "@/libs/dict";
import {
  convertEmptyStringsToNull,
  getCurrentTimeString,
  toDecimal,
} from "@/libs/util";
import { Button } from "view-design";
export default {
  name: "designatedSerWinsPrize1",
  mixins: [mixins, permissionsMins],
  components: {
    Button,
    addEditModal,
  },
  computed: {
    dictBoxStatus() {
      return dictBoxStatus;
    },
    dictBoxStatusSerWinPrize() {
      return dictBoxStatusSerWinPrize;
    },
    dictIsTrueStatus() {
      return dictIsTrueStatus;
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
      tabInitValue: "",
      selectDate: null,
      searchForm: {
        phone: null,
        pageSize: 10,
        boxType: null,
        status: null,
        uid: null,
        startTime: null,
        endTime: null,
      },
      form: {},
      columns: [
        {
          type: "index",
          key: "indexName",
          width: 60,
          align: "center",
          fixed: "left",
        },
        {
          title: "ID",
          key: "id",
          width: 110,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.id || "--");
          },
        },
        {
          title: "会员ID",
          key: "uid",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.uid || "--");
          },
        },
        {
          title: "真实姓名",
          key: "realName",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.realName || "--");
          },
        },
        {
          title: "会员手机号",
          key: "phone",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.phone || "--");
          },
        },
        {
          title: "拖账号",
          key: "isTest",
          align: "center",
          width: 80,
          render: (h, { row }) => {
            return h(
              "Tag",
              {
                props: {
                  color: getLabelColor(dictIsTrueStatus, row.isTest),
                },
              },
              getLabel(dictIsTrueStatus, row.isTest)
            );
          },
        },
        {
          title: "宝箱类型",
          key: "boxType",
          align: "center",
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(dictBoxStatus, row.boxType),
                  },
                },
                getLabel(dictBoxStatus, row.boxType)
              ),
            ]);
          },
        },
        {
          title: "奖品ID",
          key: "awardId",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.awardId || "--");
          },
        },
        {
          title: "奖品内容",
          key: "content",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.content || "--");
          },
        },
        {
          title: "状态",
          key: "status",
          align: "center",
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(dictBoxStatusSerWinPrize, row.status),
                  },
                },
                getLabel(dictBoxStatusSerWinPrize, row.status)
              ),
            ]);
          },
        },
        {
          title: "奖励时间",
          key: "awardTime",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", row.awardTime || "--");
          },
        },
        {
          title: "操作",
          key: "action",
          width: 110,
          align: "center",
          fixed: "right",
          render: (h, { row }) => {
            if (row.status === 2) {
              return h("div", { style: { color: "blue" } }, "已中奖");
            }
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
    async getDataList() {
      // 多条件搜索用户列表
      this.loading = true;
      const params = convertEmptyStringsToNull(this.searchForm);
      specifyAwardList(params).then((res) => {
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
      this.searchForm.startTime = null;
      this.searchForm.endTime = null;
      this.selectDate = null;
      this.tabInitValue = "";
      // 重新加载数据
      this.getDataList();
    },
    tabChange(value) {
      this.searchForm.boxType = value;
      if (!value) {
        this.searchForm.boxType = null;
      }
      this.handleSearch();
    },
    // 删除
    remove(row) {
      this.$Modal.confirm({
        title: `温馨提示`,
        content: `删除后无法恢复，请谨慎操作!`,
        loading: true,
        onOk: () => {
          specifyAwardDel({ id: row.id })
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
    selectDateRange(v) {
      if (v) {
        this.searchForm.startTime = v[0] ? v[0] + " 00:00:00" : null;
        this.searchForm.endTime = v[1] ? v[1] + " 23:59:59" : null;
      }
    },
    exportAll() {
      if (!this.dataList.length) {
        this.$Message.error("没有可导出的数据");
        return;
      }
      this.$Modal.confirm({
        title: `温馨提示`,
        content: `导出的数据总条数为：${this.dataList.length}条，确认导出么?`,
        loading: true,
        onOk: () => {
          const header = this.columns
            .filter(
              (col) =>
                col.key !== "selection" &&
                col.key !== "action" &&
                col.key !== "indexName" &&
                col.key !== "expand" &&
                col.key !== "indexName"
            )
            .map((col) => col.title);
          const csvData = this.dataList.map((row, index) => {
            return this.columns
              .filter(
                (col) =>
                  col.key !== "selection" &&
                  col.key !== "indexName" &&
                  col.key !== "expand" &&
                  col.key !== "action" &&
                  col.key !== "indexName"
              )
              .map((col) => {
                let value = row[col.key] || "--";
                if (col.key === "isTest") {
                  value = getLabel(dictIsTrueStatus, row[col.key]);
                } else if (col.key === "boxType") {
                  value = getLabel(dictBoxStatus, row[col.key]);
                } else if (col.key === "status") {
                  value = getLabel(dictBoxStatusSerWinPrize, row[col.key]);
                } else if (col.key === "salePrice") {
                  value = value ? toDecimal(value) : "0.00";
                }
                return `"${value}"`;
              })
              .join(",");
          });

          const csvContent = [header.join(","), ...csvData].join("\n");
          const blob = new Blob([`\ufeff${csvContent}`], {
            type: "text/csv;charset=utf-8;",
          }); // 加入 BOM
          const link = document.createElement("a");
          link.href = URL.createObjectURL(blob);
          link.setAttribute(
            "download",
            `宝箱中奖指定会员${getCurrentTimeString()}.csv`
          );
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          this.$Modal.remove();
        },
      });
    },
  },
  mounted() {
    this.getDataList();
  },
};
</script>
