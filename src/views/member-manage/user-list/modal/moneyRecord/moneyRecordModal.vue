<template>
  <div class="user-edit">
    <Drawer
      :title="`${modalForm.username}会员的资金流水记录`"
      v-model="modalVisible"
      height="95%"
      placement="top"
      draggable
      :mask-closable="false"
    >
      <div slot="header" style="text-align: center; font-weight: bold">
        {{ modalForm.phone }}会员的资金流水记录
      </div>
      <div class="drawer-content">
        <div class="search">
          <Card>
            <Row
              v-show="openSearch"
              @keydown.enter.native="handleSearch"
              style="margin-bottom: 20px"
            >
              <Form
                ref="searchForm"
                :label-width="125"
                :model="searchForm"
                inline
                label-colon
              >
                <FormItem label="账变类型" prop="type" class="form-item-box">
                  <Select
                    v-model="searchForm.type"
                    placeholder="请选择"
                    class="inputWidth180"
                    :transfer="true"
                  >
                    <Option
                      :value="Number(item.code)"
                      v-for="item in typeDict()"
                      :key="item.code"
                    >
                      {{ item.label }}
                    </Option>
                  </Select>
                </FormItem>
                <FormItem
                  label="账变子类"
                  prop="typeChild"
                  class="form-item-box"
                >
                  <Select
                    v-model="searchForm.typeChild"
                    placeholder="请选择"
                    class="inputWidth180"
                    :transfer="true"
                  >
                    <Option
                      :value="Number(item.code)"
                      v-for="item in typeChildDict()"
                      :key="item.code"
                    >
                      {{ item.label }}
                    </Option>
                  </Select>
                </FormItem>
                <FormItem
                  label="账变金额"
                  prop="amountFilter"
                  class="form-item-box"
                >
                  <Select
                    v-model="searchForm.amountFilter"
                    placeholder="请选择"
                    class="inputWidth180"
                    clearable
                  >
                    <Option :value="1" :key="1">收入</Option>
                    <Option :value="2" :key="2">支出 </Option>
                  </Select>
                </FormItem>
                <FormItem class="br form-item-box" style="margin-left: -35px">
                  <Button icon="ios-search" type="primary" @click="handleSearch"
                    >搜索</Button
                  >
                  <Button @click="handleReset">重置</Button>
                  <!--                  <a class="drop-down" @click="dropDown">-->
                  <!--                    {{ dropDownContent }}-->
                  <!--                    <Icon :type="dropDownIcon"></Icon>-->
                  <!--                  </a>-->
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
              sortable="custom"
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
            <Row
              class="page"
              justify="center"
              type="flex"
              style="margin-top: 70px"
            >
              <Button
                icon="md-refresh"
                @click="handleReset"
                style="margin-right: 20px"
                >刷新</Button
              >
              <Button icon="md-close" @click="modalVisible = false"
                >关闭弹窗</Button
              >
            </Row>
          </Card>
        </div>
      </div>
    </Drawer>
  </div>
</template>

<script>
import util from "@libs/util";
import { shortcuts } from "@libs/shortcuts";
import { toDecimal } from "@/libs/util";
import { queryTransactionAll } from "@/api/fiance-api";
import {
  getLabel,
  getLabelColor,
  tableHeight,
  typeChildDict,
  typeDict,
} from "@/libs/dict";

