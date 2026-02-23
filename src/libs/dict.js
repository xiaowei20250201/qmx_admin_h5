export const tableHeight = 550;
export const tableHeight700 = 700;
export const tableHeight620 = 620;
export const tableHeight650 = 650;
// 类型，1 充值，2 提现，3 生态 4 研究 5 抽奖 6 活动 7 返佣 8 收益池 9 后台上分 10 每日任务 11 后台下分
export const getLabel = (list, type) => {
  const values = list.find((item) => item.code == type);
  return values ? values.label : type;
};
export const getLabelColor = (list, type) => {
  const values = list.find((item) => item.code == type);
  return values ? values.color : "green";
};
export const getLabelObj = (list, type) => {
  const values = list.find((item) => item.code == type);
  return values ? values : null;
};

export const typeDict = [
  { code: 1, label: "充值", color: "green" },
  { code: 2, label: "提现", color: "red" },
  { code: 3, label: "产品", color: "purple" }, // 产品
  { code: 4, label: "团购", color: "blue" }, // 团购
  { code: 5, label: "奖励", color: "red" },
  { code: 6, label: "活动", color: "orange" },
  { code: 7, label: "返佣", color: "green" },
  { code: 8, label: "收益池", color: "purple" },
  // { code: 9, label: "后台上分", color: "green" },
  { code: 10, label: "每日任务", color: "gold" },
  { code: 11, label: "后台下分", color: "red" },
];

export const easterEggType = [{ code: 5004, label: "神秘彩蛋" }];

export const exclusiveDictType = [
  { code: 5005, label: "VIP1成就奖励" },// 白银卡专属成就奖励
  { code: 5007, label: "VIP2成就奖励" },// 黄金卡专属成就奖励
  { code: 5008, label: "VIP3成就奖励" },// 铂金卡专属成就奖励
  { code: 5009, label: "VIP4成就奖励" },// 红钻卡专属成就奖励
  { code: 5010, label: "VIP5成就奖励" },// 蓝钻卡专属成就奖励
  { code: 5011, label: "VIP6成就奖励" },// 紫钻卡专属成就奖励
  { code: 5012, label: "VIP7成就奖励" },// 橙翠卡专属成就奖励
  { code: 5013, label: "VIP8成就奖励" },// 黑翠卡专属成就奖励
  { code: 5014, label: "VIP9成就奖励" },// 绿翠卡专属成就奖励
];

export const signInTypeChild = [
  { code: 5015, label: "连续签到10天" },
  { code: 5016, label: "连续签到20天" },
  { code: 5017, label: "连续签到30天" },
]

export const dailyTaskTypeChild = [
  { code: 10001, label: "每日首充" },
  { code: 10002, label: "每日研发" },
  { code: 10003, label: "每日在线" },
  { code: 10004, label: "每日推荐新人实名" },
  { code: 10005, label: "每日推荐新人充值" },
  { code: 10006, label: "每日推荐新人投资" }, // 推荐新人研发
  { code: 10007, label: "充值(非首充)" },
  { code: 10008, label: "首充" },
  { code: 10009, label: "实名注册" },
  { code: 10010, label: "每日累计充值" },
  { code: 10011, label: "每日累计研发" },
  { code: 10012, label: "每日推荐新人累计充值" },
  { code: 10013, label: "每日推荐新人累计投资" }, // 每日推荐新人累计研发
]

export const starPlanTypeChild = [
  { code: 9003, label: "星辰计划产品支付" },
]

export const starGroupBuyingTypeChild = [
  { code: 9010, label: "星辰团购启动" },
]

export const jlqmxDictType = [
    { code: 5018, label: "助力启明星奖励" },
    { code: 5019, label: "启明星起步任务" },
    { code: 5020, label: "启明星拓展任务" },
    { code: 5021, label: "启明星冲刺任务" },
]

