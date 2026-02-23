<template>
  <div class="search">
    <Card>
      <div class="tab-box-v">
        <Tabs type="card" @on-click="tabChange" v-model="tabInitValue">
          <TabPane label="全部"></TabPane>
          <TabPane
            :key="item.code"
            :label="item.label"
            v-for="item in dictOrderStatus()"
          ></TabPane>
        </Tabs>
      </div>
      <Row v-show="openSearch" @keydown.enter.native="handleSearch">
        <Form
          ref="searchForm"
          :label-width="90"
          :model="searchForm"
          inline
          label-colon
        >
          <FormItem label="订单号" prop="orderNo" class="form-item-box5">
            <Input
              v-model="searchForm.orderNo"
              class="inputWidth150"
              placeholder="请输入订单号"
              type="text"
              clearable
            />
          </FormItem>
          <FormItem label="会员ID" prop="userId" class="form-item-box5">
            <input-number-value
              v-model="searchForm.userId"
              placeholder="请输入会员ID"
              width="150"
            />
          </FormItem>
          <FormItem label="真实姓名" prop="realname" class="form-item-box5">
            <Input
              v-model="searchForm.realname"
              class="inputWidth150"
              placeholder="请输入真实姓名"
              type="text"
              clearable
            />
          </FormItem>
          <span v-if="drop">
            <FormItem label="手机号" prop="phone" class="form-item-box5">
              <input-number-value
                v-model="searchForm.phone"
                placeholder="请输入手机号"
                width="150"
              />
            </FormItem>
            <FormItem
              label="归账状态"
              prop="accountingState"
              class="form-item-box5"
            >
              <Select
                v-model="searchForm.accountingState"
                class="inputWidth150"
                placeholder="请选择"
                clearable
              >
                <Option
                  :key="item.code"
                  :value="Number(item.code)"
                  v-for="item in dictAccountingStatus()"
                >
                  {{ item.label }}
                </Option>
              </Select>
            </FormItem>
            <FormItem
              label="币种名称"
              prop="currencyName"
              class="form-item-box5"
            >
              <Select
                v-model="searchForm.currencyName"
                class="inputWidth150"
                placeholder="请选择"
                clearable
              >
                <Option value="RMB">RMB</Option>
                <Option value="USDT">USDT</Option>
              </Select>
            </FormItem>
            <FormItem label="拖账号" prop="isTest" class="form-item-box5">
              <Select
                v-model="searchForm.isTest"
                class="inputWidth150"
                placeholder="请选择"
                clearable
              >
                <Option :value="1">是</Option>
                <Option :value="0">否</Option>
              </Select>
            </FormItem>
            <FormItem
              label="顶级手机号"
              prop="firstPhone"
              class="form-item-box5"
            >
              <input-number-value
                v-model="searchForm.firstPhone"
                placeholder="顶级手机号"
                width="150"
              />
            </FormItem>
            <FormItem
              label="USDT地址"
              prop="walletAddress"
              class="form-item-box5"
            >
              <Input
                v-model="searchForm.walletAddress"
                class="inputWidth150"
                placeholder="请输入USDT地址"
                type="text"
                clearable
              />
            </FormItem>
            <FormItem
              label="充值渠道"
              prop="rechargeType"
              class="form-item-box5"
            >
              <Select
                v-model="searchForm.rechargeType"
                class="inputWidth150"
                placeholder="请选择"
                clearable
              >
                <Option
                  :key="item.code"
                  :value="Number(item.code)"
                  v-for="item in dictMerchantBaseType"
                  >{{ item.label }}</Option
                >
              </Select>
            </FormItem>
            <FormItem label="支付方式" prop="payType" class="form-item-box">
              <Select
                v-model="searchForm.payType"
                placeholder="请选择"
                class="inputWidth150"
                clearable
              >
                <Option
                  :value="Number(item.code)"
                  v-for="item in dictPayType()"
                  :key="item.code"
                >
                  {{ item.label }}
                </Option>
              </Select>
            </FormItem>
            <FormItem
              label="汇款人姓名"
              prop="applyName"
              class="form-item-box5"
            >
              <Input
                v-model="searchForm.applyName"
                class="inputWidth150"
                placeholder="请输入汇款人姓名"
                type="text"
                clearable
              />
            </FormItem>
            <FormItem label="操作人" prop="handler" class="form-item-box5">
              <Input
                v-model="searchForm.handler"
                class="inputWidth150"
                placeholder="请输入操作人"
                type="text"
                clearable
              />
            </FormItem>
            <FormItem label="充值时间" class="form-item-box5">
              <DatePicker
                  :editable="false"
                  v-model="selectDate"
                  :options="{ shortcuts: shortcuts() }"
                  style="width: 200px"
                  format="yyyy-MM-dd HH:mm:ss"
                  placeholder="选择起-始时间"
                  type="datetimerange"
                  @on-change="selectDateRange"
                  @on-open-change="handleOpenChange"
              />
            </FormItem>
            <FormItem label="归账时间" class="form-item-box5">
              <DatePicker
                  :editable="false"
                  v-model="selectDateAccounting"
                  :options="{ shortcuts: shortcuts() }"
                  style="width: 200px"
                  format="yyyy-MM-dd HH:mm:ss"
                  placeholder="选择起-始时间"
                  type="datetimerange"
                  @on-change="selectDateRangeAccounting"
                  @on-open-change="handleOpenChange2"
              />
            </FormItem>
          </span>
          <FormItem class="br form-item-box5" style="margin-left: -35px">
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
      <Row class="operation">
        <Button icon="md-refresh" @click="handleReset">刷新</Button>
        <Button
          v-has="'edit'"
          icon="ios-pricetags"
          type="success"
          style="margin-right: 20px"
          @click="batchAll()"
          >批量归账</Button
        >
        <Button
          v-has="'output'"
          icon="md-exit"
          style="background: #888888; color: #fff; margin-right: 20px"
          @click="exportAll()"
          >导出</Button
        >
        <Button type="warning"
          >$总充值金额: {{ toDecimal(totalRechargeAmount) }}</Button
        >
      </Row>
      <Table
        style="overflow: auto"
        ref="table"
        :columns="columns"
        :data="dataList"
        :loading="loading"
        border
        show-summary
        :summary-method="handleSummary"
        @on-selection-change="showSelect"
      ></Table>
      <Row class="page" justify="end" type="flex">
        <Page
          :current="searchForm.page"
          :page-size="searchForm.pageSize"
          :page-size-opts="[10, 20, 50, 100, 200, 300, 500, 1000]"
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

    <Modal
      v-model="modalShow"
      :loading="modalLoading"
      title="审核提示"
      width="300"
      @on-ok="submit"
    >
      <Form ref="formSubmit" :model="formSubmit">
        <FormItem prop="id" class="form-item-box">
          <Input
            v-model="formSubmit.remark"
            placeholder="请输入审核原因"
            type="textarea"
            :maxlength="20"
            show-word-limit
          />
        </FormItem>
      </Form>
    </Modal>
  </div>
