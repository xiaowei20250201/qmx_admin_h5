<template>
  <div class="search">
    <Card>
      <div>
        <Form
          ref="form"
          :model="form"
          :rules="formValidate"
          label-colon
          label-position="right"
          :label-width="130"
        >
          <FormItem label="七牛云.图片域名" prop="imageDomain">
            <Input
              v-model="form.imageDomain"
              autocomplete="off"
              :maxlength="200"
              placeholder="七牛云.图片域名"
            />
          </FormItem>
          <FormItem label="七牛云.视频域名" prop="videoDomain">
            <Input
              v-model="form.videoDomain"
              autocomplete="off"
              :maxlength="200"
              placeholder="七牛云.视频域名"
            />
          </FormItem>
          <FormItem>
            <Button
              type="primary"
              :loading="submitLoading"
              @click="submit"
              v-has="'edit'"
              >确认更新
            </Button>
          </FormItem>
        </Form>
      </div>
    </Card>
  </div>
</template>

<script>
import mixins from "@views/mixins";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import { getSysConfig, sysConfigEdit } from "@/api/app-api";
export default {
  name: "qiniu-config",
  components: { uploadPicThumb },
  mixins: [mixins],
  data() {
    return {
      submitLoading: false,
      form: {
        imageDomain: "", // 七牛云图片域名地址
        videoDomain: "", // 七牛云视频域名地址
      },
      formValidate: {},
    };
  },
  methods: {
    // 查询所有系统配置
    getSysConfigFn() {
      getSysConfig(this.form).then((res) => {
        this.submitLoading = false;
        if (res.success) {
          // 确保赋值操作
          this.form = { ...this.form, ...res.result };
        }
      });
    },
    submit() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          this.submitLoading = true;
          sysConfigEdit(this.form).then((res) => {
            this.submitLoading = false;
            if (res.success) {
              this.$Message.success("操作成功");
              this.getSysConfigFn();
            }
          });
        }
      });
    },
  },
  mounted() {
    this.getSysConfigFn();
  },
};
</script>
