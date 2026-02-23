<template>
  <div class="user-edit">
    <Drawer
      title="新增实名认证"
      v-model="visible"
      width="700"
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
          :label-width="150"
        >
          <FormItem label="手机号" prop="phone" required :show-message="false">
            <Input
                v-model="submitForm.phone"
                autocomplete="off"
                :maxlength="16"
                placeholder="请输入手机号"
            />
          </FormItem>
          <FormItem label="真实姓名" prop="realName" required :show-message="false">
            <Input
              v-model="submitForm.realName"
              autocomplete="off"
              :maxlength="16"
              placeholder="请输入真实姓名"
            />
          </FormItem>
          <FormItem label="身份证号" prop="idCardNumber" required :show-message="false">
            <Input
              v-model="submitForm.idCardNumber"
              autocomplete="off"
              :maxlength="30"
              placeholder="请输入身份证号"
            />
          </FormItem>
          <FormItem label="身份证正面" prop="idCardFrontImg" :key="submitForm.idCardFrontImg">
            <upload-pic-thumb
              v-model="submitForm.idCardFrontImg"
              :multiple="false"
              height="60px"
              width="120px"
              :limit="1"
              :max-size="20"
            />
          </FormItem>
          <FormItem
            label="身份证反面"
            prop="icon"
            :key="submitForm.idCardBackImg"
          >
            <upload-pic-thumb
              v-model="submitForm.idCardBackImg"
              :multiple="false"
              height="60px"
              width="120px"
              :limit="1"
              :max-size="20"
            />
          </FormItem>
          <FormItem
              label="手持身份证正面图片"
              prop="icon"
              :key="submitForm.handIdCardFrontImg"
          >
            <upload-pic-thumb
                v-model="submitForm.handIdCardFrontImg"
                :multiple="false"
                height="60px"
                width="120px"
                :limit="1"
                :max-size="20"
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
import {authenticationSave} from "@/api/member-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
export default {
  name: "addRelameModal",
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
        idCardFrontImg: "",
        idCardBackImg: "",
        handIdCardFrontImg: "",
        idCardNumber: "",
        realName: null,
        phone: null,
        googleCode: null,
      },
      formValidate: {},
    };
  },
  methods: {
    submit() {
      if (!this.submitForm.phone) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "请输入手机号",
        });
        return;
      }
      if (!this.submitForm.realName) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "请输入真实姓名",
        });
        return;
      }
      if (!this.submitForm.idCardNumber) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "请输入身份证号",
        });
        return;
      }
      if (!/^(^\d{15}$)|(^\d{17}(\d|X|x)$)$/.test(this.submitForm.idCardNumber)) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "身份证号必须是15或18位数字，最后一位可以为X",
        });
        return;
      }
      if (!this.submitForm.idCardFrontImg || !this.submitForm.idCardBackImg || !this.submitForm.handIdCardFrontImg) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "请上传身份证照片",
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
        ...this.submitForm,
      };
      authenticationSave(params).then((res) => {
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
      this.submitForm.googleCode = "";
      this.submitForm.idCardNumber = "";
      this.submitForm.idCardFrontImg = "";
      this.submitForm.idCardBackImg = "";
      this.submitForm.handIdCardFrontImg = "";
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
