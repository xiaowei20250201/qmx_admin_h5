<template>
  <div class="search">
    <Card>
      <div>
        <Form
          ref="form"
          :model="form"
          :rules="formValidate"
          label-colon
          label-position="right"
          :label-width="180"
        >
          <Card>
            <Row>
              <Col :span="6">
                <FormItem
                  label="USDT提现开关"
                  prop="usedSwitch"
                >
                  <i-switch
                    size="large"
                    v-model="form.usedSwitch"
                    :true-value="1"
                    :false-value="0"
                  >
                    <span slot="open">开启</span>
                    <span slot="close">关闭</span>
                  </i-switch>
                </FormItem>
              </Col>
              <Col :span="6">
                <FormItem
                  label="银行卡提现开关"
                  prop="bankSwitch"
                >
                  <i-switch
                    size="large"
                    v-model="form.bankSwitch"
                    :true-value="1"
                    :false-value="0"
                  >
                    <span slot="open">开启</span>
                    <span slot="close">关闭</span>
                  </i-switch>
                </FormItem>
              </Col>
              <Col :span="6">
                <FormItem
                  label="支付宝提现开关"
                  prop="zfbSwitch"
                >
                  <i-switch
                    size="large"
                    v-model="form.zfbSwitch"
                    :true-value="1"
                    :false-value="0"
                  >
                    <span slot="open">开启</span>
                    <span slot="close">关闭</span>
                  </i-switch>
                </FormItem>
              </Col>
              <Col :span="6">
                <FormItem
                  label="微信提现开关"
                  prop="wxSwitch"
                >
                  <i-switch
                    size="large"
                    v-model="form.wxSwitch"
                    :true-value="1"
                    :false-value="0"
                  >
                    <span slot="open">开启</span>
                    <span slot="close">关闭</span>
                  </i-switch>
                </FormItem>
              </Col>
            </Row>

            <Row :gutter="20">
              <Col span="6">
                <FormItem label="USDT提现最小金额" prop="minWithdraw" required>
                  <InputNumber
                    :max="999999999"
                    :min="1"
                    v-model="form.minWithdraw"
                    style="width: 100%"
                    placeholder="USDT提现最小金额"
                  />
                </FormItem>
              </Col>
              <Col span="6">
                <FormItem label="USDT提现最大金额" prop="maxWithdraw" required>
                  <InputNumber
                    :max="999999999"
                    :min="1"
                    v-model="form.maxWithdraw"
                    style="width: 100%"
                    placeholder="USDT提现最大金额"
                  />
                </FormItem>
              </Col>

              <Col span="6">
                <FormItem label="银行卡提现最小金额" prop="minWithdraw" required>
                  <InputNumber
                    :max="999999999"
                    :min="1"
                    v-model="form.bankMinWithdraw"
                    style="width: 100%"
                    placeholder="银行卡提现最小金额"
                  />
                </FormItem>
              </Col>
              <Col span="6">
                <FormItem label="银行卡提现最大金额" prop="maxWithdraw" required>
                  <InputNumber
                    :max="999999999"
                    :min="1"
                    v-model="form.bankMaxWithdraw"
                    style="width: 100%"
                    placeholder="银行卡提现最大金额"
                  />
                </FormItem>
              </Col>
              <Col span="6">
                <FormItem label="支付宝提现最小金额" prop="minWithdraw" required>
                  <InputNumber
                    :max="999999999"
                    :min="1"
                    v-model="form.alipayMinWithdraw"
                    style="width: 100%"
                    placeholder="支付宝提现最小金额"
                  />
                </FormItem>
              </Col>
              <Col span="6">
                <FormItem label="支付宝提现最大金额" prop="maxWithdraw" required>
                  <InputNumber
                    :max="999999999"
                    :min="1"
                    v-model="form.alipayMaxWithdraw"
                    style="width: 100%"
                    placeholder="支付宝提现最大金额"
                  />
                </FormItem>
              </Col>
              <Col span="6">
                <FormItem label="微信提现最小金额" prop="minWithdraw" required>
                  <InputNumber
                    :max="999999999"
                    :min="1"
                    v-model="form.weChatMinWithdraw"
                    style="width: 100%"
                    placeholder="微信提现最小金额"
                  />
                </FormItem>
              </Col>
              <Col span="6">
                <FormItem label="微信提现最大金额" prop="maxWithdraw" required>
                  <InputNumber
                    :max="999999999"
                    :min="1"
                    v-model="form.weChatMaxWithdraw"
                    style="width: 100%"
                    placeholder="微信提现最大金额"
                  />
                </FormItem>
              </Col>
            </Row>

            <Row :gutter="20">
              <Col span="6">
                <FormItem label="提现所需充值" prop="withdrawNeedRecharge" required>
                  <InputNumber
                      :max="999999999"
                      :min="0"
                      v-model="form.withdrawNeedRecharge"
                      style="width: 100%"
                      placeholder="提现提现所需充值	"
                  />
                </FormItem>
              </Col>
              <Col span="6">
                <FormItem label="提现汇率" prop="withdrawRate" required>
                  <InputNumber
                      :max="999999999"
                      :min="0"
                      v-model="form.withdrawRate"
                      style="width: 100%"
                      placeholder="提现提现汇率	"
                  />
                </FormItem>
              </Col>
              <Col span="6">
                <FormItem label="提现手续费" prop="withdrawFee" required>
                  <InputNumber
                      :max="999999999"
                      :min="0"
                      v-model="form.withdrawFee"
                      style="width: 100%"
                      placeholder="提现手续费	"
                  />
                </FormItem>
              </Col>
              <Col span="6">
                <FormItem label="法币CNY提现手续费" prop="cnyWithdrawalFeeRate" required>
                  <InputNumber
                      :max="999999999"
                      :min="0"
                      v-model="form.cnyWithdrawalFeeRate"
                      style="width: 100%"
                      placeholder="提现手续费	"
                  />
                </FormItem>
              </Col>
            </Row>
            <Row :gutter="20">
              <Col span="6">
                <FormItem
                  label="收益池最低转入金额	"
                  prop="minRevenueTransferin"
                  required
                >
                  <InputNumber
                    :max="999999999"
                    :min="1"
                    v-model="form.minRevenueTransferin"
                    style="width: 100%"
                    placeholder="收益池最低转入金额	"
                  />
                </FormItem>
              </Col>
              <Col span="6">
                <FormItem
                  label="收益池最低转出金额	"
                  prop="minRevenueTransferout"
                  required
                >
                  <InputNumber
                    :max="999999999"
                    :min="1"
                    v-model="form.minRevenueTransferout"
                    style="width: 100%"
                    placeholder="收益池最低转出金额	"
                  />
                </FormItem>
              </Col>
              <Col :span="6">
                <FormItem
                  label="收益池每日转入次数限制(0不限制)"
                  prop="incomeInCount"
                  required
                >
                  <InputNumber
                    :min="0"
                    :max="999999999"
                    v-model="form.incomeInCount"
                    style="width: 100%"
                    placeholder="收益池每日转入次数限制"
                  />
                </FormItem>
              </Col>
              <Col :span="6">
                <FormItem
                  label="收益池每日转出次数限制(0不限制)"
                  prop="incomeOutCount"
                  required
                >
                  <InputNumber
                    :min="0"
                    :max="999999999"
                    v-model="form.incomeOutCount"
                    style="width: 100%"
                    placeholder="收益池每日转出次数限制(0不限制)"
                  />
                </FormItem>
              </Col>
            </Row>
            <Row :gutter="20">
              <Col :xs="12" :sm="12" :lg="12" :xl="6">
                <FormItem label="充值开始时间" prop="rechargeStartTime">
                  <TimePicker
                    format="HH:mm"
                    v-model="form.rechargeStartTime"
                    placeholder="充值开始时间"
                    type="time"
                    style="width: 100%"
                    @on-change="timeChangeRechargeStart"
                  />
                </FormItem>
              </Col>
              <Col :xs="12" :sm="12" :lg="12" :xl="6">
                <FormItem label="充值结束时间" prop="rechargeEndTime">
                  <TimePicker
                    format="HH:mm"
                    v-model="form.rechargeEndTime"
                    placeholder="充值结束时间不能为空"
                    type="time"
                    style="width: 100%"
                    @on-change="timeChangeRechargeEnd"
                  />
                </FormItem>
              </Col>
            </Row>
            <Row :gutter="20">
              <Col :xs="12" :sm="12" :lg="12" :xl="6">
                <FormItem label="提现开始时间" prop="withdrawStartTime">
                  <TimePicker
                    format="HH:mm"
                    v-model="form.withdrawStartTime"
                    placeholder="提现开始时间"
                    type="time"
                    style="width: 100%"
                    @on-change="timeChangeWithdrawStart"
                  />
                </FormItem>
              </Col>
              <Col :xs="12" :sm="12" :lg="12" :xl="6">
                <FormItem label="提现结束时间	" prop="withdrawEndTime">
                  <TimePicker
                    format="HH:mm"
                    v-model="form.withdrawEndTime"
                    placeholder="提现结束时间"
                    type="time"
                    style="width: 100%"
                    @on-change="timeChangeWithdrawEnd"
                  />
                </FormItem>
              </Col>
            </Row>

            <Row :gutter="20">
              <Col :xs="12" :sm="12" :lg="12" :xl="6">
                <FormItem
                  label="客服服务开始时间"
                  prop="customerServiceStartTime"
                >
                  <TimePicker
                    format="HH:mm"
                    v-model="form.customerServiceStartTime"
                    placeholder="客服服务开始时间"
                    type="time"
                    style="width: 100%"
                    @on-change="timeChangeServiceStart"
                  />
                </FormItem>
              </Col>
              <Col :xs="12" :sm="12" :lg="12" :xl="6">
                <FormItem
                  label="客服服务结束时间"
                  prop="customerServiceEndTime"
                >
                  <TimePicker
                    format="HH:mm"
                    v-model="form.customerServiceEndTime"
                    placeholder="客服服务结束时间"
                    type="time"
                    style="width: 100%"
                    @on-change="timeChangeServiceEnd"
                  />
                </FormItem>
              </Col>
            </Row>

          </Card>
          <Card style="margin-top: 10px">
            <Row :gutter="20">
              <Col :span="10">
                <FormItem label="USDT直充的汇率" prop="rechargeRate" required>
                  <InputNumber
                    :max="999999999"
                    :min="1"
                    v-model="form.rechargeRate"
                    style="width: 100%"
                    placeholder="USDT直充的汇率"
                  />
                </FormItem>
              </Col>
            </Row>
            <Row :gutter="20">
              <Col :span="10">
                <FormItem
                  label="USDT充值对接APPID"
                  prop="usdtRechargeAppid"
                  :label-width="170"
                >
                  <Input
                    v-model="form.usdtRechargeAppid"
                    autocomplete="off"
                    :maxlength="200"
                    placeholder="USDT充值对接APPID"
                  />
                </FormItem>
              </Col>
              <Col :span="10">
                <FormItem
                  label="USDT充值对接AppKEY"
                  prop="usdtRechargeAppkey"
                  :label-width="170"
                >
                  <Input
                    v-model="form.usdtRechargeAppkey"
                    autocomplete="off"
                    :maxlength="200"
                    placeholder="USDT充值对接AppKEY"
                  />
                </FormItem>
              </Col>
            </Row>
            <FormItem label="USDT充值对接URL" prop="usdtRechargeUrl">
              <Input
                v-model="form.usdtRechargeUrl"
                autocomplete="off"
                :maxlength="200"
                placeholder="USDT充值对接URL"
              />
            </FormItem>
            <FormItem label="USDT充值查询转账地址" prop="usdtRechargeViewUrl">
              <Input
                v-model="form.usdtRechargeViewUrl"
                autocomplete="off"
                :maxlength="200"
                placeholder="USDT充值查询转账地址"
              />
            </FormItem>
          </Card>
          <Card style="margin-top: 10px">
            <FormItem label="三方充值回调域名" prop="callbackDomain">
              <Input
                v-model="form.callbackDomain"
                autocomplete="off"
                :maxlength="200"
                placeholder="三方充值回调域名"
              />
            </FormItem>
            <FormItem label="推广链接" prop="promotionUrl">
              <Input
                v-model="form.promotionUrl"
                autocomplete="off"
                :maxlength="200"
                placeholder="推广链接"
              />
            </FormItem>
          </Card>
          <FormItem style="margin-top: 20px">
            <Button
              type="primary"
              :loading="submitLoading"
              @click="submit"
              v-has="'edit'"
              >确认更新
            </Button>
          </FormItem>
        </Form>
      </div>
    </Card>
  </div>
