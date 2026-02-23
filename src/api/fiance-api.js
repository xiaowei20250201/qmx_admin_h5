// 统一请求路径前缀在libs/axios.js中修改
import {
  getRequest,
  postRequest,
  putRequest,
  getNoAuthRequest,
  postNoAuthRequest,
  postBodyRequest,
} from "@/libs/axios";

/**********************资金流水**************************/
export const queryTransactionAll = (params) => {
  return postBodyRequest("/fiance/transaction/record/page", params);
};
/**********************人工调整余额**************************/
export const balanceUpdate = (params) => {
  return postBodyRequest("/fiance/balance/update", params);
};

/**********************充值订单**************************/
export const rechargeOrderList = (params) => {
  return postBodyRequest("/fiance/recharge/record/page", params);
};
export const rechargeOrderReview = (params) => {
  return postBodyRequest("/fiance/recharge/review", params);
};
// 归账
export const accountingApi = (params) => {
  return postBodyRequest("/fiance/recharge/accounting", params);
};
// 批量归账
export const batchAccounting = (params) => {
  return postBodyRequest("/fiance/recharge/batchAccounting", params);
};
/**********************提款订单**************************/
export const withdrawOrderList = (params) => {
  return postBodyRequest("/fiance/withdraw/review/page", params);
};
export const withdrawOrderReview = (params) => {
  return postBodyRequest("/fiance/withdraw/review", params);
};
export const getWithdrawAddress = (params) => {
  return postBodyRequest(
    "/fiance/withdraw/review/getDeliveryUSDTAddress",
    params
  );
};
export const setWithdrawAddress = (params) => {
  return postBodyRequest(
    "/fiance/withdraw/review/setDeliveryUSDTAddress",
    params
  );
};
export const sendNlPost = (params) => {
  return postBodyRequest("/fiance/withdraw/send/energy", params);
};
/**********************公里钱包地址管理**************************/
export const companyPaymentList = (params) => {
  return postBodyRequest("/fiance/company/payment/page", params);
};
// 编辑钱包地址
export const companyPaymentEdit = (params) => {
  return postBodyRequest("/fiance/company/payment/edit", params);
};
// 删除钱包地址
export const companyPaymentDel = (params) => {
  return postBodyRequest("/fiance/company/payment/del", params);
};
// 添加钱包地址
export const companyPaymentAdd = (params) => {
  return postBodyRequest("/fiance/company/payment/add", params);
};
// 在线支付通道-分页查询所有数据
export const payChannelList = (params) => {
  return postBodyRequest("/payChannel/queryAll", params);
};
export const payChannelAdd = (params) => {
  return postBodyRequest("/payChannel/save", params);
};
export const payChannelEdit = (params) => {
  return postBodyRequest("/payChannel/update", params);
};
export const payChannelDel = (params) => {
  return postBodyRequest("/payChannel/del", params);
};
// 在线支付通道-全部数据
export const payChannelAllList = (params) => {
  return postBodyRequest("/payChannel/list", params);
};
// 快捷支付-银联配置 条件查询
export const quickPaymentUnionPayConfigList = (params) => {
  return postBodyRequest("/fiance/payment/bank/page", params);
};
export const quickPaymentUnionPayConfigAdd = (params) => {
  return postBodyRequest("/fiance/payment/bank/add", params);
};
export const quickPaymentUnionPayConfigEdit = (params) => {
  return postBodyRequest("/fiance/payment/bank/edit", params);
};
export const quickPaymentUnionPayConfigDel = (params) => {
  return postBodyRequest("/fiance/payment/bank/del", params);
};
// 商家买币配置-分页查询所有数据
export const merchantCoinsConfigList = (params) => {
  return postBodyRequest("/MerchantCoinsConfig/queryAll", params);
};
export const merchantCoinsConfigAdd = (params) => {
  return postBodyRequest("/MerchantCoinsConfig/save", params);
};
export const merchantCoinsConfigEdit = (params) => {
  return postBodyRequest("/MerchantCoinsConfig/update", params);
};
export const merchantCoinsConfigDel = (params) => {
  return postBodyRequest("/MerchantCoinsConfig/del", params);
};
// 用户三方充值钱包列表
export const memberUsdtRechargeAddress = (params) => {
  return postBodyRequest("/MemberUsdtRechargeAddress/queryAll", params);
};
export const memberUsdtRechargeAddressDel = (params) => {
  return postBodyRequest("/MemberUsdtRechargeAddress/del", params);
};
