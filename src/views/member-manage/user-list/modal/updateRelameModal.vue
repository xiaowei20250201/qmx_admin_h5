<template>
  <div class="user-edit">
    <Drawer
      title="修改实名认证"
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
          <FormItem label="真实姓名" prop="name" required :show-message="false">
            <Input
              v-model="submitForm.name"
              autocomplete="off"
              :maxlength="16"
              placeholder="请输入真实姓名"
            />
          </FormItem>
          <FormItem label="身份证号" prop="idCardNo">
            <Input
              v-model="submitForm.idCardNo"
              autocomplete="off"
              :maxlength="30"
              placeholder="请输入身份证号"
            />
          </FormItem>
          <!--          <FormItem label="身份证正面" prop="icon" :key="form.credentialsFront">-->
          <!--            <upload-pic-thumb-->
          <!--              v-model="submitForm.credentialsFront"-->
          <!--              :multiple="false"-->
          <!--              height="80px"-->
          <!--              width="180px"-->
          <!--              :limit="1"-->
          <!--            />-->
          <!--          </FormItem>-->
          <!--          <FormItem-->
          <!--            label="身份证反面"-->
          <!--            prop="icon"-->
          <!--            :key="submitForm.credentialsBack"-->
          <!--          >-->
          <!--            <upload-pic-thumb-->
          <!--              v-model="submitForm.credentialsBack"-->
          <!--              :multiple="false"-->
          <!--              height="80px"-->
          <!--              width="180px"-->
          <!--              :limit="1"-->
          <!--            />-->
          <!--          </FormItem>-->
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
import { updateCertified } from "@/api/member-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
export default {
  name: "updateRelameModal",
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
        name: null,
        idCardNo: null,
        // credentialsFront: "",
        // credentialsBack: "",
        googleCode: null,
      },
      formValidate: {},
    };
  },
  methods: {
    submit() {
      if (!this.submitForm.name) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "请输入真实姓名",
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
      const params = {
        uid: this.form.id,
        name: this.submitForm.name ? this.submitForm.name : null,
        idCardNo: this.submitForm.idCardNo ? this.submitForm.idCardNo : null,
        googleCode: this.submitForm.googleCode ? this.submitForm.googleCode : null,
      };
      updateCertified(params).then((res) => {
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
      this.submitForm.name = this.data.realName ? this.data.realName : null;
      this.submitForm.idCardNo = this.data.idCardNo ? this.data.idCardNo : null;
      // this.submitForm.credentialsFront = this.data.credentialsFront;
      // this.submitForm.credentialsBack = this.data.credentialsBack;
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
