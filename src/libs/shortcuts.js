export const shortcuts = [
  {
    text: "今日",
    value() {
      var end = new Date();
      var start = new Date();
      end.setTime(start.getTime());
      return [start, end];
    },
  },
  {
    text: "昨日",
    value() {
      var end = new Date();
      var start = new Date();
      start.setTime(start.getTime() - 3600 * 1000 * 24);
      end.setTime(end.getTime() - 3600 * 1000 * 24);
      return [start, end];
    },
  },
  {
    text: "本周",
    value() {
      var now = new Date(); // 当前日期
      var nowDayOfWeek = now.getDay(); // 今天本周的第几天
      var nowDay = now.getDate(); // 当前日
      var nowMonth = now.getMonth(); // 当前月
      var day = nowDayOfWeek || 7;
      var start = new Date(now.getFullYear(), nowMonth, nowDay + 1 - day);
      var end = new Date(now.getFullYear(), nowMonth, nowDay + 7 - day);
      start.setTime(start.getTime());
      end.setTime(end.getTime());
      return [start, end];
    },
  },
  {
    text: "本月",
    value() {
      var now = new Date(); // 当前日期
      var nowYear = now.getYear(); // 当前年
      nowYear += nowYear < 2000 ? 1900 : 0;
      var nowMonth = now.getMonth(); // 当前月
      // 本月天数
      var monthStartDate = new Date(nowYear, nowMonth, 1);
      var monthEndDate = new Date(nowYear, nowMonth + 1, 1);
      var days = (monthEndDate - monthStartDate) / (1000 * 60 * 60 * 24);
      var start = new Date(nowYear, nowMonth, 1);
      var end = new Date(nowYear, nowMonth, days);
      start.setTime(start.getTime());
      end.setTime(end.getTime());
      return [start, end];
    },
  },
];

export const shortcutsDate = [
  {
    text: "今天",
    value() {
      const today = new Date();
      today.setHours(0, 0, 0, 0); // 设置为今天的开始时间
      return today;
    },
  },
  {
    text: "昨天",
    value() {
      const day1 = new Date();
      day1.setDate(day1.getDate() - 1); // 昨天
      day1.setHours(0, 0, 0, 0);
      return day1;
    },
  },
  {
    text: "2天前",
    value() {
      const day2 = new Date();
      day2.setDate(day2.getDate() - 2); // 前天
      day2.setHours(0, 0, 0, 0);
      return day2;
    },
  },
  {
    text: "3天前",
    value() {
      const day3 = new Date();
      day3.setDate(day3.getDate() - 3); // 大前天
      day3.setHours(0, 0, 0, 0);
      return day3;
    },
  },
  {
    text: "4天前",
    value() {
      const day4 = new Date();
      day4.setDate(day4.getDate() - 4);
      day4.setHours(0, 0, 0, 0);
      return day4;
    },
  },
  {
    text: "5天前",
    value() {
      const day5 = new Date();
      day5.setDate(day5.getDate() - 5);
      day5.setHours(0, 0, 0, 0);
      return day5;
    },
  },
  {
    text: "6天前",
    value() {
      const day6 = new Date();
      day6.setDate(day6.getDate() - 6);
      day6.setHours(0, 0, 0, 0);
      return day6;
    },
  },
];
