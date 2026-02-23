<template>
  <div class="user-edit">
    <Drawer
      :title="title"
      v-model="visible"
      width="800"
      draggable
      :mask-closable="false"
    >
      <div :style="{ maxHeight: maxHeight }" class="drawer-content">
        <Form
          ref="form"
          :model="form"
          label-colon
          label-position="right"
          :label-width="140"
        >
          <FormItem
            label="奖品名称"
            prop="title"
            required
            :show-message="false"
          >
            <Input
              disabled
              v-model="form.title"
              autocomplete="off"
              :maxlength="10"
              placeholder="请输入奖品名称"
            />
          </FormItem>
          <FormItem label="类型" prop="type" required :show-message="false">
            <Select v-model="form.type" placeholder="请选择" clearable disabled>
              <Option
                :value="Number(item.code)"
                v-for="item in dictVipAwardStatus"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <Divider />
          <FormItem
            label="黄金宝箱奖励库存"
            prop="hjMaxCount"
            required
            :show-message="false"
          >
            <InputNumber
              :min="0"
              :max="999999999"
              v-model="submitForm.hjMaxCount"
              style="width: 100%"
              placeholder="请输入黄金宝箱奖励库存"
            />
            <span class="form-item-hint" style="color: #fb7a7a; font-size: 12px"
              >温馨提示：黄金宝箱奖励库存: {{ form.hjMaxCount }}</span
            >
          </FormItem>
          <FormItem
            label="紫晶宝箱奖励库存"
            prop="zjMaxCount"
            required
            :show-message="false"
          >
            <InputNumber
              :min="0"
              :max="999999999"
              v-model="submitForm.zjMaxCount"
              style="width: 100%"
              placeholder="请输入紫晶宝箱奖励库存"
            />
            <span class="form-item-hint" style="color: #fb7a7a; font-size: 12px"
              >温馨提示：紫晶宝箱奖励库存: {{ form.zjMaxCount }}</span
            >
          </FormItem>
          <FormItem
            label="水晶宝箱奖励库存"
            prop="sjMaxCount"
            required
            :show-message="false"
          >
            <InputNumber
              :min="0"
              :max="999999999"
              v-model="submitForm.sjMaxCount"
              style="width: 100%"
              placeholder="请输入水晶宝箱奖励库存"
            />
            <span class="form-item-hint" style="color: #fb7a7a; font-size: 12px"
              >温馨提示：水晶宝箱奖励库存: {{ form.sjMaxCount }}</span
            >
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
import {
  lotteryAddNum,
  lotteryConfigAdd,
  lotteryConfigEdit,
} from "@/api/app-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import { dictVipAwardStatus } from "@/libs/dict";

export default {
  name: "editLotteryNumModal",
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
    dictVipAwardStatus() {
      return dictVipAwardStatus;
    },
  },
  data() {
    return {
      title: "",
      visible: this.value,
      submitLoading: false,
      maxHeight: 510,
      form: {
        title: null,
        type: null,
        imgUrl: "",
        hjMaxCount: null,
        zjMaxCount: null,
        sjMaxCount: null,
      },
      submitForm: {
        hjMaxCount: 0,
        zjMaxCount: 0,
        sjMaxCount: 0,
      },
    };
  },
  methods: {
    submit() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          if (!this.submitForm.hjMaxCount && this.submitForm.hjMaxCount !== 0) {
            this.$Notice.error({
              title: "温馨提示",
              desc: "黄金宝箱奖励库存不能为空",
            });
            return;
          }
          if (!this.submitForm.zjMaxCount && this.submitForm.zjMaxCount !== 0) {
            this.$Notice.error({
              title: "温馨提示",
              desc: "紫晶宝箱奖励库存不能为空",
            });
            return;
          }
          if (!this.submitForm.sjMaxCount && this.submitForm.sjMaxCount !== 0) {
            this.$Notice.error({
              title: "温馨提示",
              desc: "水晶宝箱奖励库存不能为空",
            });
            return;
          }
          this.submitLoading = true;
          const param = {
            ...this.submitForm,
            id: this.form.id,
            type: this.type === "1" ? 1 : 0, // 1 增加   0 减少
          };
          this.$Modal.confirm({
            title: `温馨提示`,
            content: `确认${
              this.type === "1" ? "增加" : "减少"
            }宝箱奖品数量吗？`,
            loading: true,
            onOk: () => {
              lotteryAddNum(param)
                .then((res) => {
                  this.submitLoading = false;
                  this.$Modal.remove();
                  if (res.success) {
                    this.$Message.success("操作成功");
                    this.$emit("on-submit", true);
                    this.visible = false;
                  }
                })
                .finally(() => {
                  this.submitLoading = false;
                  this.$Modal.remove();
                });
            },
            onCancel: () => {
              this.submitLoading = false;
            },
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
      this.title = this.type === "1" ? "增加奖品数量" : "减少奖品数量";
      // 清空数据
      this.$refs.form.resetFields();
      this.form = this.data;
      this.form.type = this.data.type;
      this.submitForm.hjMaxCount = 0;
      this.submitForm.zjMaxCount = 0;
      this.submitForm.sjMaxCount = 0;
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
