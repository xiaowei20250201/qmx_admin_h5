<template>
  <div class="user-edit">
    <Drawer title="注册用户" v-model="visible" width="720">
      <div :style="{ maxHeight: maxHeight }" class="drawer-content">
        <Form
          ref="form"
          :model="form"
          :rules="formValidate"
          label-position="top"
        >
          <FormItem label="手机号" prop="phone">
            <Input
              v-model="form.phone"
              autocomplete="off"
              :maxlength="16"
              placeholder="请输入手机号"
            />
          </FormItem>
          <FormItem label="真实姓名" prop="realName">
            <Input
              v-model="form.realName"
              autocomplete="off"
              :maxlength="30"
              placeholder="请输入真实姓名"
            />
          </FormItem>
          <FormItem label="身份证号" prop="idCardNo">
            <Input
              v-model="form.idCardNo"
              autocomplete="off"
              :maxlength="30"
              placeholder="请输入身份证号"
            />
          </FormItem>
          <FormItem
            label="上级手机号"
            prop="parentPhone"
            required
            :show-message="false"
          >
            <Input
              v-model="form.parentPhone"
              autocomplete="off"
              :maxlength="16"
              placeholder="请输入上级手机号"
            />
          </FormItem>
          <FormItem
            label="登录密码（初始化密码：qwer1234 ）可自行删除修改"
            prop="password"
          >
            <SetPassword v-model="form.password" placeholder="请输入登录密码" />
          </FormItem>
          <FormItem
            label="支付密码（初始化密码：123456 ）可自行删除修改"
            prop="payPassword"
          >
            <SetPassword
              v-model="form.payPassword"
              placeholder="请输入支付密码"
            />
          </FormItem>
          <FormItem
            label="是否拖账号"
            prop="isTest"
            required
            :show-message="false"
          >
            <RadioGroup v-model="form.isTest">
              <Radio :label="1">是</Radio>
              <Radio :label="0">否</Radio>
            </RadioGroup>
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
import {
  validateUsername,
  validateMobile,
  validatePassword,
} from "@/libs/validate";
import SetPassword from "@/views/my-components/xboot/set-password";
import { addMember } from "@/api/member-api";
export default {
  name: "user-list-addModal",
  components: { SetPassword },
  props: {
    value: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      visible: this.value,
      submitLoading: false,
      maxHeight: 510,
      form: {
        phone: null, // 手机号
        realName: null, // 真实姓名
        idCardNo: null, // 身份证号
        // nickname: "", // 昵称
        pid: null, // 上级ID
        parentPhone: null, // 上级手机号
        password: "qwer1234", // 登录密码
        payPassword: "123456", // 交易密码
        isTest: 1,
      },
      formValidate: {
        phone: [
          { required: true, message: "请输入手机号", trigger: "change" },
          { validator: validateMobile, trigger: "change" },
        ],
        password: [
          { required: true, message: "请输入登录密码", trigger: "change" },
          { validator: validatePassword, trigger: "change" },
        ],
        payPassword: [
          { required: true, message: "请输入交易密码", trigger: "change" },
          { validator: validatePassword, trigger: "change" },
        ],
        // pid: [{ required: true, message: "请输入上级ID", trigger: "blur" }],
        parentPhone: [
          { required: true, message: "请输入上级手机号", trigger: "change" },
          { validator: validateMobile, trigger: "change" },
        ],
      },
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
      this.$refs.form.validate((valid) => {
        if (valid) {
          // 添加
          this.submitLoading = true;
          addMember(this.form).then((res) => {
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
      this.form = {
        phone: null, // 手机号
        realName: null, // 真实姓名
        // nickname: "", // 昵称
        pid: null, // 上级ID
        idCardNo: null, // 身份证号
        parentPhone: null, // 邀请码
        password: "qwer1234", // 登录密码
        payPassword: "123456", // 交易密码
        isTest: 1,
      };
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
