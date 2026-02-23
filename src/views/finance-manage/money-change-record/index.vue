<template>
  <div class="search">
    <Card>
      <Row v-show="openSearch" @keydown.enter.native="handleSearch">
        <Form
          ref="searchForm"
          :label-width="75"
          :model="searchForm"
          inline
          label-colon
        >
          <FormItem label="会员ID" prop="uid" class="form-item-box">
            <input-number-value
              v-model="searchForm.uid"
              placeholder="请输入会员ID"
              width="145"
            />
          </FormItem>
          <FormItem label="拖账号" prop="isTest" class="form-item-box">
            <Select
              v-model="searchForm.isTest"
              class="inputWidth145"
              placeholder="请选择"
              clearable
            >
              <Option :value="1">是</Option>
              <Option :value="0">否</Option>
            </Select>
          </FormItem>
          <FormItem label="手机号" prop="phone" class="form-item-box">
            <input-number-value
              v-model="searchForm.phone"
              placeholder="请输入手机号"
              width="145"
              clearable
            />
          </FormItem>
          <span v-if="drop">
            <FormItem label="真实姓名" prop="realname" class="form-item-box">
              <Input
                v-model="searchForm.realname"
                class="inputWidth145"
                clearable
                placeholder="请输入真实姓名"
                type="text"
                clearable
              />
            </FormItem>
            <FormItem label="账变类型" prop="type" class="form-item-box">
              <Select
                v-model="searchForm.type"
                placeholder="请选择"
                class="inputWidth145"
                clearable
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
            <FormItem label="账变子类" prop="typeChild" class="form-item-box">
              <Select
                v-model="searchForm.typeChild"
                placeholder="请选择"
                class="inputWidth145"
                clearable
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
                class="inputWidth145"
                clearable
              >
                <Option :value="1" :key="1">收入</Option>
                <Option :value="2" :key="2">支出 </Option>
              </Select>
            </FormItem>
            <FormItem label="创建时间" class="form-item-box">
            <DatePicker
                :editable="false"
                v-model="selectDate"
                :options="{ shortcuts: shortcuts() }"
                class="inputWidth180"
                format="yyyy-MM-dd"
                placeholder="选择起-始时间"
                type="daterange"
                @on-change="selectDateRange"
                clearable
            />
          </FormItem>
          </span>
          <FormItem class="br form-item-box" style="margin-left: -35px">
            <Button icon="ios-search" type="primary" @click="handleSearch"
              >搜索</Button
            >
            <Button @click="handleReset">重置</Button>
            <a class="drop-down" @click="dropDown">
              {{ dropDownContent }}
              <Icon :type="dropDownIcon"></Icon>
            </a>
          </FormItem>
        </Form>
      </Row>
      <Table
        style="overflow: auto"
        ref="table"
        :columns="columns"
        :data="dataList"
        :loading="loading"
        border
        sortable="custom"
      ></Table>
      <Row class="page" justify="end" type="flex">
        <Page
          :transfer="true"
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
  </div>
</template>

<script>
import mixins from "@views/mixins";
import { convertEmptyStringsToNull, toDecimal } from "@/libs/util";
import { queryTransactionAll } from "@/api/fiance-api";
import {
  getLabel,
  getLabelColor,
  tableHeight,
  typeChildDict,
  typeDict,
} from "@/libs/dict";
import permissionsMins from "@views/permissionsMins";
import dict from "@views/my-components/xboot/dict.vue";
import InputNumberValue from "@views/my-components/xboot/input-number-value.vue";
export default {
  name: "money-change-record1",
  components: { InputNumberValue, dict },
  mixins: [mixins, permissionsMins],
  data() {
    return {
      showType: "1",
      visible: false,
      loading: true,
      openSearch: true,
      openTip: true,
      operationLoading: false,
      drop: true,
      dropDownContent: "收起",
      dropDownIcon: "ios-arrow-up",
      selectList: [],
      changesTypeDict: [],
      searchForm: {
        uid: null,
        phone: null,
        isTest: null,
        realname: null,
        type: null,
        typeChild: null,
        vip: null,
        level: null,
        status: null,
        startTime: null, // 加入时间 start
        endTime: null, // 加入时间 end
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
          width: 95,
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
          width: 313,
          render: (h, { row }) => {
            return h("div", row.billNo || "--");
          },
        },
        {
          title: "账变金额",
          key: "amount",
          align: "center",
          width: 140,
          sortable: true,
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
          width: 140,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.beforeBalance || 0));
          },
        },
        {
          title: "账变后余额",
          key: "afterBalance",
          align: "center",
          width: 140,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.afterBalance || 0));
          },
        },
        // {
        //   title: "账变前总资产",
        //   key: "beforeTotalAssets",
        //   align: "center",
        //   width: 140,
        //   sortable: true,
        //   render: (h, { row }) => {
        //     return h("div", toDecimal(row.beforeTotalAssets || 0));
        //   },
        // },
        // {
        //   title: "账变后总资产",
        //   key: "afterTotalAssets",
        //   align: "center",
        //   width: 140,
        //   sortable: true,
        //   render: (h, { row }) => {
        //     return h("div", toDecimal(row.afterTotalAssets || 0));
        //   },
        // },
        {
          title: "账变类型",
          key: "type",
          align: "center",
          width: 120,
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
          width: 150,
          render: (h, { row }) => {
            return h("div", getLabel(typeChildDict, row.typeChild));
          },
        },
        {
          title: "创建时间",
          key: "createdTime",
          width: 170,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.createdTime);
          },
        },
      ],
    };
  },
  methods: {
    typeChildDict() {
      return typeChildDict;
    },
    typeDict() {
      return typeDict;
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
    selectDateRange(v) {
      if (v) {
        this.searchForm.startTime = v[0] ? v[0] + " 00:00:00" : null;
        this.searchForm.endTime = v[1] ? v[1] + " 23:59:59" : null;
      }
    },
    getDataList() {
      // 多条件搜索用户列表
      this.loading = true;
      const params = convertEmptyStringsToNull(this.searchForm);
      queryTransactionAll(params).then((res) => {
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
