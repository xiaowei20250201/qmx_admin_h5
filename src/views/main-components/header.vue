<template>
  <div>
    <div class="header">
      <div class="logo-box">
        <div class="logo"><img src="@/assets/logo.png" width="60" /></div>
        <div class="title_scale">启明星 - 管理系统</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "scale-header",
  computed: {
    // 主题
    mainTheme() {
      const theme = this.$store.state.theme.theme.menuTheme;
      console.log("menuTheme2:", theme); // 打印 `menuTheme` 的值
      return theme;
    },
  },
};
</script>

<style lang="less">
.header {
  margin-bottom: 2vh;
  text-align: center;
  .logo {
    width: 80px;
    height: 80px;
    background: #1a0939;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 50% 50%;
  }

  .description {
    font-size: 14px;
    color: rgba(0, 0, 0, 0.45);
    margin-top: 1vh;
  }
  .logo-box {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    .title_scale {
      font-size: 32px;
      margin-top: 1vh;
      font-weight: bold;
      color: #fff;
    }
  }
}
</style>
