// 统一请求路径前缀在libs/axios.js中修改
import {
  getRequest,
  postRequest,
  putRequest,
  getNoAuthRequest,
  postNoAuthRequest,
  postBodyRequest,
} from "@/libs/axios";

// 获取用户数据 多条件
export const getMemberList = (params) => {
  return postBodyRequest("/member-info/queryAll", params);
};
// 添加用户
export const addMember = (params) => {
  return postBodyRequest("/member-info/saveOrUpdate", params);
};
// 批量添加拖账号
export const batchInsert = (params) => {
  return postBodyRequest("/member-info/batchInsert", params);
};
// 编辑用户
export const editMember = (params) => {
  return postBodyRequest("/member-info/saveOrUpdate", params);
};
// 批量冻结和启用
export const freezeMembers = (params) => {
  return postBodyRequest(`/member-info/freezeMembers`, params);
};
// 冻结和启用
export const freezeMembersById = (params) => {
  return postBodyRequest(`/member-info/freezeMembersById`, params);
};
// 删除用户
export const deleteMember = (params) => {
  return postBodyRequest("/member-info/deleteMeminfo", params);
};
// 解除限制
export const liftRestriction = (params) => {
    return postBodyRequest("/member-info/jcLimit", params);
};
// 重置实名
export const removeRealName = (params) => {
  return postBodyRequest("/member-info/resetCertified", params);
};
// 清除登陆限制
export const jcLoginLimnit = (params) => {
  return postBodyRequest("/member-info/jcLoginLimnit", params);
};
// 清除支付限制
export const jcPayLimnit = (params) => {
  return postBodyRequest("/member-info/jcPayLimnit", params);
};
// 修改实名认证
export const updateCertified = (params) => {
  return postBodyRequest("/member-info/updateCertified", params);
};
// 修改实名认证
export const updatePhone = (params) => {
  return postBodyRequest("/member-info/updatePhone", params);
};
// 新增实名认证
export const authenticationSave = (params) => {
    return postBodyRequest("/member/authentication/save", params);
};
// 批量冻结和启用
export const adjustCooperativeEquityLevel = (params) => {
  return postBodyRequest(`/member-info/adjustCooperativeEquityLevel`, params);
};
// 邀请和关闭要求
export const inviteMembersClose = (params) => {
  return postBodyRequest(`/member-info/closeInvites`, params);
};
export const inviteMembersOpen = (params) => {
  return postBodyRequest(`/member-info/openInvites`, params);
};
// 注销用户
export const logoutUser = (params) => {
  return postBodyRequest("/member-info/logout", params);
};
/*************************************** 身份认证管理***********************************************************/
// 身份审核列表
export const memberAuthenticationList = (params) => {
  return postBodyRequest(`/member/authentication/page`, params);
};
// 审核
export const memberAuthenticationReview = (params) => {
  return postBodyRequest(`/member/authentication/review`, params);
};
// 删除实名认证
export const memberAuthenticationRemove = (params) => {
  return postBodyRequest(`/member/authentication/remove`, params);
};
/**********************会员钱包地址管理**************************/
export const walletAddressList = (params) => {
  return postBodyRequest("/member/wallet/address/find", params);
};
// 编辑钱包地址
export const walletAddressEdit = (params) => {
  return postBodyRequest("/member/wallet/address/edit", params);
};
// 删除钱包地址
export const walletAddressDel = (params) => {
  return postBodyRequest("/member/wallet/address/del", params);
};

/**********************用户活动中奖记录**************************/
export const userActiveLotteryRecord = (params) => {
  return postBodyRequest("/award/log/findAwardLog", params);
};
/**********************用户签到日志**************************/
export const findByMemberSignLogList = (params) => {
  return postBodyRequest("/memberSign/findByMemberSign", params);
};
/**********************会员VIP等级升级记录**************************/
export const userVipUpgradeRecord = (params) => {
  return postBodyRequest("/level/up/findRecords", params);
};
/**********************会员短信记录**************************/
export const userSmsVerifyCodeRecord = (params) => {
  return postBodyRequest("/smsVerifyCode/findAll", params);
};
/**********************分页查询所有合作权益等级记录**************************/
export const cooperativeEquityLevelRecords = (params) => {
  return postBodyRequest("/cooperativeEquityLevelRecords/queryAll", params);
};
/********************** 会员意见反馈**************************/
export const userFeedBack = (params) => {
  return postBodyRequest("/memberFeedback/getMemberAllBalance", params);
};
/**********************用户获取启明星卡片奖励记录列表**************************/
export const userStarCardAwardRecords = (params) => {
  return postBodyRequest("/card/award/record/list", params);
};
/******************************** 会员IP白名单 ******************************************************************/
export const userIpBlackConfigList = (params) => {
  return postBodyRequest("/sys/ip/black/list", params);
};
export const userIpBlackConfigAddEdit = (params) => {
  return postBodyRequest("/sys/ip/black/saveOrUpdate", params);
};
export const userIpBlackConfigDel = (params) => {
  return postBodyRequest("/sys/ip/black/remove", params);
};
/********************** 客户端 登录日志**************************/
export const userLoginLog = (params) => {
  return postBodyRequest("/login/log/page", params);
};
/******************************** 支付回调IP白名单 ******************************************************************/
export const payIpBlackConfigList = (params) => {
  return postBodyRequest("/call/black/ip/list", params);
};
export const payIpBlackConfigAddEdit = (params) => {
  return postBodyRequest("/call/black/ip/saveOrUpdate", params);
};
export const payIpBlackConfigDel = (params) => {
  return postBodyRequest("/call/black/ip/remove", params);
};
