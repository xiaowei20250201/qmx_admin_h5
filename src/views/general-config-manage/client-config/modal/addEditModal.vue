<template>
  <div class="user-edit">
    <Drawer
      :title="title"
      v-model="visible"
      width="600"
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
          :label-width="80"
        >
          <FormItem label="标识" prop="code" required :show-message="false">
            <Input
              :disabled="type === '1'"
              v-model="form.code"
              autocomplete="off"
              :maxlength="200"
              placeholder="请输入标识（自定义key）"
            />
          </FormItem>
          <FormItem
            label="描述"
            prop="description"
            required
            :show-message="false"
          >
            <Input
              type="textarea"
              v-model="form.description"
              autocomplete="off"
              :maxlength="200"
              placeholder="请输入描述"
              show-word-limit
            />
          </FormItem>
          <FormItem label="状态" prop="isEnabled">
            <i-switch
              size="large"
              v-model="form.isEnabled"
              :true-value="true"
              :false-value="false"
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
import { clientConfigAdd, clientConfigEdit } from "@/api/app-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";

export default {
  name: "client-config-modal",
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
        code: null,
        description: null,
        isEnabled: false,
      },
      formValidate: {},
    };
  },
  methods: {
    submit() {
      if (!this.form.code) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "自定义key不能为空",
        });
        return;
      }
      if (!this.form.description) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "描述不能为空",
        });
        return;
      }
      this.submitLoading = true;
      const params = {
        ...this.form,
      };
      if (this.type === "1") {
        // 编辑
        clientConfigEdit(params).then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.visible = false;
          }
        });
      } else if (this.type === "0") {
        // 新增
        clientConfigAdd(params).then((res) => {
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
          code: null,
          description: null,
          isEnabled: false,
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
