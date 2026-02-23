<template>
  <div class="user-edit">
    <Drawer title="解除限制" v-model="visible" width="720">
      <div :style="{ maxHeight: maxHeight }" class="drawer-content">
        <Form
          ref="form"
          :model="form"
          :rules="formValidate"
          label-position="top"
        >
          <FormItem label="被限制类型" prop="redisKey">
            <Select
                transfer
                v-model="form.redisKey"
                placeholder="请选择"
            >
              <Option
                  :key="item.code"
                  :value="item.code"
                  v-for="item in liftRestrictionType"
              >{{ item.label }}</Option
              >
            </Select>
          </FormItem>
          <FormItem label="手机号" prop="phone">
            <Input
                v-model="form.phone"
                autocomplete="off"
                :maxlength="16"
                placeholder="请输入手机号"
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
import {
  validateUsername,
  validateMobile,
  validatePassword,
} from "@/libs/validate";
import SetPassword from "@/views/my-components/xboot/set-password";
import {addMember, liftRestriction} from "@/api/member-api";
import {liftRestrictionType} from "@/libs/dict";
export default {
  name: "user-list-addModal",
  components: { SetPassword },
  props: {
    value: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    liftRestrictionType(){
      return liftRestrictionType;
    }
  },
  data() {
    return {
      visible: this.value,
      submitLoading: false,
      maxHeight: 510,
      form: {
        phone: null, // 手机号
        redisKey: null, // 真实姓名
        googleCode: null,
      },
      formValidate: {
        phone: [
          { required: true, message: "请输入手机号", trigger: "change" },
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
          liftRestriction(this.form).then((res) => {
            this.submitLoading = false;
            if (res.success) {
              this.$Message.success("解除成功");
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
        googleCode: null,
        redisKey: null,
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
