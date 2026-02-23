<template>
  <div class="visit">
    <div style="width: 100%; min-height: 370px; background: #bfbfbf; padding: 10px 10px 10px 10px; border-radius: 15px">
      <div slot="title"  style="background: #1f1f1f; padding: 5px 10px; border-radius: 10px; display: flex; justify-content: space-between; align-items: center;">
        <p class="card-title" style="color: #fff; font-size: 14px">
          <Icon type="md-person-add" style="margin-right: 5px;" />
          <span>注册用户数</span>
          <Icon
              type="md-refresh"
              size="18"
              style="margin-left: 5px; cursor: pointer;"
              @click="rest"
          />
        </p>
        <div slot="extra">
          <DatePicker
              :editable="false"
              v-model="selectDate"
              :options="options"
              type="daterange"
              placeholder="选择日期范围"
              style="width: 200px"
              @on-change="selectDateRange"
              :clearable="false"
          ></DatePicker>
        </div>
      </div>
      <div style="height: 260px">
        <apexchart
            ref="chart"
            type="line"
            height="250"
            :options="chartOptions"
            :series="series"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { shortcuts } from "@/libs/shortcuts";
import { statisticsRegisterUserApi } from "@/api/app-api";
import { getByDate } from "@/libs/util";
var zh = require("@libs/zh.json");

export default {
  name: "visitVolumeRegister",
  data() {
    return {
      times: 20000,
      timer: null,
      selectDate: [getByDate()[0], getByDate()[1]],
      search: {
        timeStart: getByDate()[0],
        timeEnd: getByDate()[1],
      },
      options: { shortcuts: shortcuts },
      series: [
        { name: "注册用户", type: "column", data: [] },
        { name: "趋势", type: "line", data: [] },
      ],
      chartOptions: {
        colors: ["#2e74f3", "#ec08a4"],
        chart: {
          toolbar: { show: false },
          zoom: { enabled: false },
          locales: [zh],
          defaultLocale: "zh",
        },
        stroke: {
          width: [0, 3], // 柱子0，折线3
          curve: "smooth",
        },
        plotOptions: {
          bar: {
            columnWidth: "50%",
            borderRadius: 4,
          },
        },
        xaxis: {
          type: "datetime",
          categories: [],
          labels: {
            datetimeFormatter: {
              year: "yyyy年",
              month: "yyyy年MMM",
              day: "MM月dd日",
            },
            style: {
              colors: "#111",
              fontSize: "14px",
              fontFamily: "Arial, sans-serif",
            },
          },
        },
        yaxis: {
          min: 0,
          forceNiceScale: true,
          labels: {
            style: {
              colors: "#111",
              fontSize: "14px",
              fontFamily: "Arial, sans-serif",
            },
          },
          title: {
            text: "注册人数",
            style: { fontSize: "14px", fontWeight: "bold" },
          },
        },
        legend: {
          show: true,
          position: "top",
          horizontalAlign: "left",
        },
        dataLabels: {
          enabled: true,
          enabledOnSeries: [0], // 只显示柱子的数据标签
          style: {
            colors: ["#000"],
            fontSize: "12px",
            fontFamily: "Arial, sans-serif",
            fontWeight: "bold",
          },
          formatter: function (val) {
            return val;
          },
        },
        tooltip: {
          enabled: true,
          x: { show: true, format: "MM月dd日" },
          theme: "dark",
          style: {
            fontSize: "12px",
            fontFamily: "Arial, sans-serif",
          },
        },
      },
    };
  },
  methods: {
    async init() {
      this.series = [
        { name: "注册用户", type: "column", data: [0] },
        { name: "趋势", type: "line", data: [0] },
      ];
      this.chartOptions.xaxis.categories = [1725892578948];

      try {
        const res = await statisticsRegisterUserApi(this.search);

        if (res.code === 200 && res.result && res.result.length) {
          // 提取注册数量和日期时间戳
          const registerNum = res.result.map((item) => item.registerNum);
          const registerTime = res.result.map((item) =>
              new Date(item.date).getTime()
          );

          this.series = [
            { name: "注册用户", type: "column", data: registerNum },
            { name: "趋势", type: "line", data: registerNum },
          ];

          this.chartOptions.xaxis.categories = registerTime;

          this.$nextTick(() => {
            this.$refs.chart.updateSeries(this.series);
            this.$refs.chart.updateOptions(this.chartOptions);
          });
        } else {
          this.series = [
            { name: "注册用户", type: "column", data: [] },
            { name: "趋势", type: "line", data: [] },
          ];
          this.chartOptions.xaxis.categories = [];
        }
      } catch (e) {
        console.error(e);
        this.series = [
          { name: "注册用户", type: "column", data: [] },
          { name: "趋势", type: "line", data: [] },
        ];
        this.chartOptions.xaxis.categories = [];
      }
    },
    selectDateRange(v) {
      if (v) {
        this.search.timeStart = v[0] ? v[0] + " 00:00:00" : null;
        this.search.timeEnd = v[1] ? v[1] + " 23:59:59" : null;
      }
      this.init();
    },
    rest() {
      this.selectDate = [getByDate()[0], getByDate()[1]];
      this.search.timeStart = getByDate()[0];
      this.search.timeEnd = getByDate()[1];
      this.init();
      this.$Message.success("刷新成功");
    },
  },
  mounted() {
    this.init();
  },
};
</script>

<style lang="less">
.visit {
  .ivu-card-head {
    border-bottom: none !important;
  }
}
</style>
