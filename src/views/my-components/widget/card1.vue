<template>
  <Card
      :padding="0"
      :bordered="false"
      class="fancy-card"
      :style="{ backgroundImage: randomGradient }"
  >
    <div class="card-body" :style="{ height: cardHeight }">
      <div class="icon-box">
        <Icon
            v-if="icon"
            :type="icon"
            :size="iconSize"
        />
        <img v-else :src="image" :width="width" :height="height" />
      </div>

      <div class="info">
        <count-up
            :key="countUpKey"
            :prefix="prefix"
            :suffix="suffix"
            :id="id"
            :end-val="endVal"
            :color="countColor"
            :countSize="countSize"
            :countWeight="countWeight"
            :decimalPlaces="computedDecimalPlaces"
            :duration="duration"
            :delay="delay"
            :options="options"
        />
        <span
            class="title"
            :style="{
            color: titleColor,
            fontSize: titleSize,
            fontWeight: titleWeight
          }"
        >{{ title }}</span>
      </div>
    </div>
  </Card>
</template>

<script>
import countUp from "./countUp.vue";

export default {
  name: "card1",
  components: { countUp },
  props: {
    id: String,
    cardHeight: { type: String, default: "68px" },
    icon: String,
    iconSize: { type: [Number, String], default: 26 },
    image: { type: String, default: require("@/assets/dashboard/empty.png") },
    width: { type: String, default: "26px" },
    height: { type: String, default: "26px" },
    prefix: String,
    suffix: String,
    endVal: Number,
    decimalPlaces: Number,
    duration: { type: Number, default: 2 },
    delay: { type: Number, default: 0 },
    options: {
      type: Object,
      default: () => ({
        startVal: 0,
        useEasing: true,
        useGrouping: true,
        separator: ",",
        decimal: ".",
      }),
    },
    countColor: { type: String, default: "#fff" },
    countSize: { type: String, default: "22px" },
    countWeight: { type: Number, default: 700 },
    title: String,
    titleColor: { type: String, default: "rgba(255,255,255,0.85)" },
    titleSize: { type: String, default: "14px" },
    titleWeight: { type: Number, default: 500 },
  },
  data() {
    return {
      gradients: [
        "linear-gradient(117deg, #A855F7 0%, #6366F1 100%)", // 紫
        "linear-gradient(117deg, #3B82F6 0%, #06B6D4 100%)", // 蓝
        "linear-gradient(117deg, #22C55E 0%, #16A34A 100%)", // 绿
        "linear-gradient(117deg, #F97316 0%, #FACC15 100%)", // 橙
        "linear-gradient(117deg, #EC4899 0%, #F43F5E 100%)", // 粉
        "linear-gradient(117deg, #0EA5E9 0%, #38BDF8 100%)", // 天蓝
      ],
      chosenGradient: "",
    };
  },
  computed: {
    randomGradient() {
      return this.chosenGradient;
    },
    computedDecimalPlaces() {
      if (typeof this.decimalPlaces === "number") return this.decimalPlaces;
      const val = Number(this.endVal);
      if (isNaN(val) || Number.isInteger(val)) return 0;
      const fraction = val.toString().split(".")[1];
      return fraction?.length || 0;
    },
    countUpKey() {
      return `${this.endVal}-${this.computedDecimalPlaces}-${this.id}`;
    },
  },
  created() {
    // 渲染时随机一个渐变色
    const index = Math.floor(Math.random() * this.gradients.length);
    this.chosenGradient = this.gradients[index];
  },
};
</script>

<style lang="less" scoped>
.fancy-card {
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
  transition: transform 0.2s ease;
  cursor: pointer;
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.25);
  }
}

.card-body {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
}

.icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(6px);
  color: #fff;
}

.info {
  display: flex;
  flex-direction: column;
}

.title {
  margin-top: 4px;
  letter-spacing: 0.5px;
}
</style>