export default {
  name: "userList-moneyRecord-Modal",
  props: {
    value: {
      type: Boolean,
      default: false,
    },
    data: {
      type: Object,
    },
  },
  data() {
    return {
      modalVisible: this.value,
      submitLoading: false,
      maxHeight: 510,
      // 传进来的参数
      modalForm: {},
      visible: false,
      addVisible: false,
      loading: true,
      openSearch: true,
      openTip: true,
      operationLoading: false,
      drop: true,
      dropDownContent: "收起",
      dropDownIcon: "ios-arrow-up",
      selectList: [],
      searchForm: {
        type: null,
        uid: null,
        amountFilter: null,
      },
      selectDate: null,
      form: {},
      columns: [
        {
          type: "index",
          width: 60,
          align: "center",
        },
        {
          title: "会员ID",
          key: "userId",
          align: "center",
          width: 100,
          render: (h, { row }) => {
            return h("div", row.userId || "--");
          },
        },
        {
          title: "手机号",
          key: "phone",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            return h("div", row.phone || "--");
          },
        },
        {
          title: "真实姓名",
          key: "realname",
          align: "center",
          width: 100,
          render: (h, { row }) => {
            return h("div", row.realname || "--");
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
        // {
        //   title: "上级ID",
        //   key: "phone",
        //   align: "center",
        //   width: 100,
        //   render: (h, { row }) => {
        //     return h("div", row.pid || "--");
        //   },
        // },
        // {
        //   title: "代理层级",
        //   key: "userLevel",
        //   align: "center",
        //   width: 100,
        //   render: (h, { row }) => {
        //     return h("div", row.userLevel || "--");
        //   },
        // },
        {
          title: "订单号",
          key: "billNo",
          align: "center",
          width: 400,
          render: (h, { row }) => {
            return h("div", row.billNo || "--");
          },
        },
        {
          title: "账变金额",
          key: "amount",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            if (Number(row.amount) < 0) {
              return h(
                "div",
                { style: { color: "red" } },
                toDecimal(row.amount || 0)
              );
            } else if ([2, 11].includes(row.type)) {
              return h(
                "div",
                { style: { color: "red" } },
                `-${toDecimal(row.amount || 0)}`
              );
            } else {
              return h(
                "div",
                { style: { color: "green" } },
                `+${toDecimal(row.amount || 0)}`
              );
            }
          },
        },
        {
          title: "账变前余额",
          key: "beforeBalance",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            return h("div", toDecimal(row.beforeBalance || 0));
          },
        },
        {
          title: "账变后余额",
          key: "afterBalance",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            return h("div", toDecimal(row.afterBalance || 0));
          },
        },
        // {
        //   title: "账变前总资产",
        //   key: "beforeTotalAssets",
        //   align: "center",
        //   width: 130,
        //   render: (h, { row }) => {
        //     return h("div", toDecimal(row.beforeTotalAssets || 0));
        //   },
        // },
        // {
        //   title: "账变后总资产",
        //   key: "afterTotalAssets",
        //   align: "center",
        //   width: 130,
        //   render: (h, { row }) => {
        //     return h("div", toDecimal(row.afterTotalAssets || 0));
        //   },
        // },
        {
          title: "账变类型",
          key: "type",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            return h(
              "Tag",
              { props: { color: getLabelColor(typeDict, row.type) } },
              getLabel(typeDict, row.type)
            );
          },
        },
        {
          title: "账变子类",
          key: "typeChild",
          align: "center",
          width: 200,
          render: (h, { row }) => {
            return h("div", getLabel(typeChildDict, row.typeChild));
          },
        },
        {
          title: "创建时间",
          key: "createdTime",
          align: "center",
          width: 256,
          render: (h, { row }) => {
            return h("div", row.createdTime);
          },
        },
      ],
      dataList: [],
      total: 0,
    };
  },
  methods: {
    typeChildDict() {
      return typeChildDict;
    },
    tableHeight() {
      return tableHeight;
    },
    typeDict() {
      return typeDict;
    },
    util() {
      return util;
    },
    shortcuts() {
      return shortcuts;
    },
    changePage(v) {
      this.searchForm.page = v;
      this.getDataList();
      this.clearSelectAll();
    },
    changePageSize(v) {
      this.searchForm.pageSize = v;
      this.getDataList();
    },
    selectDateRange(v) {
      if (v) {
        this.searchForm.startDate = v[0] ? v[0] + " 00:00:00" : null;
        this.searchForm.endDate = v[1] ? v[1] + " 23:59:59" : null;
      }
    },
    getDataList() {
      // 多条件搜索用户列表
      this.loading = true;
      queryTransactionAll(this.searchForm).then((res) => {
        this.loading = false;
        if (res.success) {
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
      this.selectDate = null;
      this.searchForm.startDate = null;
      this.searchForm.endDate = null;
      // 重新加载数据
      this.getDataList();
    },
    dropDown() {
      if (this.drop) {
        this.dropDownContent = "展开";
        this.dropDownIcon = "ios-arrow-down";
      } else {
        this.dropDownContent = "收起";
        this.dropDownIcon = "ios-arrow-up";
      }
      this.drop = !this.drop;
    },
    setCurrentValue(value) {
      if (value === this.modalVisible) {
        return;
      }
      this.searchForm.uid = this.data.id;
      if (value) {
        this.handleReset();
      }
      // 清空数据
      this.modalForm = this.data;
      this.modalVisible = value;
    },
  },
  watch: {
    value(val) {
      this.setCurrentValue(val);
    },
    modalVisible(value) {
      this.$emit("input", value);
    },
  },
};
</script>

<style lang="less">
@import "@/styles/drawer-common.less";
</style>
