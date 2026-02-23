<template>
  <div class="search">
    <Card>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="90" :model="searchForm" inline>
          <FormItem label="参与时间" class="form-item-box">
            <DatePicker
              :editable="false"
              v-model="selectDate"
              :options="{ shortcuts: shortcuts() }"
              class="inputWidth180"
              clearable
              format="yyyy-MM-dd"
              placeholder="选择起-始时间"
              type="daterange"
              @on-change="selectDateRange"
            />
          </FormItem>
          <FormItem label="拖账号" prop="isTest" class="form-item-box5">
            <Select
              v-model="searchForm.isTest"
              class="inputWidth180"
              placeholder="请选择"
              clearable
            >
              <Option
                :key="item.code"
                :value="Number(item.code)"
                v-for="item in dictIsTrueStatus()"
                >{{ item.label }}</Option
              >
            </Select>
          </FormItem>
          <FormItem label="产品状态" prop="state" class="form-item-box5">
            <Select
              v-model="searchForm.state"
              class="inputWidth180"
              placeholder="请选择"
              clearable
            >
              <Option
                :key="item.code"
                :value="Number(item.code)"
                v-for="item in recruitmentProductsStatus()"
                >{{ item.label }}</Option
              >
            </Select>
          </FormItem>
          <FormItem label="上级手机号" prop="pphone" class="form-item-box">
            <input-number-value
              v-model="searchForm.pphone"
              placeholder="请输入上级手机号"
              width="180"
            />
          </FormItem>
          <FormItem label="会员层级" prop="level" class="form-item-box">
            <input-number-value
              v-model="searchForm.level"
              placeholder="请输入会员层级"
              width="180"
            />
          </FormItem>
          <FormItem label="团购ID" prop="proId" class="form-item-box">
            <input-number-value
              v-model="searchForm.proId"
              placeholder="请输入团购ID"
              width="180"
            />
          </FormItem>
          <FormItem label="团购名称" prop="name" class="form-item-box">
            <Input
              v-model="searchForm.name"
              class="inputWidth180"
              clearable
              placeholder="请输入团购名称"
              type="text"
            />
          </FormItem>
          <FormItem class="br" style="margin-left: -35px">
            <Button icon="ios-search" type="primary" @click="handleSearch"
              >搜索</Button
            >
            <Button @click="handleReset">重置</Button>
            <Button type="warning" styke="ma"
              >$总金额: {{ toDecimal(totalMoney) }}</Button
            >
            <Button
              v-has="'output'"
              icon="md-exit"
              style="background: #888888; color: #fff; margin-right: 20px"
              @click="exportAll()"
              >导出</Button
            >
          </FormItem>
        </Form>
      </Row>
      <Table
        style="overflowy: auto"
        ref="table"
        :columns="columns"
        :data="dataList"
        :loading="loading"
        border
        show-summary
        :summary-method="handleSummary"
      ></Table>
      <Row class="page" justify="end" type="flex">
        <Page
          :current="searchForm.page"
          :page-size="searchForm.pageSize"
          :page-size-opts="[10, 15, 50, 100, 200, 300, 500, 1000]"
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
  </div>
</template>

