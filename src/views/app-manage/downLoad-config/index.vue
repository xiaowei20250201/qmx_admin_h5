<template>
  <div class="search">
      <Form
        ref="form"
        :model="submitForm"
        label-colon
        label-position="right"
        :label-width="140"
      >
        <Card>
          <Row>
            <Col span="24">
              <FormItem label="落地页域名" prop="domain" required :show-message="false">
                <Input
                    v-model="submitForm.domain"
                    autocomplete="off"
                    :maxlength="200"
                    style="width:100%"
                    placeholder="例如：https://****.com"
                />
              </FormItem>
            </Col>
          </Row>
        </Card>

        <Card style="margin-top: 10px">
          <Row>
            <Col>
              <FormItem label="落地页LOGO" prop="logoImage" :key="submitForm.logoImage" required :show-message="false">
                <upload-pic-thumb
                    v-model="submitForm.logoImage"
                    :multiple="false"
                    height="90px"
                    width="90px"
                    :limit="1"
                />
              </FormItem>
            </Col>
            <Col>
              <FormItem label="落地页背景图" prop="backgroundImage" :key="submitForm.backgroundImage" required :show-message="false">
                <upload-pic-thumb
                    v-model="submitForm.backgroundImage"
                    :multiple="false"
                    height="90px"
                    width="90px"
                    :limit="1"
                />
              </FormItem>
            </Col>
        </Row>
          <FormItem label="IOS下载地址" prop="iosUrl" required :show-message="false">
            <Input
                v-model="submitForm.iosUrl"
                autocomplete="off"
                :maxlength="200"
                placeholder="例如：itms-services://?action=download-manifest&url=https://域名/xxx.plist"
            />
          </FormItem>
          <FormItem label="IOS备用下载地址" prop="iosSpareUrl">
            <Input
                v-model="submitForm.iosSpareUrl"
                autocomplete="off"
                :maxlength="200"
                placeholder="例如：itms-services://?action=download-manifest&url=https://域名/xxx.plist"
            />
          </FormItem>
          <FormItem label="Android下载地址" prop="androidUrl" required :show-message="false">
            <Input
                v-model="submitForm.androidUrl"
                autocomplete="off"
                :maxlength="200"
                placeholder="例如：https://域名/xxx.apk"
            />
          </FormItem>
          <FormItem>
          <Button
            type="primary"
            :loading="loading"
            @click="submit"
            v-has="'edit'"
            >确认</Button
          >
          <Button style="margin-left: 20px" @click="rest" v-has="'edit'"
            >重置</Button
          >
        </FormItem>
        </Card>

      </Form>

  </div>
</template>

<script>
import mixins from "@views/mixins";
import {downLoadConfig, downLoadConfigEdit} from "@/api/app-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";

export default {
  name: "downLoad-config",
  components: {uploadPicThumb},
  mixins: [mixins],
  data() {
    return {
      loading: false,
      submitForm: {
        domain: '',
        id: null,
        logoImage: '',
        backgroundImage: '',
        imgUrl: '',
        iosUrl: '',
        iosSpareUrl: '',
        androidUrl: '',
      },
    };
  },
  methods: {
    initConfig(){
      downLoadConfig({}).then((res) => {
        if (res.success) {
          this.submitForm.id = res.result.id;
          this.submitForm.domain = res.result.domain;
          this.submitForm.logoImage = res.result.logoImage;
          this.submitForm.backgroundImage = res.result.backgroundImage;
          this.submitForm.iosUrl = res.result.iosUrl;
          this.submitForm.iosSpareUrl = res.result.iosSpareUrl;
          this.submitForm.androidUrl = res.result.androidUrl;
        }
    })
    },
    submit() {
      if (!this.submitForm.domain) {
        this.$Message.error("落地页域名不能为空");
        return;
      }
      if (!this.submitForm.iosUrl) {
        this.$Message.error("IOS下载地址不能为空");
        return;
      }
      if (!this.submitForm.androidUrl) {
        this.$Message.error("Android下载地址不能为空");
        return;
      }
      const _this = this;
      _this.$Modal.confirm({
        title: `温馨提示`,
        content: `确认更新落地页配置吗？`,
        loading: true,
        onOk: () => {
          this.loading = true;
          downLoadConfigEdit(this.submitForm)
            .then((res) => {
              _this.$Modal.remove();
              _this.loading = false;
              if (res.success) {
                _this.initConfig();
                _this.$Message.success("调整成功");
              }
            })
            .catch(() => {
              _this.loading = false;
            })
            .finally(() => {
              _this.loading = false;
            });
        },
      });
    },
    rest() {
      this.$refs.form.resetFields();
    },
  },
  mounted() {
    this.initConfig()
  },
};
</script>
