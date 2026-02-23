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
        :style="{ maxHeight: maxHeight, minHeight: '700px' }"
        class="drawer-content"
      >
        <Form
          ref="form"
          :model="form"
          label-colon
          label-position="right"
          :label-width="120"
        >
          <FormItem label="助理手机号" prop="phone" required :show-message="false">
            <Input
              v-model="form.phone"
              autocomplete="off"
              :maxlength="15"
              placeholder="请输入助理手机号"
              type="number"
            />
          </FormItem>
          <FormItem label="业务员手机号" prop="superiorPhone" required :show-message="false">
            <Input
                v-model="form.superiorPhone"
                autocomplete="off"
                :maxlength="15"
                placeholder="请输入业务员手机号"
                type="number"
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
import {bannerConfigSave, salesmanConfigAdd, salesmanConfigUpdate, updateConfigupdate} from "@/api/app-api";
import { getLabel } from "@/libs/dict";

export default {
  name: "assistant-number-manage-modal",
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
      maxHeight: 310,
      form: {
        phone: null,
        superiorPhone: null,
      },
    };
  },
  methods: {
    getLabel,
    submit() {
      if (!this.form.phone) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "助理手机号不能为空",
        });
        return;
      }
      if (!this.form.superiorPhone) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "业务员手机号不能为空",
        });
        return;
      }
      this.$refs.form.validate((valid) => {
        if (valid) {
          this.submitLoading = true;
          const params = {
            ...this.form,
          }
          if (this.type === "1") {
            // 编辑
            salesmanConfigUpdate(params).then((res) => {
              this.submitLoading = false;
              if (res.success) {
                this.$Message.success("操作成功");
                this.$emit("on-submit", true);
                this.visible = false;
              }
            });
          } else if (this.type === "0") {
            // 新增
            delete params.id;
            salesmanConfigAdd(params).then((res) => {
              this.submitLoading = false;
              if (res.success) {
                this.$Message.success("操作成功");
                this.$emit("on-submit", true);
                this.visible = false;
              }
            });
          }
        }
      });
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
      } else {
        this.$refs.form.resetFields();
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
.custom-select .ivu-select-dropdown {
  max-height: 200px !important; /* 设置最大高度 */
  overflow-y: auto; /* 允许垂直滚动 */
}
</style>
