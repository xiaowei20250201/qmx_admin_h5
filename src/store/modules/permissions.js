// 设置按钮权限集合
const permissions = {
  state: {
    permTypes: [], // 权限集合，只拿当前页面的权限按钮的集合
  },
  mutations: {
    setPermTypes(state, v) {
      state.permTypes = v;
    },
  },
};

export default permissions;
