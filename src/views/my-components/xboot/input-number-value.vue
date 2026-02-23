<!-- InputNumberValue.vue -->
<template>
  <div class="input-clearable" style="position: relative">
    <InputNumber
      :controls="false"
      :min="0"
      :max="999999999999999"
      v-model="value"
      :placeholder="placeholder"
      :style="{ width: `${width}px` }"
    />
    <Icon
      v-if="value"
      type="ios-close-circle"
      class="iconClass"
      style="position: absolute; right: 8px; top: 8px; cursor: pointer"
      @click="clearValue"
      size="15"
      color="#888888"
    />
  </div>
</template>

<script>
export default {
  props: {
    value: {
      type: [Number, String],
      default: null,
    },
    placeholder: {
      type: String,
      default: null,
    },
    width: {
      type: [Number, String],
      default: null,
    },
  },
  methods: {
    clearValue() {
      this.$emit("input", null); // 清除输入
    },
  },
  watch: {
    value(newValue) {
      this.$emit("input", newValue); // 确保双向绑定
    },
  },
};
</script>
<style>
.iconClass {
  display: none;
}
.input-clearable:hover {
  .iconClass {
    display: block;
  }
}
</style>
