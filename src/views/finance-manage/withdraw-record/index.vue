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
          :label-width="75"
          :model="searchForm"
          inline
          label-colon
        >
          <FormItem label="订单号" prop="orderNo" class="form-item-box">
            <Input
              v-model="searchForm.orderNo"
              class="inputWidth145"
              placeholder="请输入订单号"
              type="text"
              clearable
            />
          </FormItem>
          <FormItem label="会员ID" prop="userId" class="form-item-box">
            <input-number-value
              v-model="searchForm.userId"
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
          <span v-if="drop">
            <FormItem label="手机号" prop="phone" class="form-item-box">
              <input-number-value
                v-model="searchForm.phone"
                placeholder="请输入手机号"
                width="145"
              />
            </FormItem>
            <FormItem label="真实姓名" prop="realname" class="form-item-box">
              <Input
                v-model="searchForm.realname"
                class="inputWidth145"
                placeholder="请输入真实姓名"
                type="text"
                clearable
              />
            </FormItem>
            <!--            <FormItem label="网络协议" prop="walletType" class="form-item-box">-->
            <!--              <Select-->
            <!--                v-model="searchForm.walletType"-->
            <!--                -->
            <!--                placeholder="请选择"-->
            <!--                class="inputWidth180"-->
            <!--              >-->
            <!--                <Option-->
            <!--                  v-for="item in dictWalletType"-->
            <!--                  :key="Number(item.code)"-->
            <!--                  :value="Number(item.code)"-->
            <!--                >-->
            <!--                  {{ item.label }}-->
            <!--                </Option>-->
            <!--              </Select>-->
            <!--            </FormItem>-->
           <FormItem label="提现类型" prop="type" class="form-item-box">
              <Select
                  v-model="searchForm.type"
                  placeholder="请选择"
                  class="inputWidth145"
              >
                <Option
                    v-for="item in hyWalletType()"
                    :key="Number(item.code)"
                    :value="Number(item.code)"
                >
                  {{ item.label }}
                </Option>
              </Select>
            </FormItem>
            <FormItem
                label="提款账号"
                prop="walletAddress"
                class="form-item-box"
            >
              <Input
                  v-model="searchForm.walletAddress"
                  class="inputWidth145"
                  clearable
                  placeholder="请输入钱包地址/支付宝账号/银行卡号"
                  type="text"
              />
            </FormItem>
            <FormItem label="提现金额" class="form-item-box">
              <Row>
                <Col>
                  <FormItem prop="withdrawStart" class="form-item-box5">
                    <input-number-value
                      v-model="searchForm.withdrawStart"
                      placeholder="开始"
                      width="60"
                    />
                  </FormItem>
                </Col>
                <Col> - &nbsp;</Col>
                <Col>
                  <FormItem prop="withdrawEnd" class="form-item-box">
                    <input-number-value
                      v-model="searchForm.withdrawEnd"
                      placeholder="结束"
                      width="60"
                    />
                  </FormItem>
                </Col>
              </Row>
            </FormItem>
            <FormItem
              label="顶级号码"
              prop="firstPhone"
              class="form-item-box"
            >
              <input-number-value
                v-model="searchForm.firstPhone"
                placeholder="请输入顶级手机号"
                width="145"
              />
            </FormItem>
            <FormItem label="操作人" prop="handler" class="form-item-box">
              <Input
                v-model="searchForm.handler"
                class="inputWidth145"
                placeholder="请输入操作人"
                type="text"
                clearable
              />
            </FormItem>
            <FormItem label="申请时间" class="form-item-box">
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
            <FormItem label="审核时间" class="form-item-box">
              <DatePicker
                  :editable="false"
                  v-model="selectDate2"
                  :options="{ shortcuts: shortcuts() }"
                  style="width: 200px"
                  format="yyyy-MM-dd HH:mm:ss"
                  placeholder="选择起-始时间"
                  type="datetimerange"
                  @on-change="selectDateRange2"
                  @on-open-change="handleOpenChange2"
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
      <Row class="operation">
        <Button icon="md-refresh" @click="handleReset">刷新</Button>
        <Button
          v-has="'output'"
          icon="md-exit"
          style="background: #888888; color: #fff; margin-right: 20px"
          @click="exportAll()"
          >导出</Button
        >
        <Button type="error"
        >$ 总提款: {{ toDecimal(totalWithdrawAmount) }}</Button
        >
        <Button type="warning" style="background: #8416f8"
        >$ USDT提款: {{ toDecimal(totalUSDTWithdrawAmount) }}</Button
        >
        <Button type="warning" style="background: #04a404"
        >$ RMB提款: {{ toDecimal(totalCNYWithdrawAmount) }}</Button
        >
        <!--        <Button-->
        <!--          v-has="'edit'"-->
        <!--          icon="ios-settings"-->
        <!--          style="background: #888888; color: #fff; margin-left: 20px"-->
        <!--          @click="setWithdrawAddress"-->
        <!--          :loading="getLoading"-->
        <!--          >设置财务出款地址</Button-->
        <!--        >-->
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

    <Modal v-model="modalShow" title="审核提示" width="400" @on-ok="submit">
      <Form ref="formSubmit" :model="formSubmit">
        <FormItem
          prop="remark"
          label="拒绝原因"
          required
          :show-message="false"
          v-if="modalType === 2"
        >
          <Input
            v-model="formSubmit.remark"
            placeholder="请输入拒绝原因"
            type="textarea"
            :maxlength="20"
            show-word-limit
          />
        </FormItem>
        <!--        <FormItem-->
        <!--          prop="transferAmount"-->
        <!--          label="转账金额"-->
        <!--          required-->
        <!--          :show-message="false"-->
        <!--          v-if="modalType === 1"-->
        <!--        >-->
        <!--          <InputNumber-->
        <!--            :max="999999999"-->
        <!--            :min="0"-->
        <!--            v-model="formSubmit.transferAmount"-->
        <!--            style="width: 100%"-->
        <!--            placeholder="请输入转账金额"-->
        <!--          />-->
        <!--        </FormItem>-->
      </Form>
      <template #footer>
        <Button @click="modalShow = false">取消</Button>
        <Button type="primary" :loading="modalLoading" @click="submit"
          >确认</Button
        >
      </template>
    </Modal>

    <Modal v-model="qrcodeModal" title="用户提现信息" width="450">
      <div
          v-if="qrCodeObj"
          style="
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        "
      >
        <div v-if="qrCodeObj?.type === 0" style="
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        ">
          <p style="line-height: 30px; font-weight: bold; word-break: break-all">
            钱包地址：{{ qrCodeObj?.walletAddress || "--" }}
          </p>
          <Divider />
          <qr-code
              :text="qrCodeObj?.walletAddress"
              :key="qrCodeObj?.walletAddress"
              :size="300"
          />
        </div>
        <div v-if="qrCodeObj?.type === 1" style="
          display: flex;
          flex-direction: column;
        ">
          <p style="line-height: 30px; font-weight: bold; word-break: break-all">
            银行名称：{{ qrCodeObj?.bankName || "--" }}
          </p>
          <p style="line-height: 30px; font-weight: bold; word-break: break-all">
            开户行：{{ qrCodeObj?.openBank || "--" }}
          </p>
          <p style="line-height: 30px; font-weight: bold; word-break: break-all">
            银行卡号：{{ qrCodeObj?.walletAddress || "--" }}
          </p>
        </div>
        <div v-if="qrCodeObj?.type === 2" style="
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        ">
          <p style="line-height: 30px; font-weight: bold; word-break: break-all" v-if="qrCodeObj?.walletAddress">
            支付宝账号：{{ qrCodeObj?.walletAddress || "--" }}
          </p>
          <Divider v-if="qrCodeObj?.paymentCode"/>
          <img :src="qrCodeObj?.paymentCode" style="width: 300px; height: 300px;" v-if="qrCodeObj?.paymentCode"/>
        </div>
        <div v-if="qrCodeObj?.type === 3" style="
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        ">
          <p style="line-height: 30px; font-weight: bold; word-break: break-all" v-if="qrCodeObj?.walletAddress">
            微信账号：{{ qrCodeObj?.walletAddress || "--" }}
          </p>
          <Divider v-if="qrCodeObj?.paymentCode"/>
          <img :src="qrCodeObj?.paymentCode" style="width: 300px; height: 300px;" v-if="qrCodeObj?.paymentCode"/>
        </div>
      </div>
      <div slot="footer">
        <Button @click="qrcodeModal = false">关闭</Button>
      </div>
    </Modal>
  </div>
