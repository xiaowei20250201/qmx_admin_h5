<template>
  <div class="user-edit">
    <Drawer
      :title="title"
      v-model="visible"
      width="900"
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
          :label-width="160"
        >
          <FormItem label="通道LOGO" prop="icon" :key="form.icon">
            <upload-pic-thumb
              v-model="form.icon"
              :multiple="false"
              height="60px"
              width="100px"
              :limit="1"
            />
          </FormItem>
          <FormItem
            label="通道名称"
            prop="description"
            required
            :show-message="false"
          >
            <Input
              v-model="form.description"
              autocomplete="off"
              :maxlength="100"
              placeholder="请输入通道名称"
            />
          </FormItem>
          <FormItem
            label="支付通道"
            prop="channelType"
            required
            :show-message="false"
          >
            <Select v-model="form.channelType" placeholder="请选择">
              <Option :value="Number(item.code)" v-for="item in dictAisleType">
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <FormItem
            label="支付方式"
            prop="payType"
            required
            :show-message="false"
          >
            <Select v-model="form.payType" placeholder="请选择">
              <Option :value="Number(item.code)" v-for="item in dictPayType">
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <FormItem
            label="商户编号"
            prop="merchantId"
            required
            :show-message="false"
          >
            <Input
              v-model="form.merchantId"
              autocomplete="off"
              :maxlength="100"
              placeholder="请输入商户编号"
            />
          </FormItem>
          <FormItem
            label="支付api地址"
            prop="payApi"
            required
            :show-message="false"
          >
            <Input
              v-model="form.payApi"
              autocomplete="off"
              :maxlength="100"
              placeholder="请输入支付api地址"
            />
          </FormItem>
          <FormItem
            label="回调地址"
            prop="callBack"
            required
            :show-message="false"
          >
            <Input
              v-model="form.callBack"
              autocomplete="off"
              :maxlength="100"
              placeholder="请输入回调地址"
            />
          </FormItem>
          <FormItem
            label="通道编码"
            prop="bankCode"
            required
            :show-message="false"
          >
            <Input
              v-model="form.bankCode"
              autocomplete="off"
              :maxlength="100"
              placeholder="请输入通道编码"
            />
          </FormItem>
          <FormItem
            label="API_KEY"
            prop="apiKey"
            required
            :show-message="false"
          >
            <Input
              v-model="form.apiKey"
              autocomplete="off"
              :maxlength="100"
              placeholder="请输入API_KEY"
            />
          </FormItem>
          <FormItem label="	API_SECRET_KEY" prop="apiSecretKey">
            <Input
              v-model="form.apiSecretKey"
              autocomplete="off"
              :maxlength="100"
              placeholder="请输入API_SECRET_KEY"
            />
          </FormItem>
          <FormItem
            label="最小充值金额"
            prop="minRecharge"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999999999"
              :min="0"
              v-model="form.minRecharge"
              style="width: 100%"
              placeholder="请输入最小充值金额"
            />
          </FormItem>
          <FormItem
            label="最大充值金额"
            prop="maxRecharge"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999999999"
              :min="0"
              v-model="form.maxRecharge"
              style="width: 100%"
              placeholder="请输最大充值金额"
            />
          </FormItem>
          <FormItem label="快捷支付" prop="quickValue">
            <Input
              v-model="form.quickValue"
              autocomplete="off"
              :maxlength="100"
              placeholder="请输入示例：20,50,100,500"
            />
          </FormItem>
          <FormItem label="排序" prop="sort">
            <InputNumber
              :max="999999999999999"
              :min="0"
              v-model="form.sort"
              style="width: 100%"
              placeholder="请输入排序值"
            />
          </FormItem>
          <FormItem label="状态" prop="status" required :show-message="false">
            <i-switch
              size="large"
              v-model="form.status"
              :true-value="1"
              :false-value="2"
            >
              <span slot="open">开启</span>
              <span slot="close">关闭</span>
            </i-switch>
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
import { dictAisleType, dictPayType } from "@/libs/dict";
import { payChannelAdd, payChannelEdit } from "@/api/fiance-api";

export default {
  name: "pay-online-manage-modal",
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
  computed: {
    dictPayType() {
      return dictPayType;
    },
    dictAisleType() {
      return dictAisleType;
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
        apiKey: null,
        apiSecretKey: null,
        bankCode: null,
        callBack: null,
        channelType: null,
        description: null,
        icon: "",
        merchantId: null,
        payApi: null,
        payType: null,
        sort: null,
        status: 2,
        quickValue: null,
        minRecharge: null,
        maxRecharge: null,
      },
      formValidate: {},
    };
  },
  methods: {
    submit() {
      const errors = [];
      const fields = [
        { name: "description", label: "通道名称" },
        { name: "apiKey", label: "API_KEY" },
        { name: "bankCode", label: "通道编码" },
        { name: "callBack", label: "回调接口接口地址" },
        { name: "channelType", label: "支付通道类型" },
        { name: "icon", label: "图标" },
        { name: "merchantId", label: "商户编号" },
        { name: "payApi", label: "支付api地址" },
        { name: "payType", label: "支付方式" },
        { name: "status", label: "状态 " },
        { name: "minRecharge", label: "最小充值金额 ", type: "number" },
        { name: "maxRecharge", label: "最大充值金额 ", type: "number" },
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
      if (this.form.quickValue && !/^[0-9,]+$/.test(this.form.quickValue)) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "快捷金额输入格式不正确，只能输入英文逗号和数字",
        });
        return;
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
        payChannelEdit(this.form).then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.visible = false;
          }
        });
      } else if (this.type === "0") {
        // 新增
        payChannelAdd(this.form).then((res) => {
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
        this.form = {
          id: null,
          apiKey: null,
          apiSecretKey: null,
          bankCode: null,
          callBack: null,
          channelType: null,
          description: null,
          icon: "",
          merchantId: null,
          payApi: null,
          payType: null,
          sort: null,
          status: 2,
          quickValue: null,
          minRecharge: null,
          maxRecharge: null,
        };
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
