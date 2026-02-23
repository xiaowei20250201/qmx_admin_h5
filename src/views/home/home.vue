<template>
  <div class="home card">
    <img class="home-bg" src="@/assets/welcome.png" alt="welcome" />
  </div>
</template>

<script setup lang="ts" name="home">
</script>

<style>
.home {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  width: 100%;
  height: 800px;
  .home-bg {
    width: 70%;
    max-width: 1200px;
    margin-bottom: 20px;
  }
}
</style>
