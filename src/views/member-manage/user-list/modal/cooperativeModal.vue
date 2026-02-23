<template>
  <div class="user-edit">
    <Drawer
      title="调整合作权益等级"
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
            label="合作权益等级"
            prop="cooperativeEquityLevel"
            required
            :show-message="false"
          >
            <Select
              v-model="submitForm.cooperativeEquityLevel"
              placeholder="请选择"
              @on-change="findCooperative"
            >
              <Option
                :key="item"
                :value="Number(index)"
                v-for="(item, index) in 10"
                :disabled="index <= form.cooperativeEquityLevel"
              >
                {{ index }}
              </Option>
            </Select>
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
import { adjustCooperativeEquityLevel } from "@/api/member-api";
import { findCooperativeConfig } from "@/api/app-api";
import { toDecimal } from "@/libs/util";
export default {
  name: "cooperativeModal",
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
        cooperativeEquityLevel: null,
        googleCode: null,
      },
      money: null, // 奖励金额
      formValidate: {},
    };
  },
  methods: {
    findCooperative(value) {
      if (value == this.data.cooperativeEquityLevel) {
        return;
      }
      findCooperativeConfig({
        id: this.form.id,
        level: value,
        cooperativeEquityLevel: value,
      }).then((res) => {
        if (res.code === 200) {
          // 奖励金额
          this.money = res.result;
          this.$Notice.success({
            title: "温馨提示",
            desc: `合作权益${
              this.submitForm.cooperativeEquityLevel
            }级，可获得奖励${toDecimal(this.money)}USDT`,
          });
        }
      });
    },
    submit() {
      if (this.submitForm.cooperativeEquityLevel === null) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "请选择类型",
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
        return;
      }
      if (
        this.submitForm.cooperativeEquityLevel ==
        this.data.cooperativeEquityLevel
      ) {
        this.visible = false;
        return;
      }

      const params = {
        id: this.form.id,
        cooperativeEquityLevel: this.submitForm.cooperativeEquityLevel,
        googleCode: this.submitForm.googleCode,
      };
      this.$Modal.confirm({
        title: `温馨提示`,
        content: `确认升级会员为${
          this.submitForm.cooperativeEquityLevel
        }级吗？会员将获得${toDecimal(this.money)}USDT`,
        loading: true,
        onOk: () => {
          this.submitLoading = false;
          adjustCooperativeEquityLevel(params)
            .then((res) => {
              this.$Modal.remove();
              if (res.success) {
                this.$Message.success("操作成功");
                this.$emit("on-submit", true);
                this.visible = false;
              }
            })
            .finally(() => {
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
      this.submitForm.cooperativeEquityLevel = this.data.cooperativeEquityLevel;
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
