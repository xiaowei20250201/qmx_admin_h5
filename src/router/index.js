import Vue from "vue";
import ViewUI from "view-design";
import Util from "@libs/util";
import VueRouter from "vue-router";
import Cookies from "js-cookie";
import { routers } from "./router";
import store from "@/store/index";
import { isNewVersion } from "@/libs/versionUpdate";

Vue.use(VueRouter);

// 路由配置
const RouterConfig = {
  mode: "hash",
  routes: routers,
};

export const router = new VueRouter(RouterConfig);

router.beforeEach((to, from, next) => {
  // 判断当前代码版本是否与服务器中代码版本一致，如不一致则刷新页面获取最新
  const vm = router.app; // 获取 Vue 实例
  proceedWithRoute(to, from, next);
  // isNewVersion(vm)
  //   .then(() => {
  //     console.log("版本检查通过，继续路由");
  //     // 执行后续路由逻辑
  //     proceedWithRoute(to, from, next);
  //   })
  //   .catch((error) => {
  //     console.error("版本检查失败:", error);
  //     // 这里可以选择直接继续路由或者进行其他处理
  //     next();
  //   });
});

// 提取出路由逻辑到单独的方法
const proceedWithRoute = (to, from, next) => {
  console.log("Route to name:", to.name);
  store.commit("setPermTypes", to.meta.permTypes);
  ViewUI.LoadingBar.start();
  Util.title(to.meta.title);

  var name = to.name;
  if (Cookies.get("locking") == "1" && name !== "locking") {
    next({ replace: true, name: "locking" });
  } else if (Cookies.get("locking") == "0" && name == "locking") {
    next(false);
  } else {
    var whiteList =
      name != "login" &&
      name != "regist" &&
      name != "regist-result" &&
      name != "authorize";
    if (!Cookies.get("userInfo") && whiteList) {
      next({ name: "login" });
    } else if (Cookies.get("userInfo") && name == "login") {
      Util.title();
      next({ name: "home_index" });
    } else {
      Util.toDefaultPage([...routers], name, router, next);
    }
  }
};

router.afterEach((to) => {
    Util.openNewPage(router.app, to.name, to.params, to.query);
    ViewUI.LoadingBar.finish();
    window.scrollTo(0, 0);

    let name = '管理员';
    try {
        const data = JSON.parse(localStorage.getItem("userInfo"));
        name = data.nickname || data.username || "管理员";
    } catch (e) {
        console.log("解析错误")
    }
    if (router.app.$updateWatermark) {
        router.app.$updateWatermark(`${name}，请勿泄露，${new Date().toLocaleString()}`);
    }
});
