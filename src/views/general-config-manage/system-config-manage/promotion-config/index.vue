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
          :label-width="150"
        >
          <FormItem
            label="币安苹果商店地址"
            prop="bianAppleUrl"
            required
            error="币安苹果商店地址不能为空"
          >
            <Input
              v-model="form.bianAppleUrl"
              autocomplete="off"
              :maxlength="200"
              placeholder="币安苹果商店地址"
            />
          </FormItem>
          <FormItem
            label="币安谷歌商店地址"
            prop="bianGoogleUrl"
            required
            error="币安谷歌商店地址不能为空"
          >
            <Input
              v-model="form.bianGoogleUrl"
              autocomplete="off"
              :maxlength="200"
              placeholder="币安谷歌商店地址"
            />
          </FormItem>
          <FormItem
            label="币安apk下载地址"
            prop="bianLoadUrl"
            required
            error="币安apk下载地址不能为空"
          >
            <Input
              v-model="form.bianLoadUrl"
              autocomplete="off"
              :maxlength="200"
              placeholder="币安apk下载地址"
            />
          </FormItem>
          <FormItem
            label="币安教学视频地址"
            prop="bianVideoUrl"
            required
            error="币安教学视频地址不能为空"
          >
            <Input
              v-model="form.bianVideoUrl"
              autocomplete="off"
              :maxlength="200"
              placeholder="币安教学视频地址"
            />
          </FormItem>
          <FormItem
            label="欧易苹果商店地址"
            prop="okxAppleUrl"
            required
            error="欧易苹果商店地址不能为空"
          >
            <Input
              v-model="form.okxAppleUrl"
              autocomplete="off"
              :maxlength="200"
              placeholder="欧易苹果商店地址"
            />
          </FormItem>
          <FormItem
            label="欧易谷歌url"
            prop="okxGoogleUrl"
            required
            error="欧易谷歌url不能为空"
          >
            <Input
              v-model="form.okxGoogleUrl"
              autocomplete="off"
              :maxlength="200"
              placeholder="欧易谷歌url"
            />
          </FormItem>
          <FormItem
            label="欧易apk下载地址"
            prop="okxLoadUrl"
            required
            error="欧易apk下载地址不能为空"
          >
            <Input
              v-model="form.okxLoadUrl"
              autocomplete="off"
              :maxlength="200"
              placeholder="欧易apk下载地址"
            />
          </FormItem>
          <FormItem
            label="欧易教学视频地址"
            prop="okxVideoUrl"
            required
            error="欧易教学视频地址不能为空"
          >
            <Input
              v-model="form.okxVideoUrl"
              autocomplete="off"
              :maxlength="200"
              placeholder="欧易教学视频地址"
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
  name: "promotion-config",
  components: { uploadPicThumb },
  mixins: [mixins],
  data() {
    return {
      submitLoading: false,
      form: {
        okxAppleUrl: "",
        okxGoogleUrl: "",
        okxLoadUrl: "",
        okxVideoUrl: "",
        promotionUrl: "",
        bianAppleUrl: "",
        bianGoogleUrl: "",
        bianLoadUrl: "",
        bianVideoUrl: "",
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
