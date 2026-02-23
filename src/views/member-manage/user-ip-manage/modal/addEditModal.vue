<template>
  <div class="user-edit">
    <Drawer
      :title="title"
      v-model="visible"
      width="400"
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
          <FormItem label="IP类型" prop="type" required :show-message="false">
            <Select v-model="form.type" placeholder="请选择">
              <Option :value="1">IP黑名单</Option>
              <Option :value="2">IP白名单</Option>
            </Select>
          </FormItem>
          <FormItem
            label="IP地址"
            prop="ipAddress"
            required
            :show-message="false"
          >
            <Input
              v-model="form.ipAddress"
              autocomplete="off"
              :maxlength="200"
              placeholder="请输入IP地址"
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
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import { userIpBlackConfigAddEdit } from "@/api/member-api";

export default {
  name: "user-ip-black-modal",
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
        ipAddress: null,
      },
      formValidate: {},
    };
  },
  methods: {
    submit() {
      if (!this.form.ipAddress) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "ip地址不能为空",
        });
        return;
      }
      const ipPattern =
        /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)|(?:[0-9a-fA-F]{1,4}:){7}(?:[0-9a-fA-F]{1,4}|:)|(?:[0-9a-fA-F]{1,4}:){1,7}:|(?:[0-9a-fA-F]{1,4}:){1,6}:(?:[0-9a-fA-F]{1,4}|:)|(?:[0-9a-fA-F]{1,4}:){1,5}(?::[0-9a-fA-F]{1,4}){1,2}|(?:[0-9a-fA-F]{1,4}:){1,4}(?::[0-9a-fA-F]{1,4}){1,3}|(?:[0-9a-fA-F]{1,4}:){1,3}(?::[0-9a-fA-F]{1,4}){1,4}|(?:[0-9a-fA-F]{1,4}:){1,2}(?::[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(?::[0-9a-fA-F]{1,4}){1,6}|:(?::[0-9a-fA-F]{1,4}){1,7}|::(?:[0-9a-fA-F]{1,4}){0,7}|::(?:[0-9a-fA-F]{1,4}){0,6}:(?:[0-9a-fA-F]{1,4}){1,6}|::(?:[0-9a-fA-F]{1,4}){0,5}:(?:[0-9a-fA-F]{1,4}){1,7}|::(?:[0-9a-fA-F]{1,4}){0,4}:(?:[0-9a-fA-F]{1,4}){1,8}|::(?:[0-9a-fA-F]{1,4}){0,3}:(?:[0-9a-fA-F]{1,4}){1,9}|::(?:[0-9a-fA-F]{1,4}){0,2}:(?:[0-9a-fA-F]{1,4}){1,10}|::(?:[0-9a-fA-F]{1,4}){0,1}:(?:[0-9a-fA-F]{1,4}){1,11}|::(?:[0-9a-fA-F]{1,4}){0,0}:(?:[0-9a-fA-F]{1,4}){1,12})$/i;
      if (!ipPattern.test(this.form.ipAddress)) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "请输入合法的IP地址/IPv4/IPv6",
        });
        return;
      }
      this.submitLoading = true;
      const params = {
        ...this.form,
      };
      if (this.type === "1") {
        // 编辑
        userIpBlackConfigAddEdit(params).then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.visible = false;
          }
        });
      } else if (this.type === "0") {
        delete params.id;
        // 新增
        userIpBlackConfigAddEdit(params).then((res) => {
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
          ipAddress: null,
          id: null,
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
