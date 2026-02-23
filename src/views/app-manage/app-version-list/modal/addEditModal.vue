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
          :label-width="120"
        >
          <!--          <FormItem label="平台类型" prop="type" required :show-message="false">-->
          <!--            <Select v-model="form.type" placeholder="请选择">-->
          <!--              <Option-->
          <!--                :value="Number(item.code)"-->
          <!--                v-for="item in dictPlatformStatus"-->
          <!--              >-->
          <!--                {{ item.label }}-->
          <!--              </Option>-->
          <!--            </Select>-->
          <!--          </FormItem>-->
          <FormItem
            label="版本号"
            prop="version"
            required
            :show-message="false"
          >
            <Input
              v-model="form.version"
              autocomplete="off"
              :maxlength="50"
              placeholder="请输入版本号"
            />
          </FormItem>
          <!--          <FormItem-->
          <!--            label="build号"-->
          <!--            prop="buildId"-->
          <!--            required-->
          <!--            :show-message="false"-->
          <!--          >-->
          <!--            <Input-->
          <!--              v-model="form.buildId"-->
          <!--              autocomplete="off"-->
          <!--              :maxlength="50"-->
          <!--              placeholder="请输入build号"-->
          <!--            />-->
          <!--          </FormItem>-->
          <FormItem label="下载地址" prop="downLoadUrl">
            <Input
              v-model="form.downLoadUrl"
              autocomplete="off"
              :maxlength="100"
              placeholder="请输入下载地址"
            />
          </FormItem>
          <FormItem label="版本描述" prop="desc" required :show-message="false">
            <Input
              type="textarea"
              :rows="6"
              v-model="form.desc"
              autocomplete="off"
              :maxlength="150"
              placeholder="请输入版本描述"
              show-word-limit
            />
          </FormItem>
          <FormItem
            label="更新类型"
            prop="updateType"
            required
            :show-message="false"
          >
            <RadioGroup v-model="form.updateType">
              <Radio :label="0">普通</Radio>
              <Radio :label="1">强制</Radio>
            </RadioGroup>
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
import { versionAdd, versionEdit } from "@/api/app-api";
import { dictPlatformStatus } from "@/libs/dict";

export default {
  name: "app-version-list-modal",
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
    dictPlatformStatus() {
      return dictPlatformStatus;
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
        // type: null,
        version: null,
        // buildId: null,
        downLoadUrl: null,
        desc: null,
        updateType: null,
      },
      formValidate: {},
    };
  },
  methods: {
    submit() {
      // if (this.form.type == null) {
      //   this.$Notice.error({
      //     title: "温馨提示",
      //     desc: "平台类型不能为空",
      //   });
      //   return;
      // }
      if (this.form.version == null) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "版本号不能为空",
        });
        return;
      }
      // if (this.form.buildId == null) {
      //   this.$Notice.error({
      //     title: "温馨提示",
      //     desc: "build号不能为空",
      //   });
      //   return;
      // }
      if (this.form.desc == null) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "版本描述不能为空",
        });
        return;
      }
      if (this.form.updateType == null) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "更新类型不能为空",
        });
        return;
      }
      this.submitLoading = true;
      if (this.type === "1") {
        // 编辑
        versionEdit(this.form).then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.visible = false;
          }
        });
      } else if (this.type === "0") {
        const params = { ...this.form };
        delete params.id;
        // 新增
        versionAdd(this.form).then((res) => {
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
          // type: null,
          version: null,
          // buildId: null,
          downLoadUrl: null,
          desc: null,
          updateType: null,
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
