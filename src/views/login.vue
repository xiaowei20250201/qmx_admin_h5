<template>
  <div class="login">
    <Row
      justify="center"
      @keydown.enter.native="submitLogin"
      style="height: 100%"
    >
      <Col class="layout">
        <div class="loginBox">
          <Header />
          <div>
            <Form
              ref="usernameLoginForm"
              :model="form"
              :rules="rules"
              class="form"
              v-if="tabName == 'username'"
            >
              <FormItem prop="username">
                <Input
                  v-model="form.username"
                  prefix="ios-contact"
                  size="large"
                  clearable
                  placeholder="请输入用户名"
                  autocomplete="off"
                />
              </FormItem>
              <FormItem prop="password">
                <Input
                  type="password"
                  v-model="form.password"
                  prefix="ios-lock"
                  size="large"
                  password
                  placeholder="请输入密码"
                  autocomplete="off"
                />
              </FormItem>
              <FormItem prop="googleCode">
                <Input
                  v-model="form.googleCode"
                  prefix="md-aperture"
                  size="large"
                  placeholder="请输入google 验证码"
                  autocomplete="off"
                />
              </FormItem>
              <!--              <FormItem prop="imgCode">-->
              <!--                <Row-->
              <!--                  type="flex"-->
              <!--                  justify="space-between"-->
              <!--                  style="align-items: center; overflow: hidden"-->
              <!--                >-->
              <!--                  <Input-->
              <!--                    v-model="form.imgCode"-->
              <!--                    size="large"-->
              <!--                    -->
              <!--                    placeholder="请输入图片验证码"-->
              <!--                    :maxlength="10"-->
              <!--                    class="input-verify"-->
              <!--                  />-->
              <!--                  <div-->
              <!--                    class="code-image"-->
              <!--                    style="position: relative; font-size: 12px"-->
              <!--                  >-->
              <!--                    <Spin v-if="loadingCaptcha" fix></Spin>-->
              <!--                    <img-->
              <!--                      :src="captchaImg"-->
              <!--                      @click="getCaptchaImg"-->
              <!--                      alt="加载验证码失败"-->
              <!--                      style="width: 110px; cursor: pointer; display: block"-->
              <!--                    />-->
              <!--                  </div>-->
              <!--                </Row>-->
              <!--              </FormItem>-->
            </Form>

            <Row type="flex" justify="space-between" align="middle">
              <Checkbox v-model="saveLogin" size="large" style="color: #fff">{{
                $t("autoLogin")
              }}</Checkbox>
            </Row>
            <Row>
              <Button
                class="login-btn"
                type="primary"
                size="large"
                :loading="loading"
                @click="submitLogin"
                long
              >
                <span v-if="!loading">{{ $t("login") }}</span>
                <span v-else>{{ $t("logining") }}</span>
              </Button>
            </Row>
            <!--            <Row type="flex" justify="end" class="other-login">-->
            <!--              <router-link to="/regist">-->
            <!--                <a class="forget-pass">{{ $t("regist") }}</a>-->
            <!--              </router-link>-->
            <!--            </Row>-->
          </div>
        </div>
      </Col>
      <LangSwitch />
    </Row>
  </div>
</template>

<script>
import { login, userInfo, initCaptcha, drawCodeImage } from "@/api/index";
import { validateMobile } from "@/libs/validate";
import Cookies from "js-cookie";
import Header from "@/views/main-components/header";
import Footer from "@/views/main-components/footer";
import LangSwitch from "@/views/main-components/lang-switch";
import CountDownButton from "@/views/my-components/xboot/count-down-button";
import util from "@/libs/util.js";
export default {
  components: {
    CountDownButton,
    LangSwitch,
    Header,
    Footer,
  },
  data() {
    return {
      showMore: false,
      captchaId: "",
      captchaImg: "",
      loadingCaptcha: true,
      error: false,
      tabName: "username",
      saveLogin: true,
      getSms: "获取验证码",
      loading: false,
      sending: false,
      errorCode: "",
      form: {
        username: "",
        password: "",
        mobile: "",
        code: "",
        googleCode: "",
      },
      rules: {
        username: [
          {
            required: true,
            message: "账号不能为空",
            trigger: "change",
          },
        ],
        password: [
          {
            required: true,
            message: "密码不能为空",
            trigger: "change",
          },
        ],
        googleCode: [
          {
            required: true,
            message: "google验证码不能为空",
            trigger: "change",
          },
        ],
        // imgCode: [
        //   {
        //     required: true,
        //     message: "验证码不能为空",
        //     trigger: "change",
        //   },
        // ],
        // mobile: [
        //   {
        //     required: true,
        //     message: "手机号不能为空",
        //     trigger: "change",
        //   },
        //   {
        //     validator: validateMobile,
        //     trigger: "change",
        //   },
        // ],
      },
    };
  },
  methods: {
    // getCaptchaImg() {
    //   this.loadingCaptcha = true;
    //   initCaptcha().then((res) => {
    //     this.loadingCaptcha = false;
    //     if (res.success) {
    //       this.captchaId = res.result;
    //       this.captchaImg = drawCodeImage + this.captchaId;
    //     }
    //   });
    // },
    submitLogin() {
      this.$refs.usernameLoginForm.validate((valid) => {
        if (valid) {
          this.loading = true;
          login({
            username: this.form.username,
            password: this.form.password,
            // code: this.form.imgCode,
            // captchaId: this.captchaId,
            saveLogin: this.saveLogin,
            googleCode: this.form.googleCode,
          }).then((res) => {
            if (res.success) {
              this.$root.$lock();
              this.setStore("accessToken", res.result);
              // 获取用户信息
              userInfo().then((res) => {
                if (res.success) {
                  // 避免超过大小限制
                  delete res.result.permissions;
                  let roles = [];
                  res.result.roles.forEach((e) => {
                    roles.push(e.name);
                  });
                  delete res.result.roles;
                  this.setStore("roles", roles);
                  this.setStore("saveLogin", this.saveLogin);
                  if (this.saveLogin) {
                    // 保存7天
                    Cookies.set("userInfo", JSON.stringify(res.result), {
                      expires: 7,
                    });
                  } else {
                    Cookies.set("userInfo", JSON.stringify(res.result));
                  }
                  this.setStore("userInfo", res.result);
                  this.$store.commit("setUserInfo", res.result);
                  // 加载菜单
                  util.initRouter(this);
                  this.$router.push({
                    name: "home_index",
                  });
                } else {
                  this.loading = false;
                }
              });
            } else {
              this.loading = false;
              // this.getCaptchaImg();
            }
          });
        }
      });
    },
    relatedLogin() {},
  },
  mounted() {
    this.relatedLogin();
    // this.getCaptchaImg();
  },
};
</script>

<style lang="less">
@import "../styles/login.less";
</style>