</template>

<script>
import mixins from "@views/mixins";
import {
  convertEmptyStringsToNull,
  formatDate,
  getCurrentTimeString,
  toDecimal,
} from "@/libs/util";
import {
  dictIsTrueStatus,
  dictOrderStatus,
  dictSendEnergy,
  getLabel,
  getLabelColor, hyWalletType,
  tableHeight,
} from "@/libs/dict";
import {
  getWithdrawAddress,
  sendNlPost,
  setWithdrawAddress,
  withdrawOrderList,
  withdrawOrderReview,
} from "@/api/fiance-api";
import permissionsMins from "@views/permissionsMins";
import { Button, Input } from "view-design";
import InputNumberValue from "@views/my-components/xboot/input-number-value.vue";
export default {
  name: "withdraw-record1",
  components: { InputNumberValue, Button },
  mixins: [mixins, permissionsMins],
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
      qrcodeModal: false,
      qrCodeObj: null,
      defaultTime: {
        start: { h: 0, m: 0, s: 0 },
        end: { h: 23, m: 59, s: 59 },
      },
      searchForm: {
        pageSize: 15,
        userId: null,
        orderNo: null,
        phone: null,
        isTest: null,
        realname: null,
        status: null,
        walletAddress: null,
        walletType: null,
        startTime: null, // 加入时间 start
        endTime: null, // 加入时间 end
        firstPhone: null, // 顶级手机号
        handler: null, // 操作员
        handleStartTime: null, // 审核时间 开始
        handleEndTime: null, // 审核时间 结束
        withdrawStart: null,
        withdrawEnd: null,
      },
      selectDate: null,
      selectDate2: null,
      form: {},
      // 审核
      modalShow: false,
      modalLoading: false,
      totalWithdrawAmount: null, // 总提款金额
      modalType: null, // 1 通过  2 拒绝
      formSubmit: {
        id: "",
        remark: "",
        status: "",
        // transferAmount: null,
      },
      columns: [
        {
          type: "index",
          width: 60,
          key: "indexName",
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
          title: "总投资",
          key: "investTotalAmount",
          align: "center",
          width: 140,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.investTotalAmount));
          },
        },
        {
          title: "提现金额",
          key: "withdrawAmount",
          align: "center",
          width: 130,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.withdrawAmount));
          },
        },
        {
          title: "提现手续费",
          key: "feeAmount",
          align: "center",
          width: 130,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.feeAmount));
          },
        },
        {
          title: "是否拖",
          key: "isTest",
          align: "center",
          width: 80,
          render: (h, { row }) => {
            return h(
              "Tag",
              { props: { color: row.isTest ? "red" : "green" } },
              row.isTest ? "是" : "否"
            );
          },
        },
        {
          title: "货币名称",
          key: "currencyName",
          align: "center",
          width: 95,
          render: (h, { row }) => {
            return h("div", row.currencyName || "--");
          },
        },
        {
          title: "提现状态",
          key: "status",
          align: "center",
          width: 95,
          fixed: "right",
          render: (h, { row }) => {
            return h(
              "Tag",
              { props: { color: getLabelColor(dictOrderStatus, row.status) } },
              getLabel(dictOrderStatus, row.status)
            );
          },
        },
        {
          title: "提现类型",
          key: "type",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            return h(
                "Tag",
                {
                  props: { color: getLabelColor(hyWalletType, row.type) },
                },
                getLabel(hyWalletType, row.type)
            );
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
          title: "到账金额",
          key: "transferAmount",
          align: "center",
          width: 130,
          sortable: true,
          render: (h, { row }) => {
            if(row.currencyName !== 'USDT'){
              return h(
                  "div",
                  '--'
              );
            }
            return h(
                "div",
                toDecimal(Number(row.withdrawAmount) - Number(row.feeAmount))
            );
          },
        },
        {
          title: "RMB到账金额",
          key: "arrivalCNY",
          align: "center",
          width: 150,
          sortable: true,
          render: (h, { row }) => {
            if(row.currencyName === 'USDT'){
              return h(
                  "div",
                  '--'
              );
            }
            return h(
                "div",
                toDecimal(row.arrivalCNY)
            );
          },
        },
        {
          title: "提款账号信息",
          key: "walletAddress",
          align: "center",
          width: 125,
          render: (h, { row }) => {
            return h(
                "Button",
                {
                  props: {
                    size: "small",
                    icon: "md-eye",
                  },
                  style: {
                    marginRight: "5px",
                  },
                  on: {
                    click: () => {
                      this.showQrcode(row);
                    },
                  },
                },
                "查看"
            );
          },
        },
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
          title: "申请时间",
          key: "createdTime",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", row.createdTime || "--");
          },
        },
        {
          title: "审核时间",
          key: "handleTime",
          align: "center",
          width: "180px",
          render: (h, { row }) => {
            return h("div", row.handleTime || "--");
          },
        },
        {
          title: "备注",
          key: "remark",
          align: "center",
          width: 200,
          render: (h, { row }) => {
            return h("div", { class: "ellipsis-cell" }, row.remark || "--");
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
          title: "是否已发能量",
          key: "isSendEnergy",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            return h(
              "Tag",
              {
                props: {
                  color: getLabelColor(dictSendEnergy, row.isSendEnergy),
                },
              },
              getLabel(dictSendEnergy, row.isSendEnergy)
            );
          },
        },
        {
          title: "操作",
          key: "action",
          width: 140,
          align: "center",
          fixed: "right",
          render: (h, { row }) => {
            return h("div", { style: { margin: "5px" } }, [
              row.status !== 1 && h("div", "已审核"),
              row.status === 1 && this.permissions.includes("edit")
                ? h(
                    "Button",
                    {
                      props: {
                        type: "success",
                        size: "small",
                        icon: "md-checkbox-outline",
                      },
                      style: {
                        marginRight: "5px",
                        marginTop: "5px",
                      },
                      on: {
                        click: () => {
                          this.pass(row);
                        },
                      },
                    },
                  )
                : null,
              row.status === 1 && this.permissions.includes("edit")
                ? h(
                    "Button",
                    {
                      props: {
                        type: "error",
                        size: "small",
                        icon: "md-close-circle",
                      },
                      style: {
                        marginRight: "5px",
                        marginTop: "5px",
                      },
                      on: {
                        click: () => {
                          this.reject(row);
                        },
                      },
                    },
                  )
                : null,
              row.status === 1 &&
              this.permissions.includes("edit") &&
              !row.isSendEnergy
                ? h(
                    "Button",
                    {
                      props: {
                        type: "warning",
                        size: "small",
                        icon: "md-color-wand",
                      },
                      style: {
                        marginRight: "5px",
                        marginTop: "5px",
                      },
                      on: {
                        click: () => {
                          this.sendNl(row);
                        },
                      },
                    },
                  )
                : null,
            ]);
          },
        },
      ],
      dataList: [],
      total: 0,
      getLoading: false,
      deliveryUSDTAddress: null,
    };
  },
  methods: {
    hyWalletType(){
      return hyWalletType;
    },
    dictOrderStatus() {
      return dictOrderStatus;
    },
    tableHeight() {
      return tableHeight;
    },
    getLabel,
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
    selectDateRange2(v) {
      if (v) {
        this.searchForm.handleStartTime = v[0] ? v[0] : null;
        this.searchForm.handleEndTime = v[1] ? v[1] : null;
      }
    },
    handleOpenChange2(open) {
      if (open && !this.selectDate2) {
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
        this.searchForm.handleStartTime = formatDate(startDate);
        this.searchForm.handleEndTime = formatDate(endDate);
        this.selectDate2 = [startDate, endDate]; // 设置默认时分秒
      }
      console.log(this.selectDate2);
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
      withdrawOrderList(params).then((res) => {
        this.loading = false;
        if (res.success) {
          this.dataList = res.result.pageInfoVO.records;
          this.total = res.result.pageInfoVO.total;
          //  总充值金额
          //  总充值金额
          this.totalWithdrawAmount = res.result.totalWithdrawAmount;
          this.totalCNYWithdrawAmount = res.result.totalCNYWithdrawAmount;
          this.totalUSDTWithdrawAmount = res.result.totalUSDTWithdrawAmount;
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
      this.selectDate2 = null;
      this.searchForm.startDate = null;
      this.searchForm.endDate = null;
      this.searchForm.handleStartTime = null;
      this.searchForm.handleEndTime = null;
      // 重新加载数据
      this.getDataList();
    },
    // 拒绝
    reject(row) {
      this.modalShow = true;
      this.modalType = 2; // 拒绝类型
      this.formSubmit.id = row.id;
      this.formSubmit.status = 3; // 审核拒绝
      // this.formSubmit.transferAmount = null;
    },
    // 审核拒绝弹窗
    submit() {
      // if (this.modalType === 1 && !this.formSubmit.transferAmount) {
      //   this.$Message.error("确认转账金额不能为空");
      //   return;
      // }
      if (this.modalType === 2 && !this.formSubmit.remark) {
        this.$Message.error("拒绝原因不能为空");
        return;
      }
      this.modalLoading = true;
      withdrawOrderReview(this.formSubmit)
        .then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.modalShow = false;
            this.getDataList();
            this.formSubmit.remark = null;
          }
        })
        .finally(() => {
          // this.formSubmit.transferAmount = null;
          this.formSubmit.remark = null;
          this.modalLoading = false;
        });
    },
    pass(row) {
      // this.modalShow = true;
      this.modalType = 1; // 同意
      this.formSubmit.id = row.id;
      this.formSubmit.status = 2; // 审核拒绝 状态 状态 1: 审核中 2: 审核通过 3: 审核拒绝'
      this.formSubmit.remark = null;
      // 状态 状态 1: 审核中 2: 审核通过 3: 审核拒绝'
      this.$Modal.confirm({
        title: "温馨提示",
        content: "确认审核通过吗？",
        loading: true,
        onOk: () => {
          this.submit();
          setTimeout(() => {
            this.$Modal.remove();
          }, 200);
        },
      });
    },
    sendNl(row) {
      this.$Modal.confirm({
        title: "温馨提示",
        content: "确认发能量吗？",
        loading: true,
        onOk: () => {
          sendNlPost({ id: row.id })
            .then((res) => {
              if (res.code == 200) {
                this.getDataList();
                this.$Message.success("操作成功");
              }
            })
            .finally((e) => {
              this.$Modal.remove();
            });
        },
      });
    },
    showQrcode(row) {
      this.qrcodeModal = true;
      this.qrCodeObj = row;
    },
    async setWithdrawAddress() {
      // 获取财务出款地址
      this.getLoading = true;
      getWithdrawAddress({})
        .then((res) => {
          this.deliveryUSDTAddress = res.result || "";
        })
        .finally((e) => {
          this.getLoading = false;
        });

      this.$Modal.confirm({
        title: "设置财务出款地址",
        render: (h) => {
          return h("Input", {
            props: {
              size: "large",
              placeholder: "请输入出款地址",
              value: this.deliveryUSDTAddress,
            },
            on: {
              input: (newValue) => {
                this.deliveryUSDTAddress = newValue; // 更新输入值
              },
            },
          });
        },
        okText: "确认", // 确认按钮文本
        cancelText: "取消", // 取消按钮文本
        footerHide: false, // 确保底部显示
        onOk: () => {
          setWithdrawAddress({ deliveryUSDTAddress: this.deliveryUSDTAddress })
            .then((res) => {
              this.deliveryUSDTAddress = res.result || "";
              if (res.code == 200) {
                this.$Message.success("操作成功");
              }
            })
            .finally((e) => {
              this.getLoading = false;
            });
        },
        onCancel: () => {
          console.log("用户取消输入"); // 处理取消逻辑
        },
      });
    },
    handleSummary({ columns, data }) {
      const sums = {};
      columns.forEach((column) => {
        const key = column.key;
        if (key === "userId") {
          sums[key] = {
            key,
            value: "小计",
          };
          return;
        }
        const targetKeys = [
          "investTotalAmount",
          "withdrawAmount",
          "feeAmount", // 加入 feeAmount 用于计算 transferAmount
          "arrivalCNY"
        ];

        // 特殊处理 arrivalCNY，排除 currencyName 为 USDT 的行
        //   { code: 0, label: "USD", color: "#8416f8" },
        // { code: 1, label: "银行卡", color: "#e80440" },
        // { code: 2, label: "支付宝", color: "#428ff6" },
        // type
        let values;
        if (key === "arrivalCNY") {
          values = data
              .filter(item => item.currencyName !== 'USDT')
              .map(item => Number(item[key]));
        } else {
          values = data.map((item) => Number(item[key]));
        }

        if (
            !values.every((value) => isNaN(value)) &&
            targetKeys.includes(key)
        ) {
          const v = values.reduce((prev, curr) => {
            const value = Number(curr);
            if (!isNaN(value)) {
              return prev + value; // 确保这里是 value
            }
            return prev; // 返回之前的值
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

      // 计算 transferAmount，只统计 currencyName !== 'CNY' 的数据
      const filteredData = data.filter(item => item.currencyName !== 'CNY');
      const feeValues = filteredData.map(item => Number(item.feeAmount));
      const withdrawValues = filteredData.map(item => Number(item.withdrawAmount));
      const totalWithdraw = withdrawValues.reduce((prev, curr) => {
        return !isNaN(curr) ? prev + curr : prev;
      }, 0);
      const totalFees = feeValues.reduce((prev, curr) => {
        return !isNaN(curr) ? prev + curr : prev;
      }, 0);

      sums["transferAmount"] = {
        key: "transferAmount",
        value: toDecimal(totalWithdraw - totalFees),
      };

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
                  } else if (col.key === "nameAndPhone") {
                    value = `${row["firstName"] || '--'}/${row["firstPhone"] || '--'}`
                  }
                  else if (col.key === "status") {
                    // 订单状态
                    value = getLabel(dictOrderStatus, row[col.key]);
                  } else if (col.key === "walletAddress") {
                    // USD:  walletAddress
                    // 银行名称: bankName /  开户行: openBank / 银行卡号: walletAddress
                    // 支付宝账号: walletAddress / 收款码地址 paymentCode
                    if(row['type'] === 0){
                      value = `USD:${row["walletAddress"] || '--'}`
                    } else if (row['type'] === 1){
                      value = `银行:${row["bankName"] || '--'} / 开户行: ${row["openBank"] || '--'} / 卡号: ${row["walletAddress"] || '--'}`
                    } else if (row['type'] === 2){
                      value = `支付宝:${row["walletAddress"] || '--'} / 收款码地址: ${row["paymentCode"] || '--'}`
                    }
                  } else if (col.key === "isSendEnergy") {
                    value = getLabel(dictSendEnergy, row[col.key]);
                  } else if (
                      col.key === "investTotalAmount" ||
                      col.key === "withdrawAmount" ||
                      col.key === "feeAmount" ||
                      col.key === "arrivalCNY"
                  ) {
                    value = value ? toDecimal(value) : "0.00";
                  } else if (col.key === "transferAmount") {
                    value =
                        toDecimal(
                            Number(row["withdrawAmount"]) - Number(row["feeAmount"])
                        ) || "0.00";
                  }
                  return `"${value || "--"}"`; // 确保值被引号包围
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
              `提款记录_${getCurrentTimeString()}.csv`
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