</template>

<script>
import mixins from "@views/mixins";
import {
  convertEmptyStringsToNull,
  defaultDateRange,
  formatDate,
  getCurrentTimeString,
  toDecimal,
  viewImage,
} from "@/libs/util";
import {
  dictAccountingStatus,
  dictIsTrueStatus,
  dictMerchantBaseType,
  dictOrderStatus,
  dictPayType,
  getLabel,
  getLabelColor,
  tableHeight,
} from "@/libs/dict";
import {
  accountingApi,
  batchAccounting,
  rechargeOrderList,
  rechargeOrderReview,
} from "@/api/fiance-api";
import permissionsMins from "@views/permissionsMins";
import { Button } from "view-design";
import InputNumberValue from "@views/my-components/xboot/input-number-value.vue";
export default {
  name: "recharge-record-list12",
  components: { InputNumberValue, Button },
  mixins: [mixins, permissionsMins],
  computed: {
    dictMerchantBaseType() {
      return dictMerchantBaseType;
    },
  },
  data() {
    return {
      drop: true,
      dropDownContent: "收起",
      dropDownIcon: "ios-arrow-up",
      visible: false,
      loading: true,
      openSearch: true,
      operationLoading: false,
      selectList: [],
      tabInitValue: 0,
      searchForm: {
        userId: null,
        orderNo: null,
        phone: null,
        firstPhone: null,
        isTest: null,
        realname: null,
        applyName: null, // 汇款人姓名
        status: null,
        startTime: null, // 加入时间 start
        endTime: null, // 加入时间 end
        currencyName: null,
        handler: null, // 操作员
        accountingStartTime: null, // 归账开始时间
        accountingEndTime: null, // 归账结束时间
        rechargeType: null, // 充值渠道
        walletAddress: null, // 充值地址
        payType: null,
      },
      selectDate: null,
      defaultTime: {
        start: { h: 0, m: 0, s: 0 },
        end: { h: 23, m: 59, s: 59 },
      },
      selectDateAccounting: null,
      form: {},
      // 审核
      modalShow: false,
      modalLoading: true,
      totalRechargeAmount: null, // 总充值金额
      formSubmit: {
        id: "",
        remark: "",
        status: "",
      },
      columns: [
        {
          key: "selection",
          title: "☑",
          type: "selection",
          width: 60,
          align: "center",
          fixed: "left",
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
          title: "真实姓名",
          key: "realname",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            return h("div", row.realname || "--");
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
          title: "姓名 / 顶级手机号",
          key: "nameAndPhone",
          align: "center",
          width: 150,
          render: (h, { row }) => {
            return h("div", [
              h("div", row.firstName || "--"), // 第一行显示姓名
              h("div", row.firstPhone || "--"), // 第二行显示手机号
            ]);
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
          title: "充值渠道",
          key: "rechargeType",
          align: "center",
          width: 140,
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(
                      dictMerchantBaseType,
                      row.rechargeType
                    ),
                  },
                },
                getLabel(dictMerchantBaseType, row.rechargeType)
              ),
            ]);
          },
        },
        {
          title: "支付方式",
          key: "payType",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            if (row.rechargeType !== 2) {
              return h("div", "--");
            }
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(dictPayType, row.payType),
                  },
                },
                getLabel(dictPayType, row.payType)
              ),
            ]);
          },
        },
        // {
        //   title: "上级ID",
        //   key: "pid",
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
          key: "orderNo",
          align: "center",
          width: 200,
          render: (h, { row }) => {
            return h("div", row.orderNo || "--");
          },
        },
        {
          title: "三方充值订单号",
          key: "orderCode",
          align: "center",
          width: 220,
          render: (h, { row }) => {
            if (!row.orderCode) {
              return h("span", "--"); // 订单号不存在时只显示 --
            }

            return h("div", [
              h(
                "a",
                {
                  attrs: {
                    href: `${row.viewAddress}`,
                    target: "_blank",
                  },
                  style: {
                    color: "#6969fd", // 链接颜色
                    display: "inline-block",
                    margin: "5px",
                  },
                },
                row.orderCode
              ),
            ]);
          },
        },
        {
          title: "存款凭证",
          key: "pic",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            if (!row.pic) {
              return h("div", "--");
            }
            return h(
              "Button",
              {
                props: {
                  size: "small",
                  icon: "md-eye",
                },
                style: { marginRight: "5px", marginTop: "5px" },
                on: {
                  click: () => viewImage(row.pic),
                },
              },
              "查看"
            );
          },
        },
        {
          title: "汇款人姓名",
          key: "applyName",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            return h("div", row.applyName || "--");
          },
        },
        {
          title: "币种名称",
          key: "currencyName",
          align: "center",
          width: 70,
          render: (h, { row }) => {
            return h(
              "div",
              { style: { whiteSpace: "nowrap" } },
              row.currencyName || "--"
            );
          },
        },
        {
          title: "充值金额",
          key: "rechargeAmount",
          align: "center",
          width: 120,
          sortable: true,
          render: (h, { row }) => {
            if (Number(row.rechargeAmount) < 0) {
              return h(
                "div",
                { style: { color: "red" } },
                toDecimal(row.rechargeAmount || 0)
              );
            } else {
              return h(
                "div",
                { style: { color: "green" } },
                `+${toDecimal(row.rechargeAmount || 0)}`
              );
            }
          },
        },
        {
          title: "汇率",
          key: "currencyRate",
          align: "center",
          width: 110,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.currencyRate || "--");
          },
        },
        {
          title: "到账金额",
          key: "arrivalAmount",
          align: "center",
          width: 120,
          sortable: true,
          render: (h, { row }) => {
            if (Number(row.arrivalAmount) < 0) {
              return h(
                "div",
                { style: { color: "red" } },
                toDecimal(row.arrivalAmount || 0)
              );
            } else {
              return h(
                "div",
                { style: { color: "green" } },
                `+${toDecimal(row.arrivalAmount || 0)}`
              );
            }
          },
        },
        {
          title: "订单状态",
          key: "status",
          align: "center",
          width: 100,
          render: (h, { row }) => {
            return h(
              "Tag",
              { props: { color: getLabelColor(dictOrderStatus, row.status) } },
              getLabel(dictOrderStatus, row.status)
            );
          },
        },
        {
          title: "归账状态",
          key: "accountingState",
          align: "center",
          width: 100,
          render: (h, { row }) => {
            if (row.status === 2) {
              return h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(
                      dictAccountingStatus,
                      row.accountingState
                    ),
                  },
                },
                getLabel(dictAccountingStatus, row.accountingState) || "--"
              );
            }
            return h("div", "--");
          },
        },
        {
          title: "USDT地址",
          key: "walletAddress",
          align: "center",
          width: 220,
          render: (h, { row }) => {
            // 只有TRC20的才显示trc20地址
            if (row.rechargeType === 3) {
              return h("div", row.walletAddress || "--");
            }
            return h("div", "--");
          },
        },
        {
          title: "系统备注",
          key: "remark",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", { class: "ellipsis-cell" }, row.remark || "--");
          },
        },
        {
          title: "充值时间",
          key: "createdTime",
          align: "center",
          sortable: true,
          width: 170,
          render: (h, { row }) => {
            return h("div", row.createdTime);
          },
        },
        {
          title: "到账时间",
          key: "handleTime",
          align: "center",
          sortable: true,
          width: 170,
          render: (h, { row }) => {
            return h("div", row.handleTime || "--");
          },
        },
        {
          title: "归账时间",
          key: "accountingTime",
          align: "center",
          sortable: true,
          width: 170,
          render: (h, { row }) => {
            return h("div", row.accountingTime || "--");
          },
        },
        {
          title: "操作人",
          key: "handlerName",
          align: "center",
          width: 140,
          render: (h, { row }) => {
            return h("div", row.handlerName || "--");
          },
        },
        {
          title: "操作",
          key: "action",
          width: 110,
          align: "center",
          fixed: "right",
          render: (h, { row }) => {
            // 如果已归账
            if (row.accountingState === 1) {
              return h("div", { style: { color: "#2222fe" } }, "已归账");
            }
            // 待审核状态
            if (row.status === 1) {
              return (
                this.permissions.includes("edit") &&
                h("div", { style: { margin: "5px" } }, [
                  row.rechargeType === 1 &&
                    h(
                      "Button",
                      {
                        props: {
                          type: "success",
                          size: "small",
                          icon: "md-checkbox-outline",
                        },
                        style: {
                          marginRight: "5px",
                        },
                        on: {
                          click: () => {
                            this.pass(row);
                          },
                        },
                      },
                    ),
                  h(
                    "Button",
                    {
                      props: {
                        type: "error",
                        size: "small",
                        icon: "md-close-circle",
                      },
                      style: {
                        marginRight: "5px",
                      },
                      on: {
                        click: () => {
                          this.reject(row);
                        },
                      },
                    },
                  ),
                ])
              );
            }
            // 如果订单成功
            if (row.status === 2) {
              return h(
                "Button",
                {
                  props: {
                    ghost: true,
                    type: "warning",
                    size: "small",
                    icon: "ios-pricetags",
                  },
                  style: {
                    marginRight: "5px",
                    marginTop: "5px",
                  },
                  on: {
                    click: () => {
                      this.accounting(row);
                    },
                  },
                },
                "去归账"
              );
            }
            if (row.status === 3) {
              return h("div", { style: { color: "red" } }, "订单失败");
            }
            return h("div", "--");
          },
        },
      ],
      dataList: [],
      total: 0,
    };
  },
  methods: {
    dictPayType() {
      return dictPayType;
    },
    dictOrderStatus() {
      return dictOrderStatus;
    },
    dictAccountingStatus() {
      return dictAccountingStatus;
    },
    tableHeight() {
      return tableHeight;
    },
    toDecimal,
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
        this.searchForm.startTime = v[0] ? v[0] : null;
        this.searchForm.endTime = v[1] ? v[1] : null;
      }
    },
    handleOpenChange(open) {
      if (open && !this.selectDate) {
        const startDate = new Date();
        const endDate = new Date();
        startDate.setHours(
          this.defaultTime.start.h,
          this.defaultTime.start.m,
          this.defaultTime.start.s
        );
        endDate.setHours(
          this.defaultTime.end.h,
          this.defaultTime.end.m,
          this.defaultTime.end.s
        );
        this.searchForm.startTime = formatDate(startDate);
        this.searchForm.endTime = formatDate(endDate);
        this.selectDate = [startDate, endDate]; // 设置默认时分秒
      }
    },
    selectDateRangeAccounting(v) {
      if (v) {
        this.searchForm.accountingStartTime = v[0] ? v[0] : null;
        this.searchForm.accountingEndTime = v[1] ? v[1] : null;
      }
    },
    handleOpenChange2(open) {
      if (open && !this.selectDateAccounting) {
        const startDate = new Date();
        const endDate = new Date();
        startDate.setHours(
          this.defaultTime.start.h,
          this.defaultTime.start.m,
          this.defaultTime.start.s
        );
        endDate.setHours(
          this.defaultTime.end.h,
          this.defaultTime.end.m,
          this.defaultTime.end.s
        );
        this.searchForm.accountingStartTime = formatDate(startDate);
        this.searchForm.accountingEndTime = formatDate(endDate);
        this.selectDateAccounting = [startDate, endDate]; // 设置默认时分秒
      }
    },
    tabChange(value) {
      // 状态 状态 1: 审核中 2: 审核通过 3: 审核拒绝'
      this.searchForm.status = value;
      if (!value) {
        this.searchForm.status = null;
      }
      this.getDataList();
    },
    getDataList() {
      // 多条件搜索用户列表
      this.loading = true;
      const params = convertEmptyStringsToNull(this.searchForm);
      rechargeOrderList(params).then((res) => {
        this.loading = false;
        if (res.success) {
          if (
            res.result.pageInfoVO.records &&
            res.result.pageInfoVO.records.length > 0
          ) {
            res.result.pageInfoVO.records.map((item) => {
              console.log(item.status, item.accountingState);
              if (item.status === 2 && item.accountingState === 2) {
                item._disabled = false;
              } else {
                item._disabled = true;
              }
            });
          }

          this.dataList = res.result.pageInfoVO.records;
          this.total = res.result.pageInfoVO.total;
          //  总充值金额
          this.totalRechargeAmount = res.result.totalRechargeAmount;
          if (this.dataList.length == 0 && this.searchForm.page > 1) {
            this.searchForm.page -= 1;
            this.getDataList();
          }
        }
      });
    },
    showSelect(e) {
      this.selectList = e;
      this.selectList.length = e.length;
    },
    batchAll() {
      if (this.selectList.length <= 0) {
        this.$Message.warning("您还未选择要操作的数据");
        return;
      }
      this.$Modal.confirm({
        title: `温馨提示`,
        content: `您确认对这 ${this.selectList.length}条订单进行归账吗？`,
        loading: true,
        onOk: () => {
          const ids = this.selectList?.map((item) => item.id);
          batchAccounting({ ids: ids })
            .then((res) => {
              this.$Modal.remove();
              if (res.success) {
                this.$Message.success("操作成功");
                this.clearSelectAll();
                this.getDataList();
              }
            })
            .finally(() => {
              this.$Modal.remove();
            });
        },
      });
    },
    clearSelectAll() {
      this.$refs.table.selectAll(false);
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
      this.selectDateAccounting = null;
      this.searchForm.startTime = null;
      this.searchForm.endTime = null;
      this.searchForm.accountingStartTime = null;
      this.searchForm.accountingEndTime = null;
      // 重新加载数据
      this.getDataList();
    },
    // 拒绝
    reject(row) {
      this.modalShow = true;
      this.formSubmit.id = row.id;
      // 状态 状态 1: 审核中 2: 审核通过 3: 审核拒绝'
      this.formSubmit.status = 3; // 审核拒绝
    },
    // 审核拒绝弹窗
    submit() {
      if (!this.formSubmit.remark) {
        this.$Message.error("拒绝原因不能为空");
        this.modalLoading = false;
        return;
      }
      rechargeOrderReview(this.formSubmit)
        .then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.modalShow = false;
            this.formSubmit.remark = "";
            this.getDataList();
          }
        })
        .finally(() => {
          // this.formSubmit.transferAmount = null;
          this.formSubmit.remark = null;
          this.modalLoading = false;
          this.clearSelectAll();
        });
    },
    pass(row) {
      // 状态 状态 1: 审核中 2: 审核通过 3: 审核拒绝'
      this.$Modal.confirm({
        title: "温馨提示",
        content: "确认审核通过吗？",
        loading: true,
        onOk: () => {
          rechargeOrderReview({
            id: row.id,
            status: 2,
          })
            .then((res) => {
              if (res.success) {
                this.$Message.success("操作成功");
                this.$Modal.remove();
                this.getDataList();
              }
            })
            .catch(() => {
              this.$Modal.remove();
            })
            .finally(() => {
              this.$Modal.remove();
              this.clearSelectAll();
            });
        },
      });
    },
    // 归账
    accounting(row) {
      this.$Modal.confirm({
        title: "温馨提示",
        content: "确认归账吗？",
        loading: true,
        onOk: () => {
          accountingApi({
            id: row.id,
            accountingState: 1,
          })
            .then((res) => {
              if (res.success) {
                this.$Message.success("操作成功");
                this.$Modal.remove();
                this.getDataList();
              }
            })
            .catch(() => {
              this.$Modal.remove();
            })
            .finally(() => {
              this.$Modal.remove();
              this.clearSelectAll();
            });
        },
      });
    },
    handleSummary({ columns, data }) {
      const sums = {};
      columns.forEach((column, index) => {
        const key = column.key;
        if (key === "userId") {
          sums[key] = {
            key,
            value: "小计",
          };
          return;
        }
        const targetKeys = ["rechargeAmount", "arrivalAmount"];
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
    // 导出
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
                let value = row[col.key];
                if (col.key === "isTest") {
                  value = getLabel(dictIsTrueStatus, row[col.key]);
                } else if (col.key === "status") {
                  // 订单状态
                  value = getLabel(dictOrderStatus, row[col.key]);
                } else if (col.key === "rechargeType") {
                  // 充值渠道
                  value = getLabel(dictMerchantBaseType, row[col.key]);
                } else if (col.key === "payType") {
                  // 支付方式
                  value = getLabel(dictPayType, row[col.key]);
                } else if (col.key === "accountingState") {
                  // 归账状态 handleTime accountingTime
                  value = getLabel(dictAccountingStatus, row[col.key]);
                }else if (col.key === "nameAndPhone") {
                  const name = row.firstName || "--";
                  const phone = row.firstPhone || "--";
                  value = `${name} / ${phone}`;
                } else if (['walletAddress','handleTime','accountingTime'].includes(col.key)) {
                  value = value ? value : "--";
                } else if (
                  col.key === "arrivalAmount" ||
                  col.key === "rechargeAmount"
                ) {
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
            `充值记录_${getCurrentTimeString()}.csv`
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
