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
          :rules="formValidate"
          label-colon
          label-position="right"
          :label-width="120"
        >
          <FormItem label="名称" prop="name">
            <Input
              v-model="form.name"
              autocomplete="off"
              :maxlength="15"
              placeholder="请输入名称"
            />
          </FormItem>
          <FormItem label="标题" prop="title">
            <Input
              v-model="form.title"
              autocomplete="off"
              :maxlength="30"
              placeholder="请输入标题"
            />
          </FormItem>
          <FormItem label="图标" prop="icon">
            <upload-pic-thumb
              v-model="form.icon"
              :multiple="false"
              height="80px"
              width="180px"
              :limit="1"
            />
          </FormItem>
          <FormItem label="背景图片" prop="backImg">
            <upload-pic-thumb
              v-model="form.backImg"
              :multiple="false"
              height="80px"
              width="180px"
              :limit="1"
            />
          </FormItem>
          <FormItem label="内容" prop="content" required :show-message="false">
            <wang-editor ref="wangEditorRef" v-model="form.content" />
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
          <FormItem label="状态" prop="status">
            <i-switch
              size="large"
              v-model="form.status"
              :true-value="1"
              :false-value="0"
            >
              <span slot="open">启用</span>
              <span slot="close">禁用</span>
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
import { addStarCard, editStarCard } from "@/api/general-config-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";

export default {
  name: "star-card-config-modal",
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
      maxHeight: 310,
      form: {
        name: "",
        title: "",
        icon: "",
        backImg: "",
        content: "",
        sort: null,
        status: 1,
      },
      formValidate: {
        name: [{ required: true, message: "名称不能为空", trigger: "change" }],
        title: [{ required: true, message: "标题不能为空", trigger: "change" }],
        icon: [
          { required: true, message: "logo不能为空", trigger: "change" },
        ],
        backImg: [
          { required: true, message: "背景图片不能为空", trigger: "change" },
        ],
        content: [
          { required: true, message: "内容不能为空", trigger: "change" },
        ],
      },
    };
  },
  methods: {
    submit() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          this.submitLoading = true;
          if (this.type === "1") {
            // 编辑
            editStarCard(this.form).then((res) => {
              this.submitLoading = false;
              if (res.success) {
                this.$Message.success("操作成功");
                this.$emit("on-submit", true);
                this.visible = false;
              }
            });
          } else if (this.type === "0") {
            // 新增
            addStarCard(this.form).then((res) => {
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
          name: "",
          title: "",
          icon: "",
          backImg: "",
          content: "",
          sort: null,
          status: 1,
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
.custom-select .ivu-select-dropdown {
  max-height: 200px !important; /* 设置最大高度 */
  overflow-y: auto; /* 允许垂直滚动 */
}
</style>
