<template>
  <Card :padding="0" :bordered="bordered" :style="{ backgroundColor: backgroundColor }">
    <div class="card-content card1" :style="{ backgroundImage: backgroundImage }">
      <div class="card-body" :style="{ height: cardHeight }">
        <div class="title-box"  :style="{ color: titleColor, fontSize: titleSize, fontWeight: titleWeight, }">
          <div>{{topTitle}}</div>
          <div class="tagTitle">{{tagTitle}}</div>
        </div>
         <div style="display: flex; justify-content: space-around">
           <div>
             <count-up
                 v-if="typeof endVal === 'number'"
                 :prefix="prefix"
                 :suffix="suffix"
                 :id="id"
                 :end-val="endVal"
                 :color="countColor"
                 :countSize="countSize"
                 :countWeight="countWeight"
                 :decimalPlaces="decimalPlaces"
                 :duration="duration"
                 :delay="delay"
                 :options="options"
             />
             <div style="color: #fff;font-size: 24px" v-else>{{endVal}}</div>
             <span :style="{ color: titleColor,fontSize: titleSize, fontWeight: titleWeight}">
                <Icon :type="icon" color="#fff" :size="16" v-if="icon" style="padding-right: 4px"></Icon>{{ title }}
             </span>
           </div>
           <div style="margin-left: 60px" v-if="title2">
             <count-up
                 v-if="typeof endVal2 === 'number'"
                 :prefix="prefix"
                 :suffix="suffix"
                 :id="id2"
                 :end-val="endVal2"
                 :color="countColor"
                 :countSize="countSize"
                 :countWeight="countWeight"
                 :decimalPlaces="decimalPlaces"
                 :duration="duration"
                 :delay="delay"
                 :options="options"
             />
             <div style="color: #fff;font-size: 24px" v-else>{{endVal2}}</div>
             <span :style="{color: titleColor,fontSize: titleSize, fontWeight: titleWeight,}">
                <Icon :type="icon2" color="#fff" :size="16" v-if="icon2" style="padding-right: 4px"></Icon>{{ title2 }}</span>
           </div>
         </div>
      </div>
    </div>
  </Card>
</template>

<script>
import countUp from "./countUp.vue";

export default {
  name: "cardCus",
  components: {
    countUp,
  },
  props: {
    id: String,
    id2: String,
    cardHeight: {
      type: String,
      default: "102px",
    },
    backgroundColor: String,
    backgroundImage: String,
    bordered: {
      type: Boolean,
      default: true,
    },
    icon: {
      type: String,
      default: "md-contrast",
    },
    icon2: {
      type: String,
      default: "md-contrast",
    },
    iconSize: {
      type: [Number, String],
      default: 26,
    },
    iconColor: {
      type: String,
      default: "#478ef9",
    },
    width: {
      type: String,
      default: "26px",
    },
    height: {
      type: String,
      default: "26px",
    },
    prefix: String,
    suffix: String,
    endVal: null,
    endVal2: null,
    decimalPlaces: {
      type: Number,
      default: 0,
    },
    duration: {
      type: Number,
      default: 2,
    },
    delay: {
      type: Number,
      default: 0,
    },
    options: {
      type: Object,
      default: () => {
        return {
          startVal: 0,
          useEasing: true,
          useGrouping: true,
          separator: ",",
          decimal: ".",
        };
      },
    },
    countColor: {
      type: String,
      default: "#3f4255",
    },
    countSize: {
      type: String,
      default: "24px",
    },
    countWeight: {
      type: Number,
      default: 600,
    },
    tagTitle:{
      type: String,
      default: "实时",
    },
    topTitle: {
      type: String,
      default: "默认标题",
    },
    title: String,
    title2: String,
    titleColor: {
      type: String,
      default: "#b5b5c5",
    },
    titleSize: {
      type: String,
      default: "12px",
    },
    titleWeight: {
      type: Number,
      default: 500,
    },
  },
};
</script>
<style lang="less" scoped>
.card-content {
  padding: 26px 30px;
}
.tagTitle{
  background: #1f1f1f;
  padding: 0px 8px;
  border-radius: 5px;
  color:#fff;
}
.title-box{
  width: 100%;
  display: flex;
  justify-content: space-between;
}
.card1 {
  background-position: right top;
  background-size: 30% auto;
  background-repeat: no-repeat;
  .card-body {
    display: flex;
    flex-direction: column;
    height: 102px;
    justify-content: space-between;
    align-items: flex-start;
  }
}
</style>