<script>
import mixins from "@views/mixins";
import permissionsMins from "@views/permissionsMins";
import {
  dictIsAuthenticationStatus,
  dictIsTrueStatus,
  dictProductsStatus,
  dictScaleEcologyProStatus,
  getLabel,
  getLabelColor,
  instituteProductStatus,
  recruitmentProductsStatus,
  tableHeight,
} from "@/libs/dict";
import {
  convertEmptyStringsToNull,
  getCurrentTimeString,
  toDecimal,
} from "@/libs/util";
import {getScaleRecord, researchEcologyProList, scaleEcologyProList} from "@/api/products-api";
import InputNumberValue from "@views/my-components/xboot/input-number-value.vue";
import { Button } from "view-design";
export default {
  name: "research-manage-next-user-buy-list1",
  components: { Button, InputNumberValue },
  mixins: [mixins, permissionsMins],
  data() {
    return {
      drop: true,
      dropDownContent: "收起",
      dropDownIcon: "ios-arrow-up",
      showType: "1",
      visible: false,
      loading: true,
      selectDate: null,
      dataListType: [],
      searchForm: {
        proId: null,
        name: null,
        proType: 2,
        pphone: null,
        page: 1,
        pageSize: 15,
        startTime: null,
        endTime: null,
        state: null,
        isTest: null,
        level: null,
      },
      totalMoney: 0,
      form: {},
      columns: [
        {
          type: "index",
          width: 80,
          align: "center",
          key: "indexName",
          fixed: "left",
        },
        {
          title: "参与时间",
          key: "participationTime",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", row.participationTime);
          },
        },
        {
          title: "会员ID",
          key: "uid",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            return h("div", row.uid || "--");
          },
        },
        {
          title: "会员名称",
          key: "realName",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            return h("div", row.realName || "--");
          },
        },
        {
          title: "是否拖",
          key: "isTest",
          width: 85,
          align: "center",
          render: (h, { row }) => {
            return h(
              "Tag",
              { props: { color: row.isTest ? "red" : "green" } },
              row.isTest ? "是" : "否"
            );
          },
        },
        {
          title: "会员手机号",
          key: "phone",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            return h("div", row.phone || "--");
          },
        },
        {
          title: "上级手机号",
          key: "pphone",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            return h("div", row.pphone || "--");
          },
        },
        {
          title: "顶级手机号",
          key: "firstPhone",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            return h("div", row.firstPhone || "--");
          },
        },
        {
          title: "会员层级",
          key: "level",
          align: "center",
          width: 100,
          render: (h, { row }) => {
            return h("div", row.level || "--");
          },
        },
        {
          title: "业务单号",
          key: "billNo",
          align: "center",
          width: 200,
          render: (h, { row }) => {
            return h("div", row.billNo || "--");
          },
        },
        {
          title: "团购状态",
          key: "state",
          align: "center",
          width: 100,
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(dictProductsStatus, row.state),
                  },
                },
                getLabel(dictProductsStatus, row.state)
              ),
            ]);
          },
        },
        {
          title: "团购ID",
          key: "proId",
          width: 90,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.proId || "--");
          },
        },
        {
          title: "团购名称",
          key: "name",
          align: "center",
          width: 180,
          render: (h, { row }) => {
            return h("div", row.name || "--");
          },
        },
        {
          title: "产品类型",
          key: "type",
          align: "center",
          width: 120,
          render: (h, { row }) => {
            return h("div", [
              h(
                  "Tag",
                  {
                    props: {
                      color: getLabelColor(this.dataListType, row.type),
                    },
                  },
                  getLabel(this.dataListType, row.type)
              ),
            ]);
          },
        },
        {
          title: "合作权益",
          key: "cooperationRights",
          align: "center",
          width: 150,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.cooperationRights || "--");
          },
        },
        {
          title: "个人权益",
          key: "personalRights",
          align: "center",
          width: 120,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.personalRights || "--");
          },
        },
        {
          title: "用户每份投入研发金额",
          key: "rdAmount",
          align: "center",
          width: 130,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.rdAmount));
          },
        },
        {
          title: "研发周期",
          key: "rdCycle",
          align: "center",
          width: 120,
          render: (h, { row }) => {
            return h("div", `${row.rdCycle} 天`);
          },
        },
        {
          title: "研发权益",
          key: "rdRights",
          align: "center",
          width: 120,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.rdRights || "--");
          },
        },
      ],
    };
  },
  methods: {
    toDecimal,
    dictIsTrueStatus() {
      return dictIsTrueStatus;
    },
    recruitmentProductsStatus() {
      return recruitmentProductsStatus;
    },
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
    async getDataList() {
      // 多条件搜索用户列表
      this.loading = true;
      const params = convertEmptyStringsToNull(this.searchForm);
      getScaleRecord(params).then((res) => {
        this.loading = false;
        if (res.code === 200) {
          this.dataList = res.result.pageInfoVO.records;
          this.totalMoney = res.result.totalAmount;
          this.total = res.result.pageInfoVO.total;
          if (this.dataList.length == 0 && this.searchForm.page > 1) {
            this.searchForm.page -= 1;
            this.getDataList();
          }
        }
      });
    },
    getDataListType() {
      const colorMap = {
        0: '#8416f8',
        1: '#04c99b',
        2: '#e80440',
        3: '#f1a71f',
        4: '#f80a26',
        5: '#5bb9fc',
        6: '#3b3bf7',
        7: '#0fb60f',
        8: '#f80a26',
        9: '#c81df8',
        10: '#f80a26',
      }
      // 多条件搜索用户列表
      this.loading = true;
      researchEcologyProList({}).then((res) => {
        this.loading = false;
        if (res.code === 200) {
          this.dataListType = res.result?.map((item,index) => {
            return { code: item.id, label: item.name, color: colorMap[index]? colorMap[index]: 'green'};
          });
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
      this.$refs.searchForm.resetFields();
      this.searchForm.page = 1;
      this.searchForm.pageSize = 15;
      this.selectDate = "";
      this.searchForm.startTime = null;
      this.searchForm.endTime = null;
      // 重新加载数据
      this.getDataListType();
      this.getDataList();
    },
    handleSummary({ columns, data }) {
      const sums = {};
      columns.forEach((column, index) => {
        const key = column.key;
        if (key === "indexName") {
          sums[key] = {
            key,
            value: "小计",
          };
          return;
        }
        const targetKeys = ["rdAmount"];
        const values = data.map((item) => Number(item[key]));
        if (
          !values.every((value) => isNaN(value)) &&
          targetKeys.includes(key)
        ) {
          const v = values.reduce((prev, curr) => {
            const value = Number(curr);
            if (!isNaN(value)) {
              return prev + curr;
            }
          }, 0);
          sums[key] = {
            key,
            value: toDecimal(v),
          };
        } else {
          sums[key] = {
            key,
            value: "",
          };
        }
      });

      return sums;
    },
    // 导出功能
    // 导出功能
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
                col.key !== "indexName"
            )
            .map((col) => col.title);
          const csvData = this.dataList.map((row) => {
            return this.columns
              .filter(
                (col) =>
                  col.key !== "selection" &&
                  col.key !== "action" &&
                  col.key !== "indexName"
              )
              .map((col) => {
                let value = row[col.key] || "--";
                if (col.key === "isTest") {
                  value = getLabel(dictIsTrueStatus, row[col.key]);
                } else if (col.key === "state") {
                  value = getLabel(dictProductsStatus, row[col.key]);
                } else if (col.key === "type") {
                  value = getLabel(instituteProductStatus, row[col.key]);
                } else if (col.key === "rdAmount") {
                  value = value ? toDecimal(value) : "0.00";
                }
                return `"${value}"`; // 确保值被引号包围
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
            `团购_下级用户购买名单_${getCurrentTimeString()}.csv`
          );
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          this.$Modal.remove();
        },
      });
    },
    selectDateRange(v) {
      if (v) {
        this.searchForm.startTime = v[0] ? v[0] + " 00:00:00" : null;
        this.searchForm.endTime = v[1] ? v[1] + " 23:59:59" : null;
      }
    },
  },
  async mounted() {
    await this.getDataListType();
    this.getDataList();
  },
};
</script>
