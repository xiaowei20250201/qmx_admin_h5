<template>
  <div class="search">
    <Card>
      <Form
        ref="form"
        :model="submitForm"
        label-colon
        label-position="right"
        :label-width="120"
      >
        <FormItem label="手机号" prop="phone" required :show-message="false">
          <Input
            v-model="submitForm.phone"
            autocomplete="off"
            :maxlength="16"
            placeholder="请输入手机号"
          />
        </FormItem>
        <FormItem label="变动金额" prop="amount" required :show-message="false">
          <InputNumber
            :max="999999999"
            :min="0"
            v-model="submitForm.amount"
            placeholder="请输入变动金额"
            style="width: 100%"
          />
        </FormItem>
        <FormItem label="类型" prop="typeChild" required :show-message="false">
          <RadioGroup v-model="submitForm.typeChild">
            <Radio :label="110006">系统上分</Radio>
            <Radio :label="110001">系统下分</Radio>
<!--            <Radio :label="110007">系统赠送</Radio>-->
          </RadioGroup>
        </FormItem>
        <FormItem label="变更理由" prop="remark" required :show-message="false">
          <Input
            type="textarea"
            v-model="submitForm.remark"
            :rows="2"
            :maxlength="10"
            placeholder="请输入变更理由(10个字以内)"
            show-word-limit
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
        <FormItem>
          <Button
            type="primary"
            :loading="loading"
            @click="submit"
            v-has="'edit'"
            >确认</Button
          >
          <Button style="margin-left: 20px" @click="rest" v-has="'edit'"
            >重置</Button
          >
        </FormItem>
      </Form>
    </Card>
  </div>
</template>

<script>
import { balanceUpdate } from "@/api/fiance-api";
import mixins from "@views/mixins";
import permissionsMins from "@views/permissionsMins";
export default {
  name: "manual-operation-balance1",
  mixins: [mixins, permissionsMins],
  data() {
    return {
      loading: false,
      submitForm: {
        phone: "",
        amount: null,
        typeChild: null,
        remark: "",
        googleCode: null,
      },
    };
  },
  methods: {
    submit() {
      if (!this.submitForm.phone) {
        this.$Message.error("手机号不能为空");
        return;
      }
      if (!this.submitForm.amount) {
        this.$Message.error("变动金额不能为空");
        return;
      }
      if (!this.submitForm.typeChild) {
        this.$Message.error("请选择类型");
        return;
      }
      if (!this.submitForm.remark) {
        this.$Message.error("变更理由不能为空");
        return;
      }
      if (!this.submitForm.googleCode) {
        this.$Message.error("请输入6位Google验证码");
        return false;
      }

      if (!/^\d{6}$/.test(this.submitForm.googleCode)) {
        this.$Message.error("Google验证码必须是6位数字");
        return false;
      }

      const _this = this;
      _this.$Modal.confirm({
        title: `温馨提示`,
        content: `确认给当前会员调整余额吗？`,
        loading: true,
        onOk: () => {
          this.loading = true;
          balanceUpdate(this.submitForm)
            .then((res) => {
              _this.$Modal.remove();
              _this.loading = false;
              if (res.success) {
                _this.$Message.success("调整成功");
                _this.$refs.form.resetFields();
              }
            })
            .catch(() => {
              _this.loading = false;
            })
            .finally(() => {
              _this.loading = false;
            });
        },
      });
    },
    rest() {
      // 清空数据
      this.$refs.form.resetFields();
    },
  },
  mounted() {},
};
</script>
