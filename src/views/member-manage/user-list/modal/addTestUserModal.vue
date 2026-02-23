<template>
  <div class="user-edit">
    <Drawer title="批量注册拖账号" v-model="visible" width="720">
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
            label="支付密码（初始化密码：qwer1234 ）可自行删除修改"
            prop="payPassword"
          >
            <SetPassword
              v-model="form.payPassword"
              placeholder="请输入支付密码"
            />
          </FormItem>

          <FormItem
            label="需生成托号数量"
            prop="num"
            required
            :show-message="false"
          >
            <InputNumber
              :max="100"
              :min="0"
              v-model="form.num"
              style="width: 100%"
              placeholder="需生成托号数量"
            />
          </FormItem>
          <div style="color: red">
            <p>温馨提示，生成规则举例：</p>
            <p>输入【手机号为：13600000000】, 【需生成托号数量：100】</p>
            <p>
              生成为：【13600000001,13600000002，13600000003，****，13600000100】
            </p>
          </div>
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
import { addMember, batchInsert } from "@/api/member-api";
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
        parentPhone: null, // 邀请码
        num: null, // 生成数量
        password: "qwer1234", // 登录密码
        payPassword: "123456", // 交易密码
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
        parentPhone: [
          { required: true, message: "请输入上级手机号", trigger: "change" },
          { validator: validateMobile, trigger: "change" },
        ],
      },
    };
  },
  methods: {
    submit() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          // 添加
          this.submitLoading = true;
          batchInsert(this.form).then((res) => {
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
        parentPhone: null, // 上级手机号
        password: "qwer1234", // 登录密码
        payPassword: "123456", // 交易密码
        num: null,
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
