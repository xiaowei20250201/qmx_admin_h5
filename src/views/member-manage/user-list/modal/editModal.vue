<template>
  <div class="user-edit">
    <Drawer
      title="详情"
      v-model="visible"
      width="720"
      draggable
      :mask-closable="false"
    >
      <div :style="{ maxHeight: maxHeight }" class="drawer-content">
        <Form
          ref="form"
          :model="form"
          :rules="formValidate"
          label-colon
          label-position="right"
          :label-width="130"
          :readonly="true"
        >
          <Row :gutter="32">
            <Col span="12">
              <FormItem label="基本信息" prop="username">
                <Avatar :src="form.avatar" size="large" />
              </FormItem>
            </Col>
          </Row>
          <Row :gutter="32">
            <Col span="12">
              <FormItem label="用户ID" prop="id" class="form-item-box-border">
                {{ form.id || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem
                label="手机号"
                prop="phone"
                class="form-item-box-border"
              >
                {{ form.phone || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="上级ID" prop="pid" class="form-item-box-border">
                {{ form.pid || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem
                label="上级手机号"
                prop="pidPhone"
                class="form-item-box-border"
              >
                {{ form.pidPhone || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem
                label="顶级手机号"
                prop="firstPhone"
                class="form-item-box-border"
              >
                {{ form.firstPhone || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem
                label="邀请码"
                prop="invite"
                class="form-item-box-border"
              >
                {{ form.invite || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="VIP等级" prop="vid" class="form-item-box-border">
                {{ form.vid || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="层级" prop="level" class="form-item-box-border">
                {{ form.level }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="用户状态" class="form-item-box-border">
                {{ form.status === 0 ? "启用" : "冻结" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="网络协议" class="form-item-box-border">
                {{ getLabel(dictWalletType, form.walletType) }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem
                label="钱包地址"
                prop="walletAddress"
                class="form-item-box-border"
              >
                {{ form.walletAddress || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem
                label="合作等级"
                prop="cooperativeEquityLevel"
                class="form-item-box-border"
              >
                {{ form.cooperativeEquityLevel || "--" }}
              </FormItem>
            </Col>
          </Row>
          <Divider style="margin: 10px 0" />
          <Row :gutter="32">
            <Col span="12">
              <FormItem
                label="真实姓名"
                prop="realName"
                class="form-item-box-border"
              >
                {{ form.realName || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="性别" prop="gender" class="form-item-box-border">
                {{ form.gender == 1 ? "男" : form.gender == 0 ? "女" : "未知" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem
                label="认证状态"
                prop="isCertified"
                class="form-item-box-border"
              >
                {{
                  getLabel(dictIsAuthenticationStatus, form.isCertified) || "--"
                }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="身份证号" class="form-item-box-border">
                {{ form.idCardNo || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="拖账号" class="form-item-box-border">
                {{ form.isTest ? "是" : "否" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="邀请状态" class="form-item-box-border">
                {{ form.isInvite ? "开启" : "关闭" || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="注册IP" class="form-item-box-border">
                {{ form.registerIp || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="注册时间" class="form-item-box-border">
                {{ form.registerTime || "--" }}
              </FormItem>
            </Col>
          </Row>
          <Divider style="margin: 10px 0" />
          <Row :gutter="32">
            <Col span="12">
              <FormItem label="总资产" class="form-item-box-border">
                {{ toDecimal(form.totalAssets || 0) || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="会员余额" class="form-item-box-border">
                {{ toDecimal(form.balance || 0) || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="可用余额" class="form-item-box-border">
                {{ toDecimal(form.availableBalance || 0) || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="收益池余额" class="form-item-box-border">
                {{ toDecimal(form.fundBalance || 0) || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="累计充值" class="form-item-box-border">
                {{ toDecimal(form.totalArrivalAmount || 0) || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="累计提现" class="form-item-box-border">
                {{ toDecimal(form.totalWithdrawAmount || 0) || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="总投资" class="form-item-box-border">
                {{ toDecimal(form.investTotalAmount || 0) || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="累计收益" class="form-item-box-border">
                {{ toDecimal(form.investTotalIncome || 0) || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="待收本金" class="form-item-box-border">
                {{ toDecimal(form.principal || 0) || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="待收利息" class="form-item-box-border">
                {{ toDecimal(form.interest || 0) || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="宝箱次数" class="form-item-box-border">
                {{ form.boxCount || "--" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="彩蛋次数" class="form-item-box-border">
                {{ form.eggCount || "--" }}
              </FormItem>
            </Col>
          </Row>
          <Divider style="margin: 10px 0" />
          <Row :gutter="32">
            <Col span="12">
              <FormItem label="是否首存" class="form-item-box-border">
                {{ form.isFirstRecharge ? "是" : "否" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="是否首提" class="form-item-box-border">
                {{ form.isFirstWithdraw ? "是" : "否" }}
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem label="首次研发" class="form-item-box-border">
                {{ form.isFirstDev ? "是" : "否" }}
              </FormItem>
            </Col>
          </Row>
        </Form>
      </div>
      <div class="drawer-footer br">
        <!--        <Button type="primary" :loading="submitLoading" @click="submit"-->
        <!--          >提交</Button-->
        <!--        >-->
        <Button @click="visible = false">关 闭</Button>
      </div>
    </Drawer>
  </div>
</template>

<script>
import SetPassword from "@/views/my-components/xboot/set-password";
import { editMember } from "@/api/member-api";
import avatar from "@/assets/avatar.gif";
import { toDecimal } from "@/libs/util";
import {
  dictIsAuthenticationStatus,
  dictWalletType,
  getLabel,
} from "@/libs/dict";
export default {
  name: "user-list-editModal",
  computed: {
    dictWalletType() {
      return dictWalletType;
    },
    dictIsAuthenticationStatus() {
      return dictIsAuthenticationStatus;
    },
  },
  components: { SetPassword },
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
      visible: this.value,
      submitLoading: false,
      maxHeight: 510,
      avatar: avatar,
      form: {},
      formValidate: {},
    };
  },
  methods: {
    getLabel,
    toDecimal,
    submit() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          this.submitLoading = true;
          const params = {
            ...this.form,
            walletAddress: this.form.walletAddress
              ? this.form.walletAddress
              : null,
          };
          editMember(params).then((res) => {
            this.submitLoading = false;
            if (res.success) {
              this.$Message.success("操作成功");
              this.$emit("on-submit", true);
              this.visible = false;
            }
          });
        }
      });
    },
    setCurrentValue(value) {
      if (value === this.visible) {
        return;
      }
      this.maxHeight =
        Number(document.documentElement.clientHeight - 121) + "px";
      // 清空数据
      this.$refs.form.resetFields();
      this.form = this.data;
      this.form.password = ""; // 登录密码
      this.form.payPassword = ""; // 支付密码
      if (!this.form.avatar) {
        this.form.avatar = avatar;
      }
      this.visible = value;
    },
  },
  watch: {
    value(val) {
      this.setCurrentValue(val);
    },
    visible(value) {
      this.$emit("input", value);
    },
  },
  mounted() {},
};
</script>

<style lang="less" scoped>
@import "@/styles/drawer-common.less";
.form-item-box-border {
  color: #333; /* 字体颜色 */
  font-size: 16px; /* 字体大小 */
  //background-color: #f9f9f9; /* 背景颜色 */
  //border: 1px solid #bdbdbd; /* 边框 */
  //border-radius: 4px; /* 圆角 */
  font-weight: bold; /* 加粗 */
  margin-bottom: 9px;
}
</style>
