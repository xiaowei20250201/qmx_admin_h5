<template>
  <div class="user-edit">
    <Drawer
      title="余额增减"
      v-model="visible"
      width="450"
      draggable
      :mask-closable="false"
    >
      <div :style="{ maxHeight: maxHeight }" class="drawer-content">
        <Form
          ref="form"
          :model="submitForm"
          :rules="formValidate"
          label-colon
          label-position="right"
          :label-width="120"
        >
          <FormItem label="手机号" prop="phone" required :show-message="false">
            <InputNumber
              :min="0"
              :max="999999999999999"
              v-model="submitForm.phone"
              style="width: 100%"
              disabled
              placeholder="请输入手机号"
            />
          </FormItem>
          <FormItem
            label="变动金额"
            prop="amount"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999999999"
              :min="0"
              v-model="submitForm.amount"
              placeholder="请输入变动金额"
              style="width: 100%"
            />
          </FormItem>
          <FormItem
            label="类型"
            prop="typeChild"
            required
            :show-message="false"
          >
            <RadioGroup v-model="submitForm.typeChild">
<!--              <Radio :label="110006">系统上分</Radio>-->
              <Radio :label="110001">系统下分</Radio>
<!--              <Radio :label="110007">系统赠送</Radio>-->
            </RadioGroup>
          </FormItem>
          <FormItem
            label="变更理由"
            prop="remark"
            required
            :show-message="false"
          >
            <Input
              type="textarea"
              v-model="submitForm.remark"
              :rows="2"
              :maxlength="10"
              show-word-limit
              placeholder="请输入变更理由(10个字以内)"
            />
          </FormItem>
          <FormItem label="Google验证码" prop="googleCode" required :show-message="false">
            <Input
                :maxlength="6"
                type="number"
                v-model="submitForm.googleCode"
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
import { balanceUpdate } from "@/api/fiance-api";
export default {
  name: "user-list-balanceModal",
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
        phone: null,
        amount: null,
        typeChild: null,
        remark: null,
        googleCode: null,
      },
      formValidate: {},
    };
  },
  methods: {
    submit() {
      if (!this.submitForm.amount) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "变动金额不能为空",
        });
        return;
      }
      if (!this.submitForm.typeChild) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "请选择类型",
        });
        return;
      }
      if (!this.submitForm.remark) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "变更理由不能为空",
        });
        return;
      }
      if (!this.submitForm.googleCode || !/^\d{6}$/.test(this.submitForm.googleCode)) {
        this.$Notice.error({
          title: this.submitForm.googleCode ? "验证失败" : "温馨提示",
          desc: this.submitForm.googleCode
              ? "Google验证码必须是6位数字"
              : "请输入Google验证码",
        });
        return false;
      }
      this.submitLoading = true;
      balanceUpdate(this.submitForm).then((res) => {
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
      this.submitForm.phone = this.data.phone;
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
