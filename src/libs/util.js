import axios from "axios";
import { getMenuList } from "@/api/index";
import lazyLoading from "./lazyLoading.js";
import Cookies from "js-cookie";

import "viewerjs/dist/viewer.css";
import Viewer from "viewerjs";

let util = {};

util.title = function (title) {
  title = title || "启明星 管理系统";
  window.document.title = title;
};

util.inOf = function (arr, targetArr) {
  let res = true;
  arr.forEach((item) => {
    if (targetArr.indexOf(item) < 0) {
      res = false;
    }
  });
  return res;
};

util.oneOf = function (ele, targetArr) {
  if (targetArr.indexOf(ele) >= 0) {
    return true;
  } else {
    return false;
  }
};

util.getRouterObjByName = function (routers, name) {
  if (!name || !routers || !routers.length) {
    return null;
  }
  // debugger;
  let routerObj = null;
  for (let item of routers) {
    if (item.name == name) {
      return item;
    }
    routerObj = util.getRouterObjByName(item.children, name);
    if (routerObj) {
      return routerObj;
    }
  }
  return null;
};

util.handleTitle = function (vm, item) {
  if (typeof item.title == "object") {
    return vm.$t(item.title.i18n);
  } else {
    return item.title;
  }
};

util.setCurrentPath = function (vm, name) {
  let title = "";
  let isOtherRouter = false;
  vm.$store.state.app.routers.forEach((item) => {
    if (item.children.length == 1) {
      if (item.children[0].name == name) {
        title = util.handleTitle(vm, item);
        if (item.name == "otherRouter") {
          isOtherRouter = true;
        }
      }
    } else {
      item.children.forEach((child) => {
        if (child.name == name) {
          title = util.handleTitle(vm, child);
          if (item.name == "otherRouter") {
            isOtherRouter = true;
          }
        }
      });
    }
  });
  let currentPathArr = [];
  if (name == "home_index") {
    currentPathArr = [
      {
        title: util.handleTitle(
          vm,
          util.getRouterObjByName(vm.$store.state.app.routers, "home_index")
        ),
        path: "",
        name: "home_index",
      },
    ];
  } else if (
    (name.indexOf("_index") >= 0 || isOtherRouter) &&
    name !== "home_index"
  ) {
    currentPathArr = [
      {
        title: util.handleTitle(
          vm,
          util.getRouterObjByName(vm.$store.state.app.routers, "home_index")
        ),
        path: "/home",
        name: "home_index",
      },
      {
        title: title,
        path: "",
        name: name,
      },
    ];
  } else {
    let currentPathObj = vm.$store.state.app.routers.filter((item) => {
      if (item.children.length <= 1) {
        return item.children[0].name == name;
      } else {
        let i = 0;
        let childArr = item.children;
        let len = childArr.length;
        while (i < len) {
          if (childArr[i].name == name) {
            return true;
          }
          i++;
        }
        return false;
      }
    })[0];
    if (currentPathObj.children.length <= 1 && currentPathObj.name == "home") {
      currentPathArr = [
        {
          title: "首页",
          path: "",
          name: "home_index",
        },
      ];
    } else if (
      currentPathObj.children.length <= 1 &&
      currentPathObj.name !== "home"
    ) {
      currentPathArr = [
        {
          title: "首页",
          path: "/home",
          name: "home_index",
        },
        {
          title: currentPathObj.title,
          path: "",
          name: name,
        },
      ];
    } else {
      let childObj = currentPathObj.children.filter((child) => {
        return child.name == name;
      })[0];
      currentPathArr = [
        {
          title: "首页",
          path: "/home",
          name: "home_index",
        },
        {
          title: currentPathObj.title,
          path: "",
          name: currentPathObj.name,
        },
        {
          title: childObj.title,
          path: currentPathObj.path + "/" + childObj.path,
          name: name,
        },
      ];
    }
  }
  vm.$store.commit("setCurrentPath", currentPathArr);

  return currentPathArr;
};

util.openNewPage = function (vm, name, argu, query) {
  if (!vm.$store) {
    return;
  }
  let pageOpenedList = vm.$store.state.app.pageOpenedList;
  let openedPageLen = pageOpenedList.length;
  let i = 0;
  let tagHasOpened = false;
  while (i < openedPageLen) {
    if (name == pageOpenedList[i].name) {
      // 页面已经打开
      vm.$store.commit("pageOpenedList", {
        index: i,
        argu: argu,
        query: query,
      });
      tagHasOpened = true;
      break;
    }
    i++;
  }
  if (!tagHasOpened) {
    let tag = vm.$store.state.app.tagsList.filter((item) => {
      if (item.children) {
        return name == item.children[0].name;
      } else {
        return name == item.name;
      }
    });
    tag = tag[0];
    if (tag) {
      tag = tag.children ? tag.children[0] : tag;
      if (argu) {
        tag.argu = argu;
      }
      if (query) {
        tag.query = query;
      }
      vm.$store.commit("increateTag", tag);
    }
  }
  vm.$store.commit("setCurrentPageName", name);
};