export const typeChildDict = [
  { code: 2001, label: "提现申请" },
  { code: 2002, label: "提现驳回" },
  // { code: 5001, label: "黄金宝箱" },
  // { code: 5002, label: "水晶宝箱" },
  // { code: 5003, label: "紫晶宝箱" },
  // ...easterEggType,
  { code: 5006, label: "签到奖励" },
  ...exclusiveDictType,
  ...signInTypeChild,
  ...jlqmxDictType,
  { code: 6001, label: "活动红包" }, // 招募令红包
  { code: 7001, label: "参与产品返佣" }, // 参与生态返佣
  { code: 7002, label: "启动团购返佣" }, // 启动研究返佣
  { code: 9001, label: "转入收益池" },
  { code: 9002, label: "转出收益池" },
  { code: 9003, label: "产品支付" }, // 生态支付
  { code: 9004, label: "活动支付" }, // 招募令支付
  { code: 9005, label: "活动红包" }, // 招募令红包
  { code: 9006, label: "团购启动支付" }, // 研究启动支付
  { code: 9007, label: "团购支付" }, // 研究支付
  { code: 9008, label: "团购启动红包" },// 研究启动红包
  { code: 9009, label: "团购参与红包" },// 研究参与红包
  { code: 90020, label: "收益池派息" },
  ...dailyTaskTypeChild,
  { code: 11001, label: "合作权益1级奖励" },
  { code: 11002, label: "合作权益2级奖励" },
  { code: 11003, label: "合作权益3级奖励" },
  { code: 11004, label: "合作权益4级奖励" },
  { code: 11005, label: "合作权益5级奖励" },
  { code: 11006, label: "合作权益6级奖励" },
  { code: 11007, label: "合作权益7级奖励" },
  { code: 11008, label: "合作权益8级奖励" },
  { code: 11009, label: "合作权益9级奖励" },
  { code: 11010, label: "合作权益10级奖励" },
  { code: 110001, label: "后台支出" },
  { code: 110002, label: "后台支出赠送" },
  { code: 110006, label: "后台收入" },
  { code: 110007, label: "后台赠送" },
  { code: 110008, label: "团购收益" }, // 研究收益
  { code: 110009, label: "产品收益" }, // 生态收益
  { code: 110010, label: "团购退款" }, //  研究退款
  { code: 110011, label: "团购返本" }, // 研究返本
  { code: 110012, label: "产品返本" }, // 生态返本
];

// 公共字典
export const dictDefaultType = [
  { code: 1, label: "启用", color: "green" },
  { code: 0, label: "禁用", color: "red" },
];

// 相反的公共字典
export const dictDefaultReverseType = [
  { code: 1, label: "禁用", color: "red" },
  { code: 0, label: "启用", color: "green" },
];

// 轮播图 跳转类型
export const dictBannerGoUrlType = [
  { code: 0, label: "不跳转", color: "blue" },
  { code: 1, label: "内部跳转", color: "green" },
  { code: 2, label: "外部跳转", color: "red" },
];

// 轮播图路径类型
export const dictBannerUrlType = [
  { code: 0, label: "业务路径", color: "red" },
  { code: 1, label: "完整路径", color: "green" },
];

//  <!-- 类型 1: 公告 2：活动 3: 新闻--> 公告类型
export const dictNoticeType = [
  { code: 1, label: "公告", color: "green" },
  { code: 2, label: "活动", color: "purple" },
  { code: 3, label: "新闻", color: "red" },
  { code: 4, label: "社区", color: "orange" },
];

// 订单状态 1、审核中 2、成功 3、失败
export const dictOrderStatus = [
  { code: 1, label: "待审核", color: "orange" },
  { code: 2, label: "成功", color: "green" },
  { code: 3, label: "失败", color: "red" },
];
// 归账状态 1、审核中 2、成功 3、失败
export const dictAccountingStatus = [
  { code: 1, label: "已归账", color: "green" },
  { code: 2, label: "未归账", color: "orange" },
];
export const dictWalletType = [
  { code: 1, label: "TRC20", color: "red" },
  { code: 2, label: "ERC20", color: "green" },
];

