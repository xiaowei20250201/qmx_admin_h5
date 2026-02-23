<template>
  <div v-show="visible" class="lock-screen">
    <!-- 弧形背景 -->
    <div class="lock-bg" :class="{ 'bg-expand': showBg, 'bg-shrink': triggeredUnlock }"></div>

    <div class="lock-box" :class="{ 'box-show': showBg, 'box-hide': triggeredUnlock }">
      <div class="logo-container">
        <img src="@/assets/logo.png" alt="Logo" class="lock-logo" />
      </div>

      <Icon type="ios-lock" size="64" color="#2d8cf0" class="lock-icon" />
      <h2>
        {{ hasPassword ? (isChanging ? '修改锁屏密码' : '为了您的隐私安全，屏幕已锁定') : '首次使用，请设置锁屏密码' }}
      </h2>
      <p v-if="!hasPassword" style="text-decoration: underline">为了您的隐私安全，请设置锁屏密码</p>
      <p v-if="!hasPassword" style="font-weight: bold">请输入要设置的密码</p>
      <p v-else-if="!isChanging">请输入解锁密码</p>
      <p v-else>请输入原密码，然后设置新密码</p>

      <!-- 原密码输入 -->
      <Input
          ref="lockInput"
          v-model="password"
          type="password"
          placeholder="请输入密码"
          class="lock-input"
          autocomplete="new-password"
          @keyup.native.enter="isChanging ? changePassword() : unlock()"
      />

      <!-- 新密码输入，仅修改密码时显示 -->
      <Input
          style="margin-top: 5px"
          v-if="isChanging"
          v-model="newPassword"
          type="password"
          placeholder="请输入新密码"
          class="lock-input"
          autocomplete="new-password"
          @keyup.native.enter="changePassword()"
      />

      <!-- 解锁/设置/修改按钮 -->
      <Button
          type="primary"
          long
          class="unlock-btn"
          size="large"
          @click="isChanging ? changePassword() : unlock()"
      >
        {{ hasPassword ? (isChanging ? "修改密码" : "解锁") : "设置密码并锁定" }}
      </Button>

      <!-- 修改密码按钮 -->
      <a
          v-if="hasPassword && !isChanging"
          style="display: inline-block; margin-top:10px;color: blue; text-decoration: underline"
          @click="startChangePassword"
      >
        修改锁屏密码
      </a>
    </div>
  </div>
</template>

<script>
import { Icon, Input, Button } from "view-design";