util.toDefaultPage = function (routers, name, route, next) {
  let len = routers.length;
  let i = 0;
  let handled = false; // 标志位

  while (i < len) {
    // 检查是否匹配并且有子路由
    if (
      routers[i].name === name &&
      routers[i].children &&
      routers[i].redirect === undefined
    ) {
      // 使用 `push` 方法进行导航
      route.push({
        name: routers[i].children[0].name,
      });
      handled = true; // 设置标志位，表示已处理
      break;
    }
    i++;
  }

  // 如果没有处理过，则正常执行
  if (!handled) {
    next();
  }
};

util.fullscreenEvent = function (vm) {
  vm.$store.commit("initCachepage");
};

util.initRouter = function (vm) {
  const constRoutes = [];
  const otherRoutes = [];

  // 404路由需要和动态路由一起加载
  const otherRouter = [
    {
      path: "/*",
      name: "error-404",
      meta: {
        title: "404-页面不存在",
      },
      component: "@/views/main-components/error-page/404",
    },
  ];
  // 判断用户是否登录
  let userInfo = Cookies.get("userInfo");
  if (!userInfo) {
    // 未登录
    return;
  }
  if (!vm.$store.state.app.added) {
    vm.$Loading.start();
    // 第一次加载 读取数据
    let accessToken = window.localStorage.getItem("accessToken");
    // 加载菜单
    axios
      .get(getMenuList, { headers: { accessToken: accessToken } })
      .then((res) => {
        vm.$Loading.finish();
        let menuData = res.result;
        if (!menuData) {
          return;
        }
        util.initAllMenuData(constRoutes, menuData);
        util.initRouterNode(otherRoutes, otherRouter);
        // 添加所有主界面路由
        vm.$store.commit(
          "updateAppRouter",
          constRoutes.filter((item) => item.children.length > 0)
        );
        // 添加全局路由
        vm.$store.commit("updateDefaultRouter", otherRoutes);
        // 添加菜单路由
        util.initMenuData(vm, menuData);
        // 缓存数据 修改加载标识
        window.localStorage.setItem("menuData", JSON.stringify(menuData));
        vm.$store.commit("setAdded", true);
      });
  } else {
    // 读取缓存数据
    let data = window.localStorage.getItem("menuData");
    if (!data) {
      vm.$store.commit("setAdded", false);
      return;
    }
    let menuData = JSON.parse(data);
    // 添加菜单路由
    util.initMenuData(vm, menuData);
  }
};

// 添加所有顶部导航栏下的菜单路由
util.initAllMenuData = function (constRoutes, data) {
  let allMenuData = [];
  data.forEach((e) => {
    if (e.type == -1) {
      e.children.forEach((item) => {
        allMenuData.push(item);
      });
    }
  });
  util.initRouterNode(constRoutes, allMenuData);
};

// 生成菜单格式数据
util.initMenuData = function (vm, data) {
  const menuRoutes = [];
  let menuData = data;
  // 顶部菜单
  let navList = [];
  menuData.forEach((e) => {
    let nav = {
      name: e.name,
      title: e.title,
      icon: e.icon,
      isMenu: e.isMenu,
      url: e.url,
      description: e.description,
      component: e.component,
    };
    navList.push(nav);
  });
  if (navList.length < 1) {
    return;
  }
  // 存入vuex
  vm.$store.commit("setNavList", navList);
  let currNav = window.localStorage.getItem("currNav");
  if (currNav) {
    // 读取缓存title
    for (var item of navList) {
      if (item.name == currNav) {
        vm.$store.commit("setCurrNavTitle", item.title);
        break;
      }
    }
  } else {
    // 默认第一个
    currNav = navList[0].name;
    vm.$store.commit("setCurrNavTitle", navList[0].title);
  }
  vm.$store.commit("setCurrNav", currNav);
  for (var item of menuData) {
    if (item.name == currNav) {
      // 过滤
      menuData = item.children;
      break;
    }
  }
  util.initRouterNode(menuRoutes, menuData);
  // 刷新界面菜单
  vm.$store.commit(
    "updateMenulist",
    menuRoutes.filter((item) => item.children.length > 0)
  );

  let tagsList = [];
  vm.$store.state.app.routers.map((item) => {
    if (item.children.length <= 1) {
      tagsList.push(item.children[0]);
    } else {
      tagsList.push(...item.children);
    }
  });
  vm.$store.commit("setTagsList", tagsList);
};