// VIP 奖励配置  <!-- 类型 0 : 未中奖 1: 现金 2：实物奖励-->
export const dictVipAwardStatus = [
  { code: 1, label: "现金奖励", color: "green" },
  { code: 2, label: "实物奖励", color: "purple" },
  { code: 0, label: "未中奖", color: "red" },
];

// 是否拖账号,是否首存，首提，首次研发
export const dictIsTrueStatus = [
  { code: 1, label: "是", color: "red" },
  { code: 0, label: "否", color: "green" },
];

// 会员里面查看 信息认证
export const dictUserAuthentication = [
  { code: 1, label: "待审核", color: "orange" },
  { code: 2, label: "通过", color: "green" },
  { code: 3, label: "拒绝", color: "#ef2323" },
];

// 身份认证里面查看，认证状态
export const dictIsAuthenticationStatus = [
  { code: 0, label: "未认证", color: "red" },
  { code: 1, label: "审核中", color: "orange" },
  { code: 2, label: "已认证", color: "green" },
];

// 1 宝箱 2 神秘彩蛋 3 每日任务  活动类型
export const dictActiveStatus = [
  // { code: 1, label: "宝箱", color: "orange" },
  // { code: 2, label: "神秘彩蛋", color: "purple" },
  { code: 3, label: "每日任务", color: "green" },
  { code: 4, label: "VIP成就奖励", color: "red" },
  { code: 5, label: "奖励", color: "purple" },
];
// 1 处理中 2 感谢参与 10 失败
export const dictUserLotteryStatus = [
  { code: 1, label: "等待开奖", color: "red" },
  { code: 2, label: "未中奖", color: "orange" },
  { code: 10, label: "已中奖", color: "green" },
];
// 宝箱类型
export const dictBoxStatus = [
  { code: 1, label: "黄金宝箱", color: "orange" },
  { code: 2, label: "紫晶宝箱", color: "purple" },
  { code: 3, label: "水晶宝箱", color: "green" },
];
// 1 未领取   2：已领取
export const dictBoxStatusSerWinPrize = [
  { code: 1, label: "未领取", color: "orange" },
  { code: 2, label: "已领取", color: "green" },
];
// 每日任务配置 	业务类型 1:首充 2: 研发 3:在线时长 4:推荐新人实名 5: 推奖新人充值金额1000 6: 推荐新人研发5000
// 每日首充
// 每日研发
// 每日在线
// 每日推荐新人实名
// 每日推荐新人充值
// 每日推荐新人研发
// 实名注册
export const dictEveyDayTasksStatus = [
  { code: 1, label: "每日首充", color: "#f80a26", money: true },
  { code: 2, label: "每日投资", color: "#c81df8", money: true }, // 每日研发
  { code: 3, label: "每日在线", color: "#55ca07", money: false },
  { code: 4, label: "每日推荐新人实名", color: "#2222fe", money: false },
  { code: 5, label: "每日推荐新人充值", color: "#f80a26", money: true },
  { code: 6, label: "每日推荐新人投资", color: "#c81df8", money: true }, // 每日推荐新人投资研发
  { code: 7, label: "注册实名", color: "#3b3bf7", money: false },
  { code: 8, label: "累计充值", color: "#f80a26", money: true },
  { code: 9, label: "累计投资", color: "#ce3af8", money: true }, // 累计研发
  { code: 10, label: "推荐新人累计充值", color: "#f80a26", money: true },
  { code: 11, label: "推荐新人累计投资", color: "#c81df8", money: true }, // 推荐新人累计研发
];
// 任务大类 1:每日任务 2: 其他
export const dictEveyDayTasksBigStatus = [
  { code: 1, label: "每日任务", color: "red" },
  { code: 2, label: "其他", color: "orange" },
];
// 启明星卡任务类型
export const dictStarCardType = [
  { code: 1, label: "签到", color: "orange" },
  { code: 2, label: "每日任务", color: "volcano" },
  { code: 3, label: "星辰计划", color: "geekblue" },
  { code: 4, label: "星辰团购", color: "blue" },
  { code: 5, label: "会员升级", color: "cyan" },
];
// 任务跳转类型
export const dictTasksJumpStatus = [
  { code: 1, label: "内部", color: "green" },
  { code: 2, label: "外部", color: "red" },
];
// 任务审核类型
export const dictTasksReviwStatus = [
  { code: 1, label: "手动审核", color: "red" },
  { code: 2, label: " 自动审核", color: "green" },
];
// 任务状态
export const dictTasksStatus = [
  { code: 1, label: "未完成", color: "red" },
  { code: 2, label: "完成(待领取) ", color: "orange" },
  { code: 2, label: "已完成 ", color: "green" },
];
// taskRewardType
export const dictRewardType = [
  { code: 1, label: "USDT", color: "purple" },
  { code: 2, label: "其他奖励", color: "orange" },
];
// 生态产品字典
// 生态类型枚举（0查所有 1 基础层 2 技术层 3 应用层 4 服务层）
export const dictScaleEcologyProStatus = [
  {
    code: 1,
    label: "基础层",
    color: "green",
    suffix: "天",
    desc: "助力金额*权益*天",
  },
  {
    code: 2,
    label: "技术层",
    color: "orange",
    suffix: "天",
    desc: "助力金额*权益*周",
  },
  {
    code: 3,
    label: "应用层",
    color: "red",
    suffix: "天",
    desc: "助力金额*权益*月",
  },
  {
    code: 4,
    label: "服务层",
    color: "purple",
    suffix: "天",
    desc: "助力金额*权益*年",
  },
];
// 用户类型 权益权重枚举（1所有用户，2等级用户）
export const dictUserStatus = [
  { code: 1, label: "所有用户", color: "green" },
  { code: 2, label: "等级用户", color: "orange" },
];
// 分红规则 分红规则见(1.到期返本分红,2.到期返本周期分红,3.周期返本分红)
export const dictDividendRulesStatus = [
  { code: 1, label: "到期返本到期分红", color: "orange", desc: "" },
  { code: 2, label: "到期返本每期分红", color: "red", desc: "" },
  { code: 3, label: "每期返本每期分红", color: "purple", desc: "" },
];