</template>

<script>
import mixins from "@views/mixins";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import { getSysConfig, sysConfigEdit } from "@/api/app-api";
export default {
  name: "basic-config",
  components: { uploadPicThumb },
  mixins: [mixins],
  data() {
    return {
      submitLoading: false,
      form: {
        merchantAvatar: "",
        merchantName: "",
        // kefuUrl: "",
        minRecharge: 0,
        maxRecharge: 0,
        rechargeRate: 0,
        minWithdraw: 0,
        maxWithdraw: 0,
        withdrawNeedRecharge: 0, // 提现所需充值
        withdrawFee: 0,
        cnyWithdrawalFeeRate: 0,
        withdrawRate: 0,
        minRechargeCny: 0,
        maxRechargeCny: 0,
        minRevenueTransferout: 0,
        minRevenueTransferin: 0,
        callbackDomain: "",
        usdtRechargeAppid: "",
        usdtRechargeAppkey: "",
        usdtRechargeUrl: "",
        usdtRechargeViewUrl: "", // USDT 充值查询转账地址
        rechargeStartTime: null, // 充值开始时间
        rechargeEndTime: null, // 充值结束时间
        withdrawStartTime: null, // 提款结束时间
        withdrawEndTime: null, // 提款结束时间
        customerServiceStartTime: null, // 客服服务开始时间
        customerServiceEndTime: null, // 客服服务结束时间
        incomeInCount: 0, // 收益池每日转入次数限制
        incomeOutCount: 0, // 收益池每日转出次数限制
        bankSwitch: 0, // 银行卡提现开关
        usedSwitch: 0, // USDT提现开关
        zfbSwitch: 0, // 支付宝提现开关
        wxSwitch: 0, // 微信提现开关
      },
      rechargeStartTime: null, // 充值开始时间
      rechargeEndTime: null, // 充值结束时间
      withdrawStartTime: null, // 提款结束时间
      withdrawEndTime: null, // 提款结束时间
      customerServiceStartTime: null, // 客服服务开始时间
      customerServiceEndTime: null, // 客服服务结束时间
      formValidate: {},
    };
  },
  methods: {
    // 查询所有系统配置
    getSysConfigFn() {
      getSysConfig(this.form).then((res) => {
        this.submitLoading = false;
        if (res.success) {
          // 确保赋值操作
          this.form = {
            ...this.form,
            ...res.result,
          };
          this.rechargeStartTime = res.result.rechargeStartTime; // 充值开始时间
          this.rechargeEndTime = res.result.rechargeEndTime; // 充值结束时间
          this.withdrawStartTime = res.result.withdrawStartTime; // 提款结束时间
          this.withdrawEndTime = res.result.withdrawEndTime; // 提款结束时间
          this.customerServiceStartTime = res.result.customerServiceStartTime; // 客服服务开始时间
          this.customerServiceEndTime = res.result.customerServiceEndTime; // 客服服务结束时间
        }
      });
    },
    submit() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          this.submitLoading = true;
          const params = {
            ...this.form,
            rechargeStartTime: this.rechargeStartTime, // 充值开始时间
            rechargeEndTime: this.rechargeEndTime, // 充值结束时间
            withdrawStartTime: this.withdrawStartTime, // 提款结束时间
            withdrawEndTime: this.withdrawEndTime, // 提款结束时间
            customerServiceStartTime: this.customerServiceStartTime, // 客服服务开始时间
            customerServiceEndTime: this.customerServiceEndTime, // 客服服务结束时间
          };
          sysConfigEdit(params).then((res) => {
            this.submitLoading = false;
            if (res.success) {
              this.$Message.success("操作成功");
              this.getSysConfigFn();
            }
          });
        }
      });
    },
    timeChangeRechargeStart(value) {
      this.rechargeStartTime = value ? value + ":00" : "00:00:00";
    },
    timeChangeRechargeEnd(value) {
      this.rechargeEndTime = value ? value + ":59" : "23:59:59";
    },
    timeChangeWithdrawStart(value) {
      this.withdrawStartTime = value ? value + ":00" : "23:59:59";
    },
    timeChangeWithdrawEnd(value) {
      console.log("修改前", value);
      this.withdrawEndTime = value ? value + ":59" : "23:59:59";
      console.log("修改后", this.withdrawEndTime);
    },
    timeChangeServiceStart(value) {
      this.customerServiceStartTime = value ? value : "00:00";
    },
    timeChangeServiceEnd(value) {
      console.log("value", value);
      this.customerServiceEndTime = value ? value : "23:59";
    },
  },
  mounted() {
    this.getSysConfigFn();
  },
};
</script>