// 生成路由节点
util.initRouterNode = function (routers, data) {
  for (var item of data) {
    let menu = Object.assign({}, item);
    // menu.component = import(`@/views/${menu.component}.vue`);
    menu.component = lazyLoading(menu.component);

    if (item.children && item.children.length > 0) {
      menu.children = [];
      util.initRouterNode(menu.children, item.children);
    }

    let meta = {};
    // 给页面添加权限、标题、第三方网页链接
    meta.permTypes = menu.permTypes ? menu.permTypes : null;
    meta.title = menu.title ? menu.title + " - 启明星 管理系统" : null;
    meta.url = menu.url ? menu.url : null;
    menu.meta = meta;

    routers.push(menu);
  }
};

// 金额格式化
export const toDecimal = function (num = 0, decimal = 2, split = ",") {
  if (!num && num !== 0) {
    return "--";
  }

  function thousandFormat(num) {
    const len = num.length;
    return len <= 3
      ? num
      : thousandFormat(num.substr(0, len - 3)) + split + num.substr(len - 3, 3);
  }

  if (isFinite(num)) {
    let isNegative = num < 0; // Check if the number is negative
    num = Math.abs(num); // Work with absolute value for formatting

    let res = "";
    const dotIndex = String(num).indexOf(".");
    if (dotIndex === -1) {
      // Integer
      res = thousandFormat(String(num)) + "." + "0".repeat(decimal);
    } else {
      // Non-integer
      const numStr = String(
        (
          Math.round(num * Math.pow(10, decimal)) / Math.pow(10, decimal)
        ).toFixed(decimal)
      ); // Round and fix to 2 decimal places
      const decimals = numStr.slice(dotIndex, dotIndex + decimal + 1); // Get decimal part
      res = thousandFormat(numStr.slice(0, dotIndex)) + decimals;
    }

    return isNegative ? `-${res}` : res; // Add the negative sign back if necessary
  } else {
    return "--";
  }
};

// 时间格式化
util.formatDate = function (date, fmt) {
  var currentDate = new Date(date);
  var o = {
    "M+": currentDate.getMonth() + 1, //月份
    "d+": currentDate.getDate(), //日
    "h+": currentDate.getHours(), //小时
    "m+": currentDate.getMinutes(), //分
    "s+": currentDate.getSeconds(), //秒
    "q+": Math.floor((currentDate.getMonth() + 3) / 3), //季度
    S: currentDate.getMilliseconds(), //毫秒
  };
  if (/(y+)/.test(fmt))
    fmt = fmt.replace(
      RegExp.$1,
      (currentDate.getFullYear() + "").substr(4 - RegExp.$1.length)
    );
  for (var k in o)
    if (new RegExp("(" + k + ")").test(fmt))
      fmt = fmt.replace(
        RegExp.$1,
        RegExp.$1.length == 1 ? o[k] : ("00" + o[k]).substr(("" + o[k]).length)
      );
  return fmt;
};

