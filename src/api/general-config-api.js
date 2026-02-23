// 通用配置
// 获取用户数据 多条件
import {getRequest, postBodyRequest, postRequest} from "@/libs/axios";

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


// 获取启明星卡配置
export const getStarCardList = (params) => {
  return postBodyRequest("/card/config/queryAll", params);
};
// 添加启明星卡
export const addStarCard = (params) => {
  return postBodyRequest("/card/config/save", params);
};
// 编辑启明星卡
export const editStarCard = (params) => {
  return postBodyRequest("/card/config/update", params);
};
// 删除启明星卡
export const deleteStarCard = (params) => {
  return getRequest("/card/config/delete", params);
};


// 获取启明星任务配置
export const getStarTaskList = (params) => {
  return postBodyRequest("/card/accumulated/rewards/queryAll", params);
};
// 添加启明星任务配置
export const addStarTask = (params) => {
  return postBodyRequest("/card/accumulated/rewards/save", params);
};
// 编辑启明星任务配置
export const editStarTask = (params) => {
  return postBodyRequest("/card/accumulated/rewards/update", params);
};
// 删除启明星任务配置
export const deleteStarTask = (params) => {
  return getRequest("/card/accumulated/rewards/delete", params);
};

// 获取启明星卡任务配置
export const getStarCardTaskList = (params) => {
  return postBodyRequest("/card/task/config/queryAll", params);
};
// 添加启明星卡任务配置
export const addStarCardTask = (params) => {
  return postBodyRequest("/card/task/config/save", params);
};
// 编辑启明星卡任务配置
export const editStarCardTask = (params) => {
  return postBodyRequest("/card/task/config/update", params);
};
// 删除启明星卡任务配置
export const deleteStarCardTask = (params) => {
  return getRequest("/card/task/config/delete", params);
};