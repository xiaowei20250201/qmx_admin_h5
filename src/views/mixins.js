import util from "@/libs/util";
import { shortcuts } from "@/libs/shortcuts";

export default {
  data() {
    return {
      searchForm: {
        page: 1,
        pageSize: 10,
      },
      dataList: [],
      total: 0,
    };
  },
  methods: {
    util() {
      return util;
    },
    shortcuts() {
      return shortcuts;
    },
    dropDown() {
      if (this.drop) {
        this.dropDownContent = "展开";
        this.dropDownIcon = "ios-arrow-down";
      } else {
        this.dropDownContent = "收起";
        this.dropDownIcon = "ios-arrow-up";
      }
      this.drop = !this.drop;
    },
    handleInput(value) {
      // 使用正则表达式移除所有非数字和非小数点字符
      let validValue = value.replace(/[^0-9.]/g, "");

      // 确保只有一个小数点
      const parts = validValue.split(".");
      if (parts.length > 2) {
        validValue = parts[0] + "." + parts.slice(1).join("");
      }
      this.inputValue = validValue;
    },
  },
};
