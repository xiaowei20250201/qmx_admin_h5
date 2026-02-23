import axios from "axios";
import { Message } from "view-design";

export const isNewVersion = (context) => {
  return new Promise((resolve, reject) => {
    let url = `//${
      window.location.host
    }/version.json?t=${new Date().getTime()}`;

    console.log("检测版本的 URL:", url);

    axios
      .get(url, {
        headers: {
          "Cache-Control": "no-cache",
        },
      })
      .then((res) => {
        console.log("版本检测响应:", res.data);
        if (res.data && res.data.version) {
          let vueVersion = res.data.version;
          let localVueVersion = localStorage.getItem("vueVersion");
          if (localVueVersion && localVueVersion !== vueVersion) {
            localStorage.setItem("vueVersion", vueVersion);
            context.$Modal.warning({
              title: "温馨提示",
              content: `检测到新的版本:${vueVersion}，请刷新页面以更新内容！`,
              okText: " 立即刷新",
              onOk: () => {
                window.location.reload();
              },
              onCancel: () => {
                window.location.reload();
              },
            });
            reject("版本更新，页面将重新加载");
          } else {
            localStorage.setItem("vueVersion", vueVersion);
            resolve(); // 继续执行
          }
        } else {
          reject("版本信息缺失");
        }
      })
      .catch((err) => {
        console.error("版本检测失败:", err);
        Message.error("版本检测失败，请重试");
        reject(err); // reject 以指示失败
      });
  });
};
