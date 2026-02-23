<template>
  <div class="user-edit">
    <Drawer
      :title="title"
      v-model="visible"
      width="700"
      draggable
      :mask-closable="false"
    >
      <div
        :style="{ maxHeight: maxHeight, marginRight: '20px' }"
        class="drawer-content"
      >
        <Form
          ref="form"
          :model="form"
          :rules="formValidate"
          label-colon
          label-position="right"
          :label-width="115"
        >
          <FormItem
            label="银行名称"
            prop="bankName"
            required
            :show-message="false"
          >
            <Input
              v-model="form.bankName"
              autocomplete="off"
              :maxlength="15"
              placeholder="请输入银行名称"
            />
          </FormItem>
          <FormItem label="类型" prop="type" required :show-message="false">
            <Select v-model="form.type" placeholder="请选择">
              <Option
                :key="item.code"
                :value="Number(item.code)"
                v-for="item in dictBankType()"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <FormItem label="单笔限额" required :show-message="false">
            <Row :gutter="10">
              <Col span="6">
                <InputNumber
                  :max="999999999999999"
                  :min="0"
                  v-model="form.minLimit"
                  style="width: 100%"
                  placeholder="单笔限额最小值"
                />
              </Col>
              <Col> - </Col>
              <Col span="6">
                <InputNumber
                  :max="999999999999999"
                  :min="0"
                  v-model="form.maxLimit"
                  style="width: 100%"
                  placeholder="单笔限额最大值"
                />
              </Col>
            </Row>
          </FormItem>
          <FormItem
            label="单日限额"
            prop="dailyLimit"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999999999"
              :min="0"
              v-model="form.dailyLimit"
              style="width: 100%"
              placeholder="请输单日限额"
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
import dict from "@views/my-components/xboot/dict.vue";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import { dictBankType } from "@/libs/dict";
import {
  quickPaymentUnionPayConfigAdd,
  quickPaymentUnionPayConfigEdit,
} from "@/api/fiance-api";

export default {
  name: "quick-payment-unionPay-config-modal",
  components: { uploadPicThumb, dict },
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
      form: {
        id: null,
        bankName: null,
        type: null,
        minLimit: null,
        maxLimit: null,
        dailyLimit: null,
      },
      formValidate: {},
    };
  },
  methods: {
    dictBankType() {
      return dictBankType;
    },
    submit() {
      const errors = [];
      const fields = [
        { name: "bankName", label: "银行名称" },
        { name: "type", label: "类型", type: "number" },
        { name: "minLimit", label: "单笔限额最小值 ", type: "number" },
        { name: "maxLimit", label: "单笔限额最大值 ", type: "number" },
        { name: "dailyLimit", label: "单日限额" },
      ];
      // 检查每个字段
      for (const field of fields) {
        const value = this.form[field.name];
        if (field.type === "number" && (value === null || isNaN(value))) {
          errors.push(`${field.label}不能为空或格式不正确`);
        } else if (value === "" || value === undefined || value == null) {
          errors.push(`${field.label}不能为空`);
        }
      }
      if (errors.length > 0) {
        this.$Notice.error({
          title: "温馨提示",
          desc: errors.join("<br>"),
        });
        return;
      }
      this.submitLoading = true;
      if (this.type === "1") {
        // 编辑
        quickPaymentUnionPayConfigEdit(this.form).then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.visible = false;
          }
        });
      } else if (this.type === "0") {
        // 新增
        const param = { ...this.form };
        delete param.id;
        quickPaymentUnionPayConfigAdd(param).then((res) => {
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
      // 清空数据
      this.$refs.form.resetFields();
      if (this.type === "1") {
        this.form = this.data;
        this.form.minRecharge = this.data.minRecharge
          ? this.data.minRecharge
          : null;
        this.form.maxRecharge = this.data.maxRecharge
          ? this.data.maxRecharge
          : null;
      } else {
        this.$refs.form.resetFields();
        this.form.type = null;
        this.form.minLimit = null;
        this.form.maxLimit = null;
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