// 生态产品交易状态
export const ecologicalProductsStatus = [
  { code: 1, label: "进行中", color: "#111" },
  { code: 2, label: "已完成", color: "green" },
];
// 研究院 研究类型枚举（0查询所有 1 人工智能 2 超级智能 3 未来智能）
export const instituteProductStatus = [
  { code: 1, label: "人工智能", color: "green", suffix: "天" },
  { code: 2, label: "超级智能", color: "red", suffix: "天" },
  { code: 3, label: "未来智能", color: "purple", suffix: "天" },
];
// 1 启动数据，2 参与数据
export const dictStartCyStatus = [
  { code: 1, label: "启动数据", color: "purple" },
  { code: 2, label: "参与数据", color: "red" },
];
export const recruitmentProductsStatus = [
  { code: 1, label: "进行中", color: "#111" },
  { code: 2, label: "已结束", color: "#b5b3b3" },
];
// app 版本管理 平台类型
export const dictPlatformStatus = [
  { code: 1, label: "IOS", color: "purple" },
  { code: 2, label: "Android", color: "green" },
];
// 是否强制更新
export const dictForceStatus = [
  { code: 0, label: "普通更新", color: "green" },
  { code: 1, label: "强制更新", color: "#111" },
];
// 产品交易状态 （1 启动中，2 进行中，3 已完成，4 失败）
export const dictProductsStatus = [
  { code: 1, label: "启动中", color: "orange" },
  { code: 2, label: "进行中", color: "#111" },
  { code: 3, label: "已完成", color: "green" },
  { code: 4, label: "失败", color: "red" },
];
// 状态：1 预售、2 进行中、3 已结束    这个 可以在列表返回么
export const dictPropStatus = [
  { code: 1, label: "预售", color: "orange" },
  { code: 2, label: "进行中", color: "#111" },
  { code: 3, label: "已结束", color: "#b5b3b3" },
];
// 状态：是否过期 0: 未过期 1: 已过期
export const dictMessageLogStatus = [
  { code: 0, label: "未过期", color: "#3ca804" },
  { code: 1, label: "已过期", color: "#c8c7c7" },
];
// 产品和研究状态 及其他状态
export const productResearchStatus = [
  { code: true, label: "开启", color: "green" },
  { code: false, label: "关闭", color: "red" },
];
// 支付通道类型
export const dictPayType = [
  { code: 1, label: "微信", color: "green" },
  { code: 2, label: "支付宝", color: "blue" },
  { code: 3, label: "银联", color: "orange" },
];
// 支付通道类型
export const dictAisleType = [
    { code: 1, label: "快支付", color: "#07cf56" },
    { code: 2, label: "万事支付", color: "#2e74f3" }
];
// 商家买币类型
export const dictMerchantType = [
  { code: 1, label: "官方人工充值", color: "green" },
  { code: 2, label: " 在线充值", color: "blue" },
];
export const dictMerchantBaseType = dictMerchantType.concat([
  { code: 3, label: " TRC20", color: "purple" },
]);

