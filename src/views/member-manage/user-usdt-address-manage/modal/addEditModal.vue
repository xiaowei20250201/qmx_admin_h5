<template>
  <div class="user-edit">
    <Drawer
      :title="title"
      v-model="visible"
      width="600"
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
          :label-width="120"
        >
          <FormItem label="用户ID" prop="id">
            <Input
              v-model="form.id"
              autocomplete="off"
              :maxlength="50"
              placeholder="请输入用户ID"
              disabled
            />
          </FormItem>
          <FormItem label="手机号" prop="phone">
            <InputNumber
              :min="0"
              :max="999999999999999"
              disabled
              v-model="form.phone"
              style="width: 100%"
              placeholder="请输入手机号"
            />
          </FormItem>
          <FormItem label="真实姓名" prop="realName">
            <Input
              v-model="form.realName"
              autocomplete="off"
              :maxlength="50"
              placeholder="请输入真实姓名"
              disabled
            />
          </FormItem>
          <FormItem
            label="网络协议"
            prop="walletType"
            required
            :show-message="false"
          >
            <Select v-model="form.walletType" placeholder="请选择">
              <Option
                v-for="item in dictWalletType"
                :key="Number(item.code)"
                :value="Number(item.code)"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <FormItem
            label="钱包地址"
            prop="walletAddress"
            required
            :show-message="false"
          >
            <Input
              v-model="form.walletAddress"
              autocomplete="off"
              :maxlength="100"
              placeholder="请输入钱包地址"
            />
          </FormItem>
          <FormItem label="Google验证码" prop="googleCode" required :show-message="false">
            <Input
                type="number"
                :maxlength="6"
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
import WangEditor from "@views/my-components/xboot/wang-editor.vue";
import dict from "@views/my-components/xboot/dict.vue";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import { walletAddressEdit } from "@/api/member-api";
import { dictWalletType } from "@/libs/dict";

export default {
  name: "user-usdt-address-manage-modal",
  computed: {
    dictWalletType() {
      return dictWalletType;
    },
  },
  components: { uploadPicThumb, dict, WangEditor },
  props: {
    value: {
      type: Boolean,
      default: false,
    },
    data: {
      type: Object,
    },
    type: {
      type: String,
      default: "1",
    },
  },
  data() {
    return {
      title: "",
      visible: this.value,
      submitLoading: false,
      maxHeight: 510,
      form: {},
      formValidate: {},
    };
  },
  methods: {
    submit() {
      if (!this.form.walletType) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "网络协议不能为空",
        });
        return;
      }
      if (!this.form.walletAddress) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "钱包地址不能为空",
        });
        return;
      }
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
      if (this.type === "1") {
        // 编辑
        walletAddressEdit({
          id: this.form.id,
          walletType: this.form.walletType,
          walletAddress: this.form.walletAddress,
        }).then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.visible = false;
          }
        });
      }
    },
    setCurrentValue(value) {
      if (value === this.visible) {
        return;
      }
      this.maxHeight =
        Number(document.documentElement.clientHeight - 121) + "px";
      this.title = this.type === "1" ? "编辑" : "新增";
      this.$refs.form.resetFields();
      console.log("this.data", this.data);
      if (this.type === "1") {
        this.form = this.data;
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
};
</script>

<style lang="less">
@import "@/styles/drawer-common.less";
</style>