function setCookie(name, value, days = 7) {
  const d = new Date();
  d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${encodeURIComponent(value)};expires=${d.toUTCString()};path=/`;
}

function getCookie(name) {
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  if (match) return decodeURIComponent(match[2]);
  return null;
}

function simpleMD5(str) {
  let hash = 0,
      i,
      chr;
  if (str.length === 0) return "0";
  for (i = 0; i < str.length; i++) {
    chr = str.charCodeAt(i);
    hash = (hash << 5) - hash + chr;
    hash |= 0;
  }
  return hash.toString(16);
}

const USER_KEY = "user";
const PASSWORD_KEY = "lockScreenPassword";

export default {
  components: { Icon, Input, Button },
  data() {
    return {
      visible: false,
      password: "",
      newPassword: "",
      hasPassword: false,
      showBg: false,
      triggeredUnlock: false,
      transitionTime: 1200,
      isChanging: false,
    };
  },
  methods: {
    lock() {
      setCookie(USER_KEY, USER_KEY);
      this.hasPassword = !!getCookie(PASSWORD_KEY);
      this.visible = true;
      this.password = "";
      this.newPassword = "";
      this.triggeredUnlock = false;
      this.showBg = false;
      this.isChanging = false;

      // 下一帧触发展开动画
      this.$nextTick(() => {
        requestAnimationFrame(() => {
          this.showBg = true;
        });
      });
    },
    unlock() {
      if (this.isChanging) {
        this.changePassword();
        return;
      }

      const savedHash = getCookie(PASSWORD_KEY);
      if (!savedHash) {
        if (!this.password) {
          this.$Message.warning("请输入要设置的密码！");
          return;
        }
        setCookie(PASSWORD_KEY, simpleMD5(this.password));
        this.hasPassword = true;
        this.password = "";
        this.showBg = true;
        this.$Message.success("密码设置成功，屏幕已锁定！");
      } else {
        if (simpleMD5(this.password) === savedHash) {
          this.triggeredUnlock = true;
          this.showBg = false;
          setTimeout(() => {
            this.visible = false;
            this.password = "";
            this.triggeredUnlock = false;
            setCookie(USER_KEY, "");
          }, this.transitionTime);
        } else {
          this.$Message.error("锁屏密码不对，请重新输入！");
          this.password = "";
        }
      }
    },
    startChangePassword() {
      this.isChanging = true;
      this.password = "";
      this.newPassword = "";
      this.$nextTick(() => {
        this.$refs.lockInput.focus();
      });
    },
    changePassword() {
      const savedHash = getCookie(PASSWORD_KEY);
      if (!savedHash) {
        this.$Message.error("未设置原密码，无法修改！");
        return;
      }

      if (simpleMD5(this.password) !== savedHash) {
        this.$Message.error("原密码错误，请重新输入！");
        this.password = "";
        return;
      }

      if (!this.newPassword) {
        this.$Message.warning("请输入新密码！");
        return;
      }

      setCookie(PASSWORD_KEY, simpleMD5(this.newPassword));
      this.$Message.success("密码修改成功！");
      this.isChanging = false;
      this.password = "";
      this.newPassword = "";
    },
  },
  mounted() {
    this.$Message.config({
      top: 50,
      duration: 3,
      getContainer: () => document.body,
    });

    if (getCookie(USER_KEY) === USER_KEY) {
      this.hasPassword = !!getCookie(PASSWORD_KEY);
      this.visible = true;
      this.showBg = true;
    }

    window.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "l") {
        this.lock();
        e.preventDefault();
      }
    });

    this.$nextTick(() => {
      this.$refs.lockInput.focus();
    });
  },
};
</script>

<style>
.lock-screen {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

.lock-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: linear-gradient(to bottom right, rgba(0,0,0,0.6), rgba(0,0,0,0.4)),
  url('~@/assets/loginBg.jpg') no-repeat right top;
  background-size: cover;
  clip-path: circle(0% at 100% 0%);
  transition: clip-path 1.2s cubic-bezier(0.77,0,0.175,1);
  z-index: 1;
  animation: bgMove 12s linear infinite alternate;
}
.lock-bg.bg-expand { clip-path: circle(250% at 100% 0%); }
.lock-bg.bg-shrink { clip-path: circle(0% at 100% 0%); }

@keyframes bgMove {
  0% { transform: scale(1) translate(0,0) rotate(0deg); }
  25% { transform: scale(1.05) translate(-10px,5px) rotate(-0.5deg); }
  50% { transform: scale(1.1) translate(15px,-10px) rotate(0.3deg); }
  75% { transform: scale(1.05) translate(-5px,5px) rotate(-0.3deg); }
  100% { transform: scale(1) translate(0,0) rotate(0deg); }
}

.lock-box {
  position: relative;
  background: rgba(255, 255, 255, 0.95);
  padding: 60px 30px 40px;
  border-radius: 20px;
  text-align: center;
  width: 400px;
  box-shadow: 0 12px 30px rgba(0,0,0,0.3);
  z-index: 2;
  transform-origin: top right;
  transition: transform 1.2s cubic-bezier(0.77,0,0.175,1), opacity 1.2s;
  transform: scale(0);
  opacity: 0;
}
.lock-box.box-show { transform: scale(1); opacity: 1; }
.lock-box.box-hide { transform: scale(0); opacity: 0; }

.logo-container { position: absolute; top: -40px; left: 50%; transform: translateX(-50%); width: 80px; height: 80px; }
.lock-logo { width: 100%; height: 100%; border-radius: 12px; object-fit: cover; }
.lock-icon { animation: bounce 1s infinite; margin-bottom: 10px; }
.lock-box h2 { margin: 20px 0 10px; font-size: 20px; color: #333; }
.lock-box p { margin-bottom: 10px; color: #555; }
.lock-input >>> .ivu-input { border-radius: 8px; padding: 12px; box-shadow: inset 0 2px 5px rgba(0,0,0,0.1); }
.lock-input >>> .ivu-input:focus { box-shadow: 0 0 8px rgba(56,96,255,0.4), inset 0 2px 5px rgba(0,0,0,0.1); }
.unlock-btn { background: linear-gradient(117deg,#3860FF 16.67%,#3DF3FF 83.33%); border:none; border-radius:8px; color:white; font-weight:bold; margin-top:15px; transition:all 0.3s; }
.unlock-btn:hover { transform: translateY(-2px); box-shadow:0 6px 15px rgba(56,96,255,0.4); }

@keyframes bounce { 0%,100%{transform:translateY(0);}50%{transform:translateY(-8px);} }
</style>
