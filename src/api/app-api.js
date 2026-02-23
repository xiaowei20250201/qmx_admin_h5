// 统一请求路径前缀在libs/axios.js中修改
import { getRequest, postBodyRequest, postBodyRequestBlob } from "@/libs/axios";

/******************************** 公告管理 ******************************************************************/
// 获取公告配置
export const getNoticeConfigs = (params) => {
  return postBodyRequest("/notice/config/getNoticeConfigs", params);
};
// 新增公告
export const noticeSave = (params) => {
  return postBodyRequest("/notice/config/save", params);
};
// 修改公告
export const noticeUpdate = (params) => {
  return postBodyRequest("/notice/config/update", params);
};
// 删除公告
export const noticeDelete = (params) => {
  return getRequest("/notice/config/delete", params);
};
// 获取所有公告
export const getNoticeAllList = (params) => {
  return postBodyRequest("/notice/config/getNoticeConfigAll", params);
};
/******************************** 抽奖奖品配置 ******************************************************************/
export const lotteryConfigQueryAll = (params) => {
  return postBodyRequest("/award/config/queryAll", params);
};
// 新增
export const lotteryConfigAdd = (params) => {
  return postBodyRequest("/award/config/save", params);
};
// 编辑
export const lotteryConfigEdit = (params) => {
  return postBodyRequest("/award/config/update", params);
};
// 删除
export const lotteryConfigDelete = (params) => {
  return getRequest("/award/config/delete", params);
};
// 增加奖品数量
export const lotteryAddNum = (params) => {
  return postBodyRequest("/award/config/addAwardCount", params);
};
//中奖记录
export const lotteryWinningConfigRecord = (params) => {
  return postBodyRequest("/award/config/queryAwardConfigLog", params);
};
/******************************** Banner管理 ******************************************************************/
export const bannerConfigQueryAll = (params) => {
  return postBodyRequest("/banner/config/queryAll", params);
};
export const updateConfigupdate = (params) => {
  return postBodyRequest("/banner/config/update", params);
};
export const bannerConfigSave = (params) => {
  return postBodyRequest("/banner/config/save", params);
};
export const bannerConfigDelete = (params) => {
  return getRequest("/banner/config/delete", params);
};
/******************************** VIP等级配置 ******************************************************************/
export const getLevelConfig = (params) => {
  return postBodyRequest("/level/getLevelConfig", params);
};
export const levelConfigAdd = (params) => {
  return postBodyRequest("/level/update", params);
};
/******************************** VIP等级宝箱次数配置 ******************************************************************/
export const getLevelBoxConfig = (params) => {
  return postBodyRequest("/activityBoxRuleConfig/getBoxRuleConfig", params);
};
export const levelBoxConfigEdit = (params) => {
  return postBodyRequest("/activityBoxRuleConfig/update", params);
};
/******************************** VIP等级宝箱配置 ******************************************************************/
export const getLevelBoxAwardConfig = (params) => {
  return postBodyRequest("/activityBoxRuleConfig/findByActivityId", params);
};
export const levelBoxAwardEdit = (params) => {
  return postBodyRequest("/activityBoxRuleConfig/updateBoxConfig", params);
};
export const levelBoxAwardAdd = (params) => {
  return postBodyRequest("/activityBoxRuleConfig/saveBoxConfig", params);
};
export const levelBoxAwardDel = (params) => {
  return postBodyRequest("/activityBoxRuleConfig/deleteBoxConfig", params);
};
// 根据宝箱查询奖品
export const getLotteryListConfig = (params) => {
  return postBodyRequest("/box/specify-award/boxAwardConfig", params);
};
// 指定会员发放奖励
export const specifyAwardList = (params) => {
  return postBodyRequest("/box/specify-award/findAll", params);
};
export const specifyAwardEdit = (params) => {
  return postBodyRequest("/box/specify-award/update", params);
};
export const specifyAwardAdd = (params) => {
  return postBodyRequest("/box/specify-award/save", params);
};
export const specifyAwardDel = (params) => {
  return postBodyRequest("/box/specify-award/delete", params);
};
/******************************** 每日任务配置 ******************************************************************/
export const getTaskConfigByPage = (params) => {
  return postBodyRequest("/taskConfig/getTaskConfigByPage", params);
};
export const saveTaskConfig = (params) => {
  return postBodyRequest("/taskConfig/saveTaskConfig", params);
};
export const updateBoxConfig = (params) => {
  return postBodyRequest("/taskConfig/updateBoxConfig", params);
};
/******************************** 查询所有系统配置 ******************************************************************/
export const getSysConfig = (params) => {
  return getRequest("/sys/config", params);
};
export const sysConfigEdit = (params) => {
  return postBodyRequest("/sys/config/edit", params);
};
/******************************** 获取奖励配置 option 接口 ******************************************************************/
export const getActivityAwardConfigsList = (params) => {
  return postBodyRequest("/award/config/getActivityAwardConfigs", params);
};
/******************************** 获取签到奖励配置 接口 ******************************************************************/
export const findBySignAwardConfigList = (params) => {
  return postBodyRequest("/signAwardConfig/findBySignAwardConfig", params);
};
export const saveSignAwardConfigAdd = (params) => {
  return postBodyRequest("/signAwardConfig/saveSignAwardConfig", params);
};
export const saveSignAwardConfigEdit = (params) => {
  return postBodyRequest("/signAwardConfig/updateSignAwardConfig", params);
};
/******************************** 合作奖励配置 接口 ******************************************************************/
export const findCooperativeEquityLevelConfig = (params) => {
  return postBodyRequest("/cooperativeEquityLevelConfig/queryAll", params);
};
export const cooperativeEquityLevelConfigAdd = (params) => {
  return postBodyRequest("/cooperativeEquityLevelConfig/save", params);
};
export const cooperativeEquityLevelConfigEdit = (params) => {
  return postBodyRequest("/cooperativeEquityLevelConfig/update", params);
};
// 根据层级查询金额
export const findCooperativeConfig = (params) => {
  return postBodyRequest("/member-info/cooperativeEquityLevelAmount", params);
};
/******************************** 获取彩蛋配置 接口 ******************************************************************/
export const getActivityEggConfig = (params) => {
  return postBodyRequest("/activityEggConfig/getActivityEggConfig", params);
};
export const updateActivityEggConfig = (params) => {
  return postBodyRequest("/activityEggConfig/updateActivityEggConfig", params);
};
/******************************** App 版本管理 接口 ******************************************************************/
export const getVersionList = (params) => {
  return postBodyRequest("/version/list", params);
};
export const versionEdit = (params) => {
  return postBodyRequest("/version/edit", params);
};
export const versionAdd = (params) => {
  return postBodyRequest("/version/add", params);
};
export const versionDelete = (params) => {
  return postBodyRequest("/version/del", params);
};
/******************************** 累计收益子类型配置 接口 ******************************************************************/
export const incomeTransactionTypeConfig = (params) => {
  return postBodyRequest("/incomeTransactionTypeConfig/queryAll", params);
};
export const incomeTransactionTypeAdd = (params) => {
  return postBodyRequest("/incomeTransactionTypeConfig/save", params);
};
export const incomeTransactionTypeDel = (params) => {
  return postBodyRequest("/incomeTransactionTypeConfig/delete", params);
};
/******************************** 统计 接口 ******************************************************************/
export const statisticsApi = (params) => {
  return postBodyRequest("/console/statistics", params);
};
export const statisticsRegisterUserApi = (params) => {
  return postBodyRequest("/console/memberRegStatistics", params);
};
/******************************** 客服常见问题 ******************************************************************/
export const customerQuestionList = (params) => {
  return postBodyRequest("/questionConfig/queryAll", params);
};
// 新增 客服常见问题
export const customerQuestionAdd = (params) => {
  return postBodyRequest("/questionConfig/save", params);
};
// 编辑 客服常见问题
export const customerQuestionEdit = (params) => {
  return postBodyRequest("/questionConfig/update", params);
};
// 删除 客服常见问题
export const customerQuestionDel = (params) => {
  return postBodyRequest("/questionConfig/delete", params);
};
/******************************** 客户端开关配置 ******************************************************************/
export const clientConfigList = (params) => {
  return postBodyRequest("/SwitchConfiguration/queryAll", params);
};
export const clientConfigAdd = (params) => {
  return postBodyRequest("/SwitchConfiguration/save", params);
};
export const clientConfigEdit = (params) => {
  return postBodyRequest("/SwitchConfiguration/update", params);
};
export const clientConfigDel = (params) => {
  return postBodyRequest("/SwitchConfiguration/del", params);
};
/******************************** 说明配置 ******************************************************************/
export const getTaskConfigByPageList = (params) => {
  return postBodyRequest("/captionConfig/getTaskConfigByPage", params);
};
export const taskConfigEdit = (params) => {
  return postBodyRequest("/captionConfig/update", params);
};
export const taskConfigAdd = (params) => {
  return postBodyRequest("/captionConfig/save", params);
};
/******************************** 导出报表 ******************************************************************/
export const exportAllPort = (params) => {
  return postBodyRequestBlob("/console/performanceDownload", params);
};
/******************************** 获取助理号配置 ******************************************************************/
export const salesmanConfigList = (params) => {
  return postBodyRequest("/salesmanConfig/list", params);
};
export const salesmanConfigAdd = (params) => {
  return postBodyRequest("/salesmanConfig/save", params);
};
export const salesmanConfigUpdate = (params) => {
  return postBodyRequest("/salesmanConfig/update", params);
};
export const salesmanConfigDel = (params) => {
  return postBodyRequest("/salesmanConfig/delete", params);
};
/******************************** 落地页配置 ******************************************************************/
export const downLoadConfig = (params) => {
  return getRequest("/version/download", params);
};
export const downLoadConfigEdit = (params) => {
  return postBodyRequest("/version/download/update", params);
};