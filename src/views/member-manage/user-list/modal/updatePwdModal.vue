<template>
  <div class="user-edit">
    <Drawer
      title="修改密码"
      v-model="visible"
      width="450"
      draggable
      :mask-closable="false"
    >
      <div
        :style="{ maxHeight: maxHeight, minHeight: '700px' }"
        class="drawer-content"
      >
        <Form
          ref="form"
          :model="form"
          :rules="formValidate"
          label-colon
          label-position="right"
          :label-width="120"
        >
          <FormItem label="会员ID" prop="id" required :show-message="false">
            <InputNumber
              :min="0"
              :max="999999999999999"
              v-model="form.id"
              style="width: 100%"
              placeholder="请输入会员ID"
              disabled
            />
          </FormItem>
          <FormItem label="手机号" prop="phone" required :show-message="false">
            <InputNumber
              :min="0"
              :max="999999999999999"
              v-model="form.phone"
              style="width: 100%"
              disabled
              placeholder="请输入手机号"
            />
          </FormItem>
          <FormItem label="登录密码" prop="password" class="form-item-box">
            <SetPassword
              v-model="form.password"
              placeholder="不修改密码请留空"
            />
          </FormItem>
          <FormItem label="支付密码" prop="payPassword" class="form-item-box">
            <SetPassword
              v-model="form.payPassword"
              placeholder="不修改密码请留空"
            />
          </FormItem>
          <FormItem label="Google验证码" prop="googleCode" required :show-message="false">
            <Input
                :maxlength="6"
                type="number"
                v-model="form.googleCode"
                style="width: 100%"
                placeholder="请输入6位Google验证码"
            />
          </FormItem>
        </Form>
      </div>
      <div class="drawer-footer br">
        <Button type="primary" :loading="submitLoading" @click="submit"
          >提交</Button
        >
        <Button @click="visible = false">取消</Button>
      </div>
    </Drawer>
  </div>
</template>

<script>
import { editMember } from "@/api/member-api";
import SetPassword from "@views/my-components/xboot/set-password.vue";
export default {
  name: "updatePwdModal",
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
      form: {},
      submitForm: {
        name: null,
      },
      formValidate: {},
    };
  },
  methods: {
    submit() {
      if (!this.form.googleCode || !/^\d{6}$/.test(this.form.googleCode)) {
        this.$Notice.error({
          title: this.form.googleCode ? "验证失败" : "温馨提示",
          desc: this.form.googleCode
              ? "Google验证码必须是6位数字"
              : "请输入Google验证码",
        });
        return false;
      }
      this.submitLoading = true;
      const params = {
        ...this.form,
        walletAddress: this.form.walletAddress ? this.form.walletAddress : null,
      };
      editMember(params).then((res) => {
        this.submitLoading = false;
        if (res.success) {
          this.$Message.success("操作成功");
          this.$emit("on-submit", true);
          this.visible = false;
        }
      });
    },
    setCurrentValue(value) {
      if (value === this.visible) {
        return;
      }
      // 清空数据
      this.$refs.form.resetFields();
      this.form = this.data;
      this.form.password = ""; // 登录密码
      this.form.payPassword = ""; // 支付密码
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
};
</script>

<style lang="less">
@import "@/styles/drawer-common.less";
</style>
