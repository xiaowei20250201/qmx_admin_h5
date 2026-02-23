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
          :rules="formValidate"
          label-colon
          label-position="right"
          :label-width="140"
        >
          <FormItem label="等级" prop="level" required :show-message="false">
            <InputNumber
              :max="999999999"
              :min="0"
              v-model="form.level"
              style="width: 100%"
              placeholder="等级"
            />
          </FormItem>
          <FormItem
            label="等级名称"
            prop="levelName"
            required
            :show-message="false"
          >
            <Input
              v-model="form.levelName"
              autocomplete="off"
              :maxlength="50"
              placeholder="等级名称"
            />
          </FormItem>
          <FormItem
            label="奖励金额"
            prop="bonus"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999"
              :min="0"
              v-model="form.bonus"
              style="width: 100%"
              placeholder="请输入奖励金额"
            />
          </FormItem>
          <FormItem
            label="合作权益(1=1%)"
            prop="cooperationRights"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999"
              :min="0"
              v-model="form.cooperationRights"
              style="width: 100%"
              placeholder="合作权益(1=1%)"
            />
          </FormItem>
          <FormItem
            label="直推人数"
            prop="directNum"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999"
              :min="0"
              v-model="form.directNum"
              style="width: 100%"
              placeholder="直推人数"
            />
          </FormItem>
          <FormItem
            label="研发金额(万)"
            prop="rdAmount"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999"
              :min="0"
              v-model="form.rdAmount"
              style="width: 100%"
              placeholder="研发金额单位（万）"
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
import {
  cooperativeEquityLevelConfigAdd,
  cooperativeEquityLevelConfigEdit,
} from "@/api/app-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";

export default {
  name: "cooperation-rewards-config-modal",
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
      form: {
        bonus: null,
        cooperationRights: null,
        directNum: null,
        id: null,
        level: null,
        levelName: null,
        rdAmount: null,
        updatedTime: null,
      },
      formValidate: {},
    };
  },
  methods: {
    submit() {
      this.$refs.form.validate((valid) => {
        console.log(this.form);
        if (valid) {
          if (!this.form.level) {
            this.$Notice.error({
              title: "温馨提示",
              desc: "等级不能为空",
            });
            return;
          }
          if (!this.form.levelName) {
            this.$Notice.error({
              title: "温馨提示",
              desc: "等级名称不能为空",
            });
            return;
          }
          if (!this.form.bonus) {
            this.$Notice.error({
              title: "温馨提示",
              desc: "奖励金额不能为空",
            });
            return;
          }
          if (!this.form.cooperationRights) {
            this.$Notice.error({
              title: "温馨提示",
              desc: "合作权益不能为空",
            });
            return;
          }
          if (!this.form.directNum) {
            this.$Notice.error({
              title: "温馨提示",
              desc: "直推人数不能为空",
            });
            return;
          }
          if (!this.form.rdAmount) {
            this.$Notice.error({
              title: "温馨提示",
              desc: "研发金额不能为空",
            });
            return;
          }
          this.submitLoading = true;
          if (this.type === "1") {
            // 编辑
            cooperativeEquityLevelConfigEdit(this.form).then((res) => {
              this.submitLoading = false;
              if (res.success) {
                this.$Message.success("操作成功");
                this.$emit("on-submit", true);
                this.visible = false;
              }
            });
          } else {
            // 新增
            cooperativeEquityLevelConfigAdd(this.form).then((res) => {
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
        this.form = {
          id: null,
          level: null,
          levelName: null,
          bonus: null,
          cooperationRights: null,
          directNum: null,
          rdAmount: null,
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
