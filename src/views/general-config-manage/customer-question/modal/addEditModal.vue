<template>
  <div class="user-edit">
    <Drawer
      :title="title"
      v-model="visible"
      width="800"
      draggable
      :mask-closable="false"
    >
      <div
        :style="{
          maxHeight: maxHeight,
          minHeight: '600px',
          marginRight: '10px',
        }"
        class="drawer-content"
      >
        <Form
          ref="form"
          :model="form"
          :rules="formValidate"
          label-colon
          label-position="right"
          :label-width="120"
        >
          <FormItem
            label="问题标题"
            prop="title"
            required
            :show-message="false"
          >
            <Input
              v-model="form.title"
              autocomplete="off"
              :maxlength="200"
              placeholder="请输入问题标题"
            />
          </FormItem>
          <FormItem
            label="问题答案"
            prop="answer"
            required
            :show-message="false"
          >
            <Input
              type="textarea"
              :rows="5"
              v-model="form.answer"
              autocomplete="off"
              :maxlength="500"
              placeholder="请输入问题答案，最大500个字"
              show-word-limit
            />
          </FormItem>
          <FormItem label="排序" prop="sort" required :show-message="false">
            <InputNumber
              :max="999999999999999"
              :min="0"
              v-model="form.sort"
              style="width: 100%"
              placeholder="请输入排序值"
            />
          </FormItem>
          <FormItem label="状态" prop="isOpen">
            <i-switch
              size="large"
              v-model="form.isOpen"
              :true-value="1"
              :false-value="0"
            >
              <span slot="open">开启 </span>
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
import {
  customerQuestionAdd,
  customerQuestionEdit,
  saveTaskConfig,
  updateBoxConfig,
} from "@/api/app-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import {
  dictDefaultType,
  dictEveyDayTasksBigStatus,
  dictEveyDayTasksStatus,
  dictRewardType,
  dictTasksJumpStatus,
  dictTasksReviwStatus,
  dictTasksStatus,
} from "@/libs/dict";

export default {
  name: "customer-question-modal",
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
        id: null,
        title: null,
        answer: null,
        sort: null,
        isOpen: 0,
      },
      formValidate: {},
    };
  },
  methods: {
    submit() {
      if (!this.form.title) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "问题标题不能为空",
        });
        return;
      }
      if (!this.form.answer) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "答案不能为空",
        });
        return;
      }
      this.submitLoading = true;
      const params = {
        ...this.form,
      };
      if (this.type === "1") {
        // 编辑
        customerQuestionEdit(params).then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.visible = false;
          }
        });
      } else if (this.type === "0") {
        // 新增
        customerQuestionAdd(params).then((res) => {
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
          id: null,
          title: null,
          answer: null,
          sort: null,
          isOpen: 0,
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
