<template>
  <div class="user-edit">
    <Drawer
      :title="title"
      v-model="visible"
      width="500"
      draggable
      :mask-closable="false"
    >
      <div
        :style="{ maxHeight: maxHeight, minHeight: '500px' }"
        class="drawer-content"
      >
        <Form
          ref="form"
          :model="form"
          :rules="formValidate"
          label-colon
          label-position="right"
          :label-width="130"
        >
          <FormItem
            label="累计收益子类型"
            prop="childrenType"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999"
              :min="0"
              v-model="form.childrenType"
              style="width: 100%"
              placeholder="请输入累计收益子类型"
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
  incomeTransactionTypeAdd,
  levelBoxAwardAdd,
  levelBoxAwardEdit,
} from "@/api/app-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import { dictBoxStatus } from "@/libs/dict";

export default {
  name: "type-dict-config",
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
        childrenType: null,
      },
      formValidate: {},
    };
  },
  methods: {
    submit() {
      if (!this.form.childrenType) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "累计收益子类型不能为空",
        });
        return;
      }

      this.submitLoading = true;

      if (this.type === "1") {
        // 编辑
        incomeTransactionTypeAdd(this.form).then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.visible = false;
          }
        });
      } else if (this.type === "0") {
        // 新增
        incomeTransactionTypeAdd(this.form).then((res) => {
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
      } else {
        this.form = {
          childrenType: null,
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
