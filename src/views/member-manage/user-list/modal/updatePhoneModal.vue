<template>
  <div class="user-edit">
    <Drawer
      title="修改手机号"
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
          :model="submitForm"
          :rules="formValidate"
          label-colon
          label-position="right"
          :label-width="120"
        >
          <FormItem label="会员ID" prop="id">
            <Input
                v-model="form.id"
                autocomplete="off"
                :maxlength="30"
                placeholder="请输入会员ID"
                disabled
            />
          </FormItem>
          <FormItem label="原手机号" prop="phone">
            <Input
              v-model="form.phone"
              autocomplete="off"
              :maxlength="30"
              placeholder="请输入原手机号"
              disabled
            />
          </FormItem>
          <FormItem label="新手机号" prop="newPhone" required>
            <Input
                v-model="submitForm.newPhone"
                autocomplete="off"
                :maxlength="30"
                placeholder="请输入新手机号"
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
import {logoutUser, updateCertified, updatePhone} from "@/api/member-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
export default {
  name: "updatePhoneModal",
  components: { uploadPicThumb },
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
        id: null,
        phone: null,
        newPhone: null,
        googleCode: null,
      },
      formValidate: {},
    };
  },
  methods: {
    submit() {
      if (!this.submitForm.newPhone) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "请输入新手机号",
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
      const params = {
        id: this.form.id,
        phone: this.form.phone,
        newPhone: this.submitForm.newPhone ? this.submitForm.newPhone : null,
        googleCode: this.submitForm.googleCode ? this.submitForm.googleCode : null,
      };
      this.$Modal.confirm({
        title: `温馨提示`,
        content: `修改手机号是个严谨的操作，请确认核对无误后修改!`,
        loading: true,
        onOk: () => {
          updatePhone(params).then((res) => {
            this.$Modal.remove();
            this.submitLoading = false;
            if (res.success) {
              this.$Message.success("操作成功");
              this.$emit("on-submit", true);
              this.visible = false;
            }
          }).finally(() => {
            this.$Modal.remove();
          });
        },
      });
    },
    setCurrentValue(value) {
      if (value === this.visible) {
        return;
      }
      // 清空数据
      this.$refs.form.resetFields();
      this.form = this.data;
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