// 日期转换
export const formatDate = function (date) {
  if (!date) return null;
  // 创建 Date 对象
  const d = new Date(date);
  // 获取本地时间的年、月、日、小时、分钟和秒
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0"); // 月份从0开始，所以+1
  const day = String(d.getDate()).padStart(2, "0");
  const hours = String(d.getHours()).padStart(2, "0");
  const minutes = String(d.getMinutes()).padStart(2, "0");
  const seconds = String(d.getSeconds()).padStart(2, "0");

  // 返回格式化的字符串
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

export const formatDateYDM = function (date) {
  if (!date) return null;
  // 创建 Date 对象
  const d = new Date(date);
  // 获取本地时间的年、月、日、小时、分钟和秒
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0"); // 月份从0开始，所以+1
  const day = String(d.getDate()).padStart(2, "0");
  // 返回格式化的字符串
  return `${year}-${month}-${day}`;
};

// 获取当前时间的年月日
export const getCurrentDate = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}/${month}/${day}`;
};

export const validateAndFormatInput = function (value) {
  console.log(value);
  // 移除所有非数字和非小数点字符
  const validValue = value.replace(/[^0-9.]/g, "");
  // 确保只有一个小数点
  const parts = validValue.split(".");
  if (parts.length > 2) {
    return parts[0] + "." + parts.slice(1).join("");
  }
  return validValue;
};

export function convertEmptyStringsToNull(obj) {
  // 遍历对象的每一个属性
  for (const key in obj) {
    // 确保属性属于对象自身（不包括继承的属性）
    if (obj.hasOwnProperty(key)) {
      // 如果属性的值是对象类型，递归处理
      if (obj[key] !== null && typeof obj[key] === "object") {
        convertEmptyStringsToNull(obj[key]);
      }
      // 如果属性的值是空字符串，将其转换为 null
      else if (obj[key] === "") {
        obj[key] = null;
      }
    }
  }
  return obj;
}

// 获取当前时间
export function getCurrentTimeString() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0"); // 月份是从0开始的
  const day = String(now.getDate()).padStart(2, "0");

  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  // 格式化为 "YYYY-MM-DD HH:MM:SS"
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

export function ipPatternVid(value) {
  const ipPattern =
    /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)|(?:[0-9a-fA-F]{1,4}:){7}(?:[0-9a-fA-F]{1,4}|:)|(?:[0-9a-fA-F]{1,4}:){1,7}:|(?:[0-9a-fA-F]{1,4}:){1,6}:(?:[0-9a-fA-F]{1,4}|:)|(?:[0-9a-fA-F]{1,4}:){1,5}(?::[0-9a-fA-F]{1,4}){1,2}|(?:[0-9a-fA-F]{1,4}:){1,4}(?::[0-9a-fA-F]{1,4}){1,3}|(?:[0-9a-fA-F]{1,4}:){1,3}(?::[0-9a-fA-F]{1,4}){1,4}|(?:[0-9a-fA-F]{1,4}:){1,2}(?::[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(?::[0-9a-fA-F]{1,4}){1,6}|:(?::[0-9a-fA-F]{1,4}){1,7}|::(?:[0-9a-fA-F]{1,4}){0,7}|::(?:[0-9a-fA-F]{1,4}){0,6}:(?:[0-9a-fA-F]{1,4}){1,6}|::(?:[0-9a-fA-F]{1,4}){0,5}:(?:[0-9a-fA-F]{1,4}){1,7}|::(?:[0-9a-fA-F]{1,4}){0,4}:(?:[0-9a-fA-F]{1,4}){1,8}|::(?:[0-9a-fA-F]{1,4}){0,3}:(?:[0-9a-fA-F]{1,4}){1,9}|::(?:[0-9a-fA-F]{1,4}){0,2}:(?:[0-9a-fA-F]{1,4}){1,10}|::(?:[0-9a-fA-F]{1,4}){0,1}:(?:[0-9a-fA-F]{1,4}){1,11}|::(?:[0-9a-fA-F]{1,4}){0,0}:(?:[0-9a-fA-F]{1,4}){1,12})$/i;
  if (!ipPattern.test(value)) {
    return true;
  }
  return false;
}

let viewer = null;

export function viewImage(url) {
  if (viewer) {
    viewer.destroy();
  }
  // 创建一个新的 Image 对象
  let image = new Image();
  image.src = url;

  // 创建 Viewer 实例并显示
  viewer = new Viewer(image, {
    hidden() {
      if (viewer) {
        viewer.destroy();
      }
      viewer = null; // 清空引用以便于垃圾回收
    },
    hide() {
      if (viewer) {
        viewer.destroy();
      }
      viewer = null; // 清空引用以便于垃圾回收
    },
  });
  viewer.show();
}

export function getMathRandom() {
  let chars = "0123456789";
  let result = "";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function getDefaultStartDate() {
  const date = new Date();
  date.setHours(0, 0, 0, 0); // 设置为当天的开始时间
  return date;
}

export function getDefaultEndDate() {
  const date = new Date();
  date.setHours(23, 59, 59, 999); // 设置为当天的结束时间
  return date;
}

export const defaultDateRange = [
  getDefaultStartDate(), // 直接调用函数
  getDefaultEndDate(), // 直接调用函数
];

// 获取近半个月
export const getByDate = function () {
    const end = new Date(); // Today's date
    const start = new Date();
    start.setDate(end.getDate() - 15); // 15 days ago from today
    start.setHours(0, 0, 0, 0); // Set start time to the beginning of the day
    end.setHours(23, 59, 59, 999); // Set end time to the end of the day
    return [formatDate(start), formatDate(end)];
}

export default util;
