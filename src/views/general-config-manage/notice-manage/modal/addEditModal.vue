<template>
  <div class="user-edit">
    <Drawer
      :title="title"
      v-model="visible"
      width="1000"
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
          <FormItem
            label="公告标题"
            prop="title"
            required
            :show-message="false"
          >
            <Input
              v-model="form.title"
              autocomplete="off"
              :maxlength="100"
              placeholder="请输入公告标题"
            />
          </FormItem>
          <FormItem label="公告类型" prop="type" required :show-message="false">
            <RadioGroup v-model="form.type">
              <Radio
                :label="Number(item.code)"
                v-for="item in dictNoticeType()"
                :key="item.code"
              >
                {{ item.label }}</Radio
              >
            </RadioGroup>
          </FormItem>
          <FormItem
            label="是否首页弹窗"
            prop="isPop"
            required
            :show-message="false"
          >
            <RadioGroup v-model="form.isPop">
              <Radio
                :label="Number(item.code)"
                v-for="item in dictIsShowWindow()"
                :key="item.code"
              >
                {{ item.label }}</Radio
              >
            </RadioGroup>
          </FormItem>
          <FormItem label="封面" prop="cover" :key="form.cover">
            <upload-pic-thumb
              v-model="form.cover"
              :multiple="false"
              height="60px"
              width="130px"
              :limit="1"
            />
          </FormItem>
          <FormItem
            label="摘要"
            prop="liteContent"
            required
            :show-message="false"
          >
            <Input
              type="textarea"
              v-model="form.liteContent"
              autocomplete="off"
              :maxlength="200"
              show-word-limit
              placeholder="请输入摘要内容"
            />
          </FormItem>
          <FormItem label="内容" prop="content" required :show-message="false">
            <wang-editor ref="wangEditorRef" v-model="form.content" />
          </FormItem>
          <FormItem
            label="发布时间"
            prop="releaseTime"
            required
            :show-message="false"
          >
            <DatePicker
              :editable="false"
              placeholder="请选择公告发布开始时间"
              v-model="form.releaseTime"
              style="display: block"
              type="datetime"
              transfer
              format="yyyy-MM-dd HH:mm:ss"
              @change="handleDateChange('releaseTime', $event)"
            ></DatePicker>
          </FormItem>
          <!--          <FormItem-->
          <!--            label="结束时间"-->
          <!--            prop="endTime"-->
          <!--            required-->
          <!--            :show-message="false"-->
          <!--          >-->
          <!--            <DatePicker-->
          <!--              placeholder="请选择发布结束时间"-->
          <!--              v-model="form.endTime"-->
          <!--              style="display: block"-->
          <!--              type="datetime"-->
          <!--              transfer-->
          <!--              format="yyyy-MM-dd HH:mm:ss"-->
          <!--              @change="handleDateChange('endTime', $event)"-->
          <!--            ></DatePicker>-->
          <!--          </FormItem>-->
          <FormItem label="状态" prop="status" required :show-message="false">
            <i-switch
              size="large"
              v-model="form.status"
              :true-value="0"
              :false-value="1"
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
import { noticeSave, noticeUpdate } from "@/api/app-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import { formatDate } from "@/libs/util";
import { dictIsShowWindow, dictNoticeType } from "@/libs/dict";

export default {
  name: "notice-manage-modal",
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
        title: null,
        type: null,
        cover: "",
        content: "",
        releaseTime: null,
        endTime: null,
        status: 0, // 默认值，如果没有选择
        isPop: 0, // 0 否  1 首页弹窗
      },
      formValidate: {
        title: [
          { required: true, message: "公告标题不能为空", trigger: "change" },
        ],
        type: [
          { required: true, message: "请选择公告类型", trigger: "change" },
        ],
        // cover: [{ required: true, message: "封面不能为空", trigger: "change" }],
        content: [
          { required: true, message: "内容不能为空", trigger: "change" },
        ],
      },
    };
  },
  methods: {
    dictNoticeType() {
      return dictNoticeType;
    },
    dictIsShowWindow() {
      return dictIsShowWindow;
    },
    handleDateChange(field, value) {
      this.form[field] = value ? formatDate(value) : null;
    },
    submit() {
      if (!this.form.title) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "公告标题不能为空",
        });
        return;
      }
      if (!this.form.type) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "请选择公告类型",
        });
        return;
      }
      if (this.form.type == 3 && !this.form.cover) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "新闻封面图不能为空",
        });
        return;
      }
      if (!this.form.liteContent) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "摘要内容不能为空",
        });
        return;
      }
      if (!this.form.content) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "内容不能为空",
        });
        return;
      }
      if (!this.form.releaseTime) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "公告发布时间和结束时间不能为空",
        });
        return;
      }
      this.form.releaseTime =
        this.form.releaseTime && formatDate(this.form.releaseTime);
      this.$refs.form.validate((valid) => {
        this.submitLoading = true;
        if (this.type === "1") {
          // 编辑
          noticeUpdate(this.form).then((res) => {
            this.submitLoading = false;
            if (res.success) {
              this.$Message.success("操作成功");
              this.$emit("on-submit", true);
              this.visible = false;
            }
          });
        } else if (this.type === "0") {
          // 新增
          noticeSave(this.form).then((res) => {
            this.submitLoading = false;
            if (res.success) {
              this.$Message.success("操作成功");
              this.$emit("on-submit", true);
              this.visible = false;
            }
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
      this.title = this.type === "1" ? "编辑" : "新增";
      // 清空数据
      this.$refs.form.resetFields();
      this.form = {
        ...this.data,
        releaseTime: this.data.releaseTime
          ? new Date(this.data.releaseTime)
          : null,
        isPop: this.data.isPop,
      };
      console.log("this.form", JSON.stringify(this.form));
      if (this.type === "1") {
      } else {
        this.form = {
          title: null,
          content: "",
          releaseTime: null,
          isPop: 0,
          liteContent: null,
          type: null,
          cover: "",
          status: 0,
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
