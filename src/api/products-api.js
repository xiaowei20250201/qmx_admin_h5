// 统一请求路径前缀在libs/axios.js中修改
import { getRequest, postBodyRequest } from "@/libs/axios";

/******************************** 生态产品-分页查询所有产品 ******************************************************************/
export const getScaleEcologyPro = (params) => {
  return postBodyRequest("/scaleEcologyPro/queryAll", params);
};
export const getScaleEcologyDetail = (params) => {
  return postBodyRequest("/scaleEcologyPro/detail", params);
};
export const scaleEcologyProEdit = (params) => {
  return postBodyRequest("/scaleEcologyPro/update", params);
};
export const scaleEcologyProAdd = (params) => {
  return postBodyRequest("/scaleEcologyPro/save", params);
};
// 生态产品交易记录
export const getScaleEcologyProList = (params) => {
  return postBodyRequest("/scaleEcologyPro/trade/queryAll", params);
};
// 生态产品-删除
export const scaleEcologyProDel = (params) => {
  return postBodyRequest("/scaleEcologyPro/del", params);
};
// 生态产品-转入招募令
export const transferRecruitment = (params) => {
  return postBodyRequest("/scaleEcologyPro/transferRecruitment", params);
};

// 研究院产品列表
export const getScaleResearchProList = (params) => {
  return postBodyRequest("/scaleResearchPro/queryAll", params);
};
export const scaleResearchProAdd = (params) => {
  return postBodyRequest("/scaleResearchPro/save", params);
};
export const scaleResearchProEdit = (params) => {
  return postBodyRequest("/scaleResearchPro/update", params);
};
export const scaleResearchProDel = (params) => {
  return postBodyRequest("/scaleResearchPro/del", params);
};
// 研究产品交易记录
export const getscaleResearchProList = (params) => {
  return postBodyRequest("/scaleResearchPro/trade/queryAll", params);
};
// 获取招募令
export const getRecruitmentList = (params) => {
  return postBodyRequest("/scaleEcologyPro/recruit/queryAll", params);
};
// 修改招募令
export const recruitmentEdit = (params) => {
  return postBodyRequest("/scaleEcologyPro/recruit/update", params);
};
// 查询产品启动列表-研究院
export const getProductsStartList = (params) => {
  return postBodyRequest("/scaleResearchPro/startup/queryAll", params);
};
// 生态产品交易记录
export const getScaleRecord = (params) => {
  return postBodyRequest("/scaleEcologyPro/trade/record", params);
};

// 产品分类
export const scaleEcologyProList = (params) => {
  return postBodyRequest("/scaleEcologyPro/type/queryAll", params);
};
export const scaleEcologyUpdate = (params) => {
  return postBodyRequest("/scaleEcologyPro/type/update", params);
};
export const scaleEcologySave = (params) => {
  return postBodyRequest("/scaleEcologyPro/type/create", params);
};


// 团购,研究院产品分类
export const researchEcologyProList = (params) => {
  return postBodyRequest("/scaleResearchPro/type/queryAll", params);
};
export const researchEcologyUpdate = (params) => {
  return postBodyRequest("/scaleResearchPro/type/update", params);
};
export const researchEcologySave = (params) => {
  return postBodyRequest("/scaleResearchPro/type/create", params);
};
