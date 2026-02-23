<template>
  <Card
    :padding="0"
    :bordered="bordered"
    :style="{ backgroundColor: backgroundColor }"
  >
    <div class="card-app card-content">
      <div class="card-body">
        <div>
          <Icon class="card-icon" :type="icon" color="#fff" :size="26"></Icon>
        </div>
        <div class="right">
          <div
            :style="{
              color: '#fff',
              fontSize: '14px',
              fontWeight: 'bold',
              textAlign: 'center',
            }"
          >
            {{ value }}
          </div>
          <div
            class="card-title"
            :style="{
              color: '#fff',
              fontSize: '12px',
              fontWeight: 'bold',
              textAlign: 'center',
            }"
          >
            {{ title }}
          </div>
        </div>
      </div>
    </div>
  </Card>
</template>

<script>
export default {
  name: "card-app",
  props: {
    idName: String,
    backgroundColor: {
      type: String,
      default: "#2d8cf0",
    },
    bordered: {
      type: Boolean,
      default: true,
    },
    icon: String,
    width: {
      type: String,
      default: "40px",
    },
    height: {
      type: String,
      default: "40px",
    },
    value: {
      type: Number,
      default: 0,
    },
    title: String,
  },
  data() {
    return {};
  },
};
</script>
<style lang="less" scoped>
.right {
  padding-left: 10px;
}
.card-content {
  display: flex;
  justify-content: center;
  align-items: center;
}
.card-app {
  cursor: pointer;
  .card-body {
    display: flex;
    height: 40px;
    justify-content: center;
    align-items: center;
    .card-icon {
      transition: all 0.2s ease;
    }
    .card-title {
      transition: all 0.2s ease;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
}
</style>
