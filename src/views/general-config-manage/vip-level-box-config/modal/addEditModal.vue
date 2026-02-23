<template>
  <div class="user-edit">
    <Drawer
      :title="title"
      v-model="visible"
      width="500"
      draggable
      :mask-closable="false"
    >
      <div :style="{ maxHeight: maxHeight }" class="drawer-content">
        <Form
          ref="form"
          :model="form"
          :rules="formValidate"
          label-colon
          label-position="right"
          :label-width="120"
        >
          <FormItem label="VIP等级" prop="level" required :show-message="false">
            <InputNumber
              :min="0"
              :max="999999999"
              v-model="form.level"
              placeholder="请输入VIP等级"
              disabled
              style="width: 100%"
            />
          </FormItem>
          <FormItem
            label="黄金宝箱次数"
            prop="goldBoxNumber"
            required
            :show-message="false"
          >
            <InputNumber
              :min="0"
              :max="999999999"
              v-model="form.goldBoxNumber"
              placeholder="请输入黄金宝箱抽奖次数"
              style="width: 100%"
            />
          </FormItem>
          <FormItem
            label="紫晶宝箱次数"
            prop="amethystBoxNumber"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999"
              :min="0"
              v-model="form.amethystBoxNumber"
              placeholder="请输入紫晶宝箱次数"
              style="width: 100%"
            />
          </FormItem>
          <FormItem
            label="水晶宝箱次数"
            prop="crystalBoxNumber"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999"
              :min="0"
              v-model="form.crystalBoxNumber"
              placeholder="请输入水晶宝箱次数"
              style="width: 100%"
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
import WangEditor from "@views/my-components/xboot/wang-editor.vue";
import dict from "@views/my-components/xboot/dict.vue";
import { levelBoxConfigEdit } from "@/api/app-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";

export default {
  name: "vip-level-box-config-modal",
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
  data() {
    return {
      title: "",
      visible: this.value,
      submitLoading: false,
      maxHeight: 510,
      form: {},
      formValidate: {},
    };
  },
  methods: {
    submit() {
      this.submitLoading = true;
      if (this.type === "1") {
        levelBoxConfigEdit(this.form).then((res) => {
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
        console.log("this.form", JSON.stringify(this.form));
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
