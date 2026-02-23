<template>
  <div class="user-edit">
    <Drawer
      :title="title"
      v-model="visible"
      width="1000"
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
          :label-width="90"
        >
          <FormItem label="唯一标识" prop="mark" required :show-message="false">
<!--            :disabled="type === '1'"-->
            <Input
              v-model="form.mark"
              autocomplete="off"
              :maxlength="200"
              placeholder="请输入唯一标识"
            />
          </FormItem>
          <FormItem
            label="标识描述"
            prop="title"
            required
            :show-message="false"
          >
            <Input
              v-model="form.title"
              autocomplete="off"
              :maxlength="200"
              placeholder="请输入标题"
            />
          </FormItem>
          <FormItem
            label="文案说明"
            prop="content"
            required
            :show-message="false"
          >
            <wang-editor
              ref="wangEditorRef"
              v-model="form.content"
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
import { taskConfigAdd, taskConfigEdit } from "@/api/app-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";

export default {
  name: "description-config-modal",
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
        content: null,
        mark: null,
      },
      formValidate: {},
    };
  },
  methods: {
    submit() {
      if (!this.form.mark) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "标识不能为空",
        });
        return;
      }
      if (!this.form.title) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "标识描述不能为空",
        });
        return;
      }
      if (!this.form.content) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "文案说明不能为空",
        });
        return;
      }
      this.submitLoading = true;
      const params = {
        ...this.form,
      };
      if (this.type === "1") {
        // 编辑
        taskConfigEdit(params).then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.visible = false;
          }
        });
      } else {
        // 新增
        taskConfigAdd(params).then((res) => {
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
          content: null,
          mark: null,
        };
      }
      // 手动同步编辑器内容
      this.$nextTick(() => {
        this.$refs.wangEditorRef.editor.txt.html(this.form.content || '');
      });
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
