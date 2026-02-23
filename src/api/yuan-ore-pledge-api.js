// 获取用户数据 多条件
import { getRequest, postRequest } from "@/libs/axios";

// 查询原矿石质押产品
export const getPledgeList = (params) => {
  return getRequest("/user/getByCondition", params);
};
// 添加原矿石质押产品
export const addPledgeProduct = (params) => {
  return postRequest("/user/getByCondition", params);
};
// 编辑原矿石质押产品
export const editPledgeProduct = (params) => {
  return postRequest("/user/getByCondition", params);
};
// 删除原矿石质押产品
export const deletePledgeProduct = (params) => {
  return postRequest("/user/getByCondition", params);
};
