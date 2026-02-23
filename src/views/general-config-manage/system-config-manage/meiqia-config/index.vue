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
          <Card style="background: #ddd;">
            <FormItem label="美洽sdk.开发密钥" prop="meiqiaApiKey">
              <Input
                v-model="form.meiqiaApiKey"
                autocomplete="off"
                :maxlength="200"
                placeholder="美洽sdk.开发密钥"
              />
            </FormItem>
            <FormItem label="美洽【充值】客服" prop="meiqiaRechargeCustomer">
              <Input
                v-model="form.meiqiaRechargeCustomer"
                autocomplete="off"
                :maxlength="200"
                placeholder="美洽充值客服"
              />
            </FormItem>
            <FormItem label="美洽【提现】客服" prop="meiqiaWithdrawCustomer">
              <Input
                v-model="form.meiqiaWithdrawCustomer"
                autocomplete="off"
                :maxlength="200"
                placeholder="美洽提现客服"
              />
            </FormItem>
            <FormItem label="美洽【业务】客服" prop="meiqiaServiceCustomer">
              <Input
                v-model="form.meiqiaServiceCustomer"
                autocomplete="off"
                :maxlength="200"
                placeholder="美洽业务客服"
              />
            </FormItem>
          </Card>

          <Card style="background: #ddd; margin-top: 20px">
            <FormItem label="自建kf99域名" prop="kf99Url"  :label-width="160">
              <Input
                v-model="form.kf99Url"
                autocomplete="off"
                :maxlength="200"
                placeholder="kf99域名"
              />
            </FormItem>
          </Card>

          <FormItem style="margin-top: 20px">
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
  name: "meiqia-config",
  components: { uploadPicThumb },
  mixins: [mixins],
  data() {
    return {
      submitLoading: false,
      form: {
        meiqiaApiKey: "",
        meiqiaRechargeCustomer: "", // 美洽充值客服
        meiqiaWithdrawCustomer: "", // 美洽提现客服
        meiqiaServiceCustomer: "", // 美洽业务客服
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
