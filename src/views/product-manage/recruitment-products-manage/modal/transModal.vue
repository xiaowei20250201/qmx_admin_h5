<template>
  <div class="user-edit">
    <Drawer
      title="活动"
      v-model="visible"
      width="600"
      draggable
      :mask-closable="false"
    >
      <div
        :style="{
          maxHeight: maxHeight,
          minHeight: '500px',
          marginRight: '20px',
          minHeight: '700px',
        }"
        class="drawer-content"
      >
        <Form
          ref="form"
          :model="form"
          :rules="formValidate"
          label-colon
          label-position="right"
          :label-width="100"
        >
          <FormItem label="产品名称" prop="name" required :show-message="false">
            <Input
              disabled
              v-model="form.name"
              autocomplete="off"
              :maxlength="16"
              placeholder="请输入产品名称"
            />
          </FormItem>
          <FormItem label="产品类型" prop="type" required :show-message="false">
            <Select disabled v-model="form.type" clearable placeholder="请选择">
              <Option
                :value="Number(item.code)"
                v-for="item in dictScaleEcologyProStatus"
                :key="item.code"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <FormItem
            label="分红规则"
            prop="rules"
            required
            :show-message="false"
          >
            <Select
              disabled
              v-model="form.rules"
              clearable
              placeholder="请选择"
            >
              <Option
                :value="Number(item.code)"
                v-for="item in dictDividendRulesStatus"
                :key="item.code"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <FormItem
            label="权益权重"
            prop="equityWeight"
            required
            :show-message="false"
          >
            <Select
              disabled
              v-model="form.equityWeight"
              clearable
              placeholder="请选择"
            >
              <Option
                :value="Number(item.code)"
                v-for="item in dictUserStatus"
                :key="item.code"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <FormItem
            label="红包金额"
            prop="redAmount"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999999999"
              :min="1"
              :precision="0"
              v-model="form.redAmount"
              style="width: 100%"
              placeholder="请输入红包金额"
            />
          </FormItem>
          <FormItem
            label="结束时间"
            prop="endTime"
            required
            :show-message="false"
          >
            <DatePicker
              :editable="false"
              type="datetime"
              v-model="form.endTime"
              placeholder="结束时间"
              style="width: 100%"
            />
          </FormItem>
          <FormItem
            label="是否开启"
            prop="isEnabled"
            required
            :show-message="false"
          >
            <i-switch
              size="large"
              v-model="form.isEnabled"
              :true-value="true"
              :false-value="false"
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
import WangEditor from "@views/my-components/xboot/wang-editor.vue";
import dict from "@views/my-components/xboot/dict.vue";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import {
  dictDividendRulesStatus,
  dictScaleEcologyProStatus,
  dictUserStatus,
  getLabelObj,
} from "@/libs/dict";
import { recruitmentEdit, transferRecruitment } from "@/api/products-api";
import { formatDate } from "@/libs/util";

export default {
  name: "recruitment-products-manage-trans-modal",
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
  computed: {
    dictDividendRulesStatus() {
      return dictDividendRulesStatus;
    },
    dictUserStatus() {
      return dictUserStatus;
    },
    dictScaleEcologyProStatus() {
      return dictScaleEcologyProStatus;
    },
  },
  data() {
    return {
      title: "",
      visible: this.value,
      submitLoading: false,
      maxHeight: 510,
      form: {
        equityWeight: null, // 权益权重枚举（1所有用户，2等级用户） (integer)
        id: null, // id (integer)
        name: null, // 生态名称 (string)
        picture: "", // 图片 (string)
        rules: null, // 分红规则见 (integer)
        type: null, // 生态类型枚举（1基础层 2技术层 3应用层 4服务层） (integer)
        redAmount: null,
        endTime: null,
        isEnabled: true, //是否开启
      },
      formValidate: {},
    };
  },
  methods: {
    getLabelObj,
    submit() {
      if (!this.form.redAmount) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "奖励红包不能为空",
        });
        return;
      }
      if (!this.form.endTime) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "结束时间不能为空",
        });
        return;
      }
      this.submitLoading = true;
      const params = {
        recruitId: this.form.recruitId,
        redAmount: this.form.redAmount,
        endTime: formatDate(this.form.endTime),
        isEnabled: this.form.isEnabled,
      };
      recruitmentEdit(params).then((res) => {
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
      this.maxHeight =
        Number(document.documentElement.clientHeight - 121) + "px";
      // 清空数据
      this.$refs.form.resetFields();
      this.form = this.data;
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