// payTypeStatus
export const dictpayTypeStatus = [
  { code: 1, label: "启用", color: "green" },
  { code: 2, label: "关闭", color: "red" },
];
// 是否首页弹窗
export const dictIsShowWindow = [
  { code: 0, label: "否", color: "#c8c7c7" },
  { code: 1, label: "是", color: "#d30707" },
];
// 客服反馈类型
export const dictFeedBack = [
  { code: 1, label: "产品建议", color: "green" },
  { code: 2, label: "功能bug", color: "#d30707" },
  { code: 3, label: "用户体验", color: "#111" },
  { code: 4, label: "投诉", color: "#ef11b0" },
];
// 说明配置
export const dictDescriptionConfig = [
  { code: 1, label: "签到奖励说明", color: "#52d801" },
  { code: 2, label: "宝箱抽奖规则", color: "#a60ff1" },
  { code: 3, label: "彩蛋活动说明1", color: "#ed7a07" },
  { code: 4, label: "彩蛋活动说明2", color: "#ed7a07" },
  { code: 5, label: "收益池说明", color: "#ea08d7" },
];
export const dictBankType = [
  { code: 1, label: "储蓄卡", color: "#2e9704" },
  { code: 2, label: "信用卡", color: "#5050fb" },
];
// 订单状态 1、审核中 2、成功 3、失败
export const dictSendEnergy = [
  { code: true, label: "已发", color: "#2e9704" },
  { code: false, label: "未发", color: "#c8c7c7" },
];

export const hyWalletType = [
    { code: 0, label: "USDT", color: "#8416f8" },
    { code: 1, label: "银行卡", color: "#e80440" },
    { code: 2, label: "支付宝", color: "#428ff6" },
    { code: 3, label: "微信", color: "#42a103" },
];

export const liftRestrictionType = [
    { code: 'limit:sms:', label: "解除：短信发送频繁", color: "#8416f8" },
    { code: 'check:sms:', label: "解除：验证码错误次数过多", color: "#e80440" },
    { code: 'limit:login:', label: "解除：登录频繁", color: "#428ff6" },
    { code: 'limit:register:', label: "解除：注册频繁", color: "#42a103" },
    { code: 'limit:password:', label: "解除：密码修改频繁", color: "#42a103" },
    { code: 'limit:payPassword:', label: "解除：支付密码修改频繁", color: "#42a103" },
    { code: 'limit:pay:password:error', label: "解除：支付密码错误过多", color: "#42a103" },
    { code: 'limit:bindWalletAddress:', label: "解除：绑定提现次数过多", color: "#42a103" },
];
