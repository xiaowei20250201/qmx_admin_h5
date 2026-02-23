import { getCurrentTimeString, toDecimal } from "@/libs/util";
import editModal from "./modal/editModal.vue";
import addModal from "./modal/addModal.vue";
import balanceModal from "./modal/balanceModal.vue";
import moneyRecordModal from "./modal//moneyRecord/moneyRecordModal.vue";
import CooperativeModal from "@views/member-manage/user-list/modal/cooperativeModal.vue";
import AddTestUserModal from "@views/member-manage/user-list/modal/addTestUserModal.vue";
import EditRenameModal from "@views/member-manage/user-list/modal/updateRelameModal.vue";
import updatePwdModal from "@views/member-manage/user-list/modal/updatePwdModal.vue";
import UpdatePhoneModal from "@views/member-manage/user-list/modal/updatePhoneModal.vue";
import liftRestrictionsModal from "@views/member-manage/user-list/modal/liftRestrictionsModal.vue";

import {
  deleteMember,
  freezeMembers,
  freezeMembersById,
  inviteMembersClose,
  inviteMembersOpen, jcLoginLimnit, jcPayLimnit,
  logoutUser,
  removeRealName,
} from "@/api/member-api";
import {
  dictIsAuthenticationStatus,
  dictIsTrueStatus,
  getLabel,
  getLabelColor,
} from "@/libs/dict";
import { Button, Dropdown, DropdownItem, DropdownMenu } from "view-design";

export default {
  components: {
    editModal,
    addModal,
    balanceModal,
    moneyRecordModal,
    Dropdown,
    DropdownItem,
    Button,
    DropdownMenu,
    CooperativeModal,
    AddTestUserModal,
    EditRenameModal,
    updatePwdModal,
    UpdatePhoneModal,
    liftRestrictionsModal
  },
  computed: {
    dictIsTrueStatus() {
      return dictIsTrueStatus;
    },
    dictIsAuthenticationStatus() {
      return dictIsAuthenticationStatus;
    },
    filteredColumns() {
      // 确保 selectedFields 不为空，默认显示所有字段
      if (this.selectedFields.length === 0) {
        this.selectedFields = this.columns.map((column) => column.key);
      }
      return this.columns.filter((column) =>
        this.selectedFields.includes(column.key)
      );
    },
  },
  data() {
    return {
      visible: false, // 编辑用户
      addVisible: false, // 新增用户
      liftVisible: false, // 解除限制
      addBatchVisible: false, // 批量新增用户
      balanceVisible: false, // 余额增减
      moneyRecordVisible: false, // 资金流水
      cooperativeVisible: false, // 调整合作权益等级
      removeRealNameVisible: false, // 修改实名
      updatePwdVisible: false, // 修改密码
      updatePhoneVisible: false, // 修改手机号
      loading: true,
      openSearch: true,
      openTip: true,
      operationLoading: false,
      totalPayAmount: 0.0, // 总充值金额
      totalWithdrawAmount: 0.0, // 总提现金额
      totalArrivalAmount: 0.0, // 总到账金额
      totalTransferAmount: 0.0, // 总转账金额
      totalInvestTotalAmount: 0.0, // 总投资额
      pagePrincipal: 0.0, // $待收本金
      pageInterest: 0.0, // $待收利息
      pagePayAmount: 0.0, // 当前页充值
      pageWithdrawAmount: 0.0, // 统计当前页用户的总提现金额
      totalProfitTotalAmount: 0.0, // 总业绩
      selectList: [],
      searchForm: {
        pid: null, // 父类ID
        uid: null,
        phone: null,
        isTest: null,
        vip: null,
        level: null,
        status: null,
        registerTimeStart: null, // 加入时间 start
        registerTimeEnd: null, // 加入时间 end
        realname: null, // 真实姓名
        firstPhone: null, // 顶级手机号
        isCertified: null, // 认证状态
        invite: null, // 邀请码
        cooperativeEquityLevel: null, // 合作等级
        pidPhone: null,
        registerIp: null,
        principalStart: null,
        principalEnd: null,
        interestStart: null,
        interestEnd: null,
        loginIp: null, // 登录IP
        balanceStart: null,
        balanceEnd: null,
        profitTimeStart: null,
        profitTimeEnd: null,
      },
      selectDate: null,
      selectDate3: null,
      form: {},
      googleCode: '',
      selectedFields: [], // 默认显示所有字段
      columns: [
        {
          key: "selection",
          title: "☑",
          type: "selection",
          width: 60,
          align: "center",
          fixed: "left",
        },
        {
          type: "indexName",
          width: 80,
          title: "序号",
          align: "center",
          fixed: "left",
          key: "indexName",
          render: (h, { row, index }) => {
            return h("div", index + 1 || "--");
          },
        },
        {
          title: "UID",
          key: "id",
          align: "center",
          width: 100,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.id || "--");
          },
        },
        {
          title: "真实姓名",
          key: "realName",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            return h("div", row.realName || "--");
          },
        },
        {
          title: "手机号",
          key: "phone",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            return h("div", row.phone || "--");
          },
        },
        // {
        //   title: "上级ID",
        //   key: "phone",
        //   align: "center",
        //   width: 100,
        //   render: (h, { row }) => {
        //     return h("div", row.pid || "--");
        //   },
        // },
        {
          title: "上级手机号",
          key: "pidPhone",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            return h("div", row.pidPhone || "--");
          },
        },
        {
          title: "姓名 / 顶级手机号",
          key: "nameAndPhone",
          align: "center",
          width: 150,
          render: (h, { row }) => {
            return h("div", [
              h("div", row.firstName || "--"), // 第一行显示姓名
              h("div", row.firstPhone || "--"), // 第二行显示手机号
            ]);
          },
        },
        {
          title: "邀请码",
          key: "invite",
          align: "center",
          width: 125,
          render: (h, { row }) => {
            return h("div", row.invite || "--");
          },
        },
        {
          title: "性别",
          key: "gender",
          align: "center",
          width: 80,
          render: (h, { row }) => {
            return h(
              "Tag",
              {
                props: {
                  color:
                    row.gender == 1
                      ? "green"
                      : row.gender == 0
                      ? "orange"
                      : "#b3b2b2",
                },
              },
              row.gender == 1 ? "男" : row.gender == 0 ? "女" : "--"
            );
          },
        },
        {
          title: "拖账号",
          key: "isTest",
          align: "center",
          width: 80,
          render: (h, { row }) => {
            return h(
              "Tag",
              {
                props: {
                  color: getLabelColor(dictIsTrueStatus, row.isTest),
                },
              },
              getLabel(dictIsTrueStatus, row.isTest)
            );
          },
        },
        {
          title: "认证状态",
          key: "isCertified",
          align: "center",
          width: 100,
          render: (h, { row }) => {
            return h(
              "Tag",
              {
                props: {
                  color: getLabelColor(
                    dictIsAuthenticationStatus,
                    row.isCertified
                  ),
                },
              },
              getLabel(dictIsAuthenticationStatus, row.isCertified)
            );
          },
        },
        {
          title: "邀请状态",
          key: "isInvite",
          align: "center",
          width: 100,
          render: (h, { row }) => {
            return h(
              "Tag",
              {
                props: {
                  color: row.isInvite == 1 ? "green" : "red",
                },
              },
              row.isInvite == 1 ? "开启" : "关闭"
            );
          },
        },
        {
          title: "状态",
          key: "status",
          align: "center",
          width: 100,
          render: (h, { row }) => {
            return h(
              "Tag",
              {
                props: {
                  color: row.status == 0 ? "green" : "red",
                },
              },
              row.status == 0 ? "正常" : "冻结"
            );
          },
        },
        {
          title: "层级",
          key: "level",
          align: "center",
          width: 90,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.level || "--");
          },
        },
        {
          title: "VIP等级",
          key: "vid",
          align: "center",
          width: 110,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.vid || "--");
          },
        },
        {
          title: "合作等级",
          key: "cooperativeEquityLevel",
          align: "center",
          width: 115,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.cooperativeEquityLevel || "--");
          },
        },
        {
          title: "总资产",
          key: "totalAssets",
          align: "center",
          width: 140,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.totalAssets || 0));
          },
        },
        {
          title: "余额",
          key: "balance",
          align: "center",
          width: 140,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.balance || 0));
          },
        },
        {
          title: "收益池",
          key: "fundBalance",
          align: "center",
          width: 140,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.fundBalance || 0));
          },
        },
        {
          title: "累计充值",
          key: "totalArrivalAmount", //  totalPayAmount
          align: "center",
          width: 140,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.totalArrivalAmount || 0));
          },
        },
        {
          title: "累计提现",
          key: "totalWithdrawAmount",
          align: "center",
          width: 140,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.totalWithdrawAmount || 0));
          },
        },
        {
          title: "净资产",
          key: "netWorth",
          align: "center",
          width: 150,
          render: (h, { row }) => {
            return h("div", toDecimal(row.netWorth || 0));
          },
        },
        // {
        //   title: "累计转账",
        //   key: "totalTransferAmount",
        //   align: "center",
        //   width: 150,
        //   render: (h, { row }) => {
        //     return h("div", toDecimal(row.totalTransferAmount || 0));
        //   },
        // },
        {
          title: "总投资额",
          key: "investTotalAmount",
          align: "center",
          width: 140,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.investTotalAmount || 0));
          },
        },
        {
          title: "累计收益",
          key: "investTotalIncome",
          align: "center",
          width: 140,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.investTotalIncome || 0));
          },
        },
        {
          title: "待收本金",
          key: "principal",
          align: "center",
          width: 140,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.principal || 0));
          },
        },
        {
          title: "待收利息",
          key: "interest",
          align: "center",
          width: 140,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.interest || 0));
          },
        },
        // {
        //   title: "宝箱次数",
        //   key: "boxCount",
        //   align: "center",
        //   width: 100,
        //   render: (h, { row }) => {
        //     return h("div", row.boxCount || "--");
        //   },
        // },
        // {
        //   title: "彩蛋次数",
        //   key: "eggCount",
        //   align: "center",
        //   width: 100,
        //   render: (h, { row }) => {
        //     return h("div", row.eggCount || "--");
        //   },
        // },
        // {
        //   title: "累计到账",
        //   key: "totalArrivalAmount",
        //   align: "center",
        //   width: 150,
        //   render: (h, { row }) => {
        //     return h("div", toDecimal(row.totalArrivalAmount || 0));
        //   },
        // },
        // {
        //   title: "首存",
        //   key: "isFirstRecharge",
        //   align: "center",
        //   width: 85,
        //   render: (h, { row }) => {
        //     return h(
        //       "Tag",
        //       {
        //         props: {
        //           color: getLabelColor(dictIsTrueStatus, row.isFirstRecharge),
        //         },
        //       },
        //       getLabel(dictIsTrueStatus, row.isFirstRecharge)
        //     );
        //   },
        // },
        // {
        //   title: "首提",
        //   key: "isFirstWithdraw",
        //   align: "center",
        //   width: 85,
        //   render: (h, { row }) => {
        //     return h(
        //       "Tag",
        //       {
        //         props: {
        //           color: getLabelColor(dictIsTrueStatus, row.isFirstWithdraw),
        //         },
        //       },
        //       getLabel(dictIsTrueStatus, row.isFirstWithdraw)
        //     );
        //   },
        // },
        // {
        //   title: "首次研发",
        //   key: "isFirstDev",
        //   align: "center",
        //   width: 100,
        //   render: (h, { row }) => {
        //     return h(
        //       "Tag",
        //       {
        //         props: {
        //           color: getLabelColor(dictIsTrueStatus, row.isFirstDev),
        //         },
        //       },
        //       getLabel(dictIsTrueStatus, row.isFirstDev)
        //     );
        //   },
        // },
        {
          title: "登录IP",
          key: "loginIp",
          align: "center",
          width: 145,
          render: (h, { row }) => {
            return h("div", row.loginIp || "--");
          },
        },
        {
          title: "注册IP",
          key: "registerIp",
          align: "center",
          width: 145,
          render: (h, { row }) => {
            return h("div", row.registerIp || "--");
          },
        },
        {
          title: "注册时间",
          key: "registerTime",
          align: "center",
          width: 170,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.registerTime || "--");
          },
        },
        {
          title: "操作",
          key: "action",
          align: "center",
          fixed: "right",
          width: 145,
          render: (h, { row }) => {
            return this.permissions.includes("edit") ||
              this.$route.name == "child-user"
              ? h(
                  "Dropdown",
                  {
                    props: {
                      trigger: "click",
                      transfer: true,
                      transferClassName: "dropdownH",
                      style: {
                        textAlign: "center",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      },
                    },
                  },
                  [
                    h(
                      "Button",
                      {
                        props: {
                          type: "default",
                          size: "small",
                          icon: "md-settings",
                        },
                      },
                      [
                        "操作会员",
                        h("Icon", { props: { type: "md-arrow-dropdown" } }),
                      ]
                    ),
                    h("DropdownMenu", { slot: "list" }, [
                      h("DropdownItem", [
                        h(
                          "Button",
                          {
                            props: {
                              long: true,
                              type: "default",
                              size: "small",
                              icon: "md-eye",
                            },
                            on: {
                              click: () => {
                                this.edit(row);
                              },
                            },
                          },
                          "详情"
                        ),
                      ]),
                      // h("DropdownItem", [
                      //   h(
                      //     "Button",
                      //     {
                      //       props: {
                      //         long: true,
                      //         type: row.status === 0 ? "warning" : "success",
                      //         size: "small",
                      //         icon:
                      //           row.status === 0
                      //             ? "ios-lock-outline"
                      //             : "md-checkmark-circle-outline",
                      //       },
                      //       on: {
                      //         click: () => {
                      //           this.singleLockOpen(row);
                      //         },
                      //       },
                      //     },
                      //     row.status === 0 ? "冻结" : "启用"
                      //   ),
                      // ]),
                      h("DropdownItem", [
                        h(
                          "Button",
                          {
                            props: {
                              long: true,
                              type: "info",
                              size: "small",
                              icon: "ios-create-outline",
                            },
                            on: {
                              click: () => {
                                this.megeVipUpdate(row);
                              },
                            },
                          },
                          "调整合作权益"
                        ),
                      ]),
                      h("DropdownItem", [
                        h(
                          "Button",
                          {
                            props: {
                              long: true,
                              type: "primary",
                              size: "small",
                              icon: "ios-cash-outline",
                            },
                            on: {
                              click: () => {
                                this.balanceEdit(row);
                              },
                            },
                          },
                          "余额调整"
                        ),
                      ]),
                      h("DropdownItem", [
                        h(
                          "Button",
                          {
                            style: {
                              background: "#62ae06",
                            },
                            props: {
                              long: true,
                              type: "success",
                              size: "small",
                              icon: "ios-list-box-outline",
                            },
                            on: {
                              click: () => {
                                this.moneyRecordEdit(row);
                              },
                            },
                          },
                          "资金流水"
                        ),
                      ]),
                      h("DropdownItem", [
                        h(
                          "Button",
                          {
                            props: {
                              long: true,
                              type: "info",
                              size: "small",
                              icon: "ios-person-outline",
                            },
                            on: {
                              click: () => {
                                this.nextChild(row);
                              },
                            },
                          },
                          "下级会员"
                        ),
                      ]),
                      h("DropdownItem", [
                        h(
                            "Button",
                            {
                              style: {
                                background: "orange",
                              },
                              props: {
                                long: true,
                                type: "success",
                                size: "small",
                                icon: "ios-create-outline",
                              },
                              on: {
                                click: () => this.updatePhone(row),
                              },
                            },
                            "修改手机号"
                        ),
                      ]),
                      h("DropdownItem", [
                        h(
                          "Button",
                          {
                            style: {
                              background: "blue",
                            },
                            props: {
                              long: true,
                              type: "success",
                              size: "small",
                              icon: "ios-create-outline",
                            },
                            on: {
                              click: () => this.updatePwd(row),
                            },
                          },
                          "修改密码"
                        ),
                      ]),
                      h("DropdownItem", [
                        h(
                          "Button",
                          {
                            style: {
                              background: "#8e1bec",
                            },
                            props: {
                              long: true,
                              type: "warning",
                              size: "small",
                              icon: "ios-create-outline",
                            },
                            on: {
                              click: () => this.updateRelame(row),
                            },
                          },
                          "修改实名认证"
                        ),
                      ]),
                      h("DropdownItem", [
                        h(
                            "Button",
                            {
                              props: {
                                long: true,
                                type: "error",
                                size: "small",
                                icon: "ios-remove-circle-outline",
                              },
                              on: {
                                click: () => this.removeJcLoginLimnit(row),
                              },
                            },
                            "清除登陆限制"
                        ),
                      ]),
                      h("DropdownItem", [
                        h(
                            "Button",
                            {
                              props: {
                                long: true,
                                type: "error",
                                size: "small",
                                icon: "ios-remove-circle-outline",
                              },
                              on: {
                                click: () => this.removeJcPayLimnit(row),
                              },
                            },
                            "清除支付限制"
                        ),
                      ]),
                      h("DropdownItem", [
                        h(
                          "Button",
                          {
                            props: {
                              long: true,
                              type: "error",
                              size: "small",
                              icon: "ios-remove-circle-outline",
                            },
                            on: {
                              click: () => this.removeRealNameFn(row),
                            },
                          },
                          "清除实名认证"
                        ),
                      ]),
                      h("DropdownItem", [
                        h(
                          "Button",
                          {
                            props: {
                              long: true,
                              type: "error",
                              size: "small",
                              icon: "ios-trash-outline",
                            },
                            on: {
                              click: () => this.logOutUser(row),
                            },
                          },
                          "注销用户"
                        ),
                      ]),
                      // h("DropdownItem", [
                      //   h(
                      //     "Button",
                      //     {
                      //       props: {
                      //         long: true,
                      //         type: "error",
                      //         size: "small",
                      //         icon: "ios-trash-outline",
                      //       },
                      //       on: {
                      //         click: () => this.removeFn(row),
                      //       },
                      //     },
                      //     "删除"
                      //   ),
                      // ]),
                    ]),
                  ]
                )
              : null;
          },
        },
      ],
    };
  },
  methods: {
    changePage(v) {
      this.searchForm.page = v;
      this.getDataList();
      this.clearSelectAll();
    },
    changePageSize(v) {
      this.searchForm.pageSize = v;
      this.getDataList();
    },
    selectDateRange(v) {
      console.log(v);
      if (v) {
        this.searchForm.registerTimeStart = v[0] ? v[0] + " 00:00:00" : null;
        this.searchForm.registerTimeEnd = v[1] ? v[1] + " 23:59:59" : null;
      }
    },
    selectDate3Range(v) {
      if (v) {
        this.searchForm.profitTimeStart = v[0] ? v[0] + " 00:00:00" : null;
        this.searchForm.profitTimeEnd = v[1] ? v[1] + " 23:59:59" : null;
      }
    },
    handleSearch() {
      this.searchForm.page = 1;
      // this.searchForm.pageSize = 10;
      this.getDataList();
    },
    clearSelectAll() {
      this.$refs.table.selectAll(false);
    },
    handleReset() {
      this.$refs.searchForm.resetFields();
      this.searchForm.page = 1;
      this.searchForm.pageSize = 15;
      this.searchForm.pid = null;
      this.selectDate = null;
      this.selectDate3 = null;
      this.searchForm.registerTimeStart = null;
      this.searchForm.registerTimeEnd = null;
      this.searchForm.profitTimeStart = null;
      this.searchForm.profitTimeEnd = null;
      this.getDataList();
    },
    handleReset2() {
      this.$refs.searchForm.resetFields();
      this.searchForm.page = 1;
      this.searchForm.pageSize = 15;
      this.selectDate = null;
      this.selectDate3 = null;
      this.searchForm.registerTimeStart = null;
      this.searchForm.registerTimeEnd = null;
      this.searchForm.profitTimeStart = null;
      this.searchForm.profitTimeEnd = null;
      this.getDataList();
    },
    // 单条冻结和单条解冻
    singleLockOpen(row) {
      const title = row?.status === 0 ? "冻结" : "启用";
      this.$Modal.confirm({
        title: `确认${title}`,
        content: `您确认要【${title}】这个用户吗？${
          row?.status === 0 ? "冻结账号后，账号不能登录" : ""
        }`,
        loading: true,
        onOk: () => {
          freezeMembersById({
            id: row.id,
            uid: row.id,
            status: row.status === 1 ? 0 : 1,
          })
            .then((res) => {
              this.$Modal.remove();
              if (res.success) {
                this.$Message.success(title + "成功");
                this.clearSelectAll();
                this.getDataList();
              }
            })
            .finally(() => {
              this.$Modal.remove();
            });
        },
      });
    },
    // 冻结和解冻，批量操作
    batchAll(type) {
      if (this.selectList.length <= 0) {
        this.$Message.warning("您还未选择要操作的数据");
        return;
      }
      const title = type == 1 ? "冻结" : "启用";
      this.$Modal.confirm({
        title: `确认${title}`,
        content: `您确认要【${title}】这 ${this.selectList.length}个用户吗？${
          type == 1 ? "冻结账号后，账号不能登录" : ""
        }`,
        loading: true,
        onOk: () => {
          const ids = this.selectList?.map((item) => item.id);
          freezeMembers({ uids: ids, status: type })
            .then((res) => {
              this.$Modal.remove();
              if (res.success) {
                this.$Message.success("操作成功");
                this.clearSelectAll();
                this.getDataList();
              }
            })
            .finally(() => {
              this.$Modal.remove();
            });
        },
      });
    },
    // 冻结和解冻，批量操作
    batchInviteAll(type) {
      if (this.selectList.length <= 0) {
        this.$Message.warning("您还未选择要操作的数据");
        return;
      }
      const title = type == 0 ? "关闭" : "启用";
      this.$Modal.confirm({
        title: `确认${title}`,
        content: `您确认要【${title}】这 ${
          this.selectList.length
        }个用户的邀请功能吗？${
          type == 0 ? "关闭邀请后，用户邀请功能无法使用" : ""
        }`,
        loading: true,
        onOk: () => {
          const ids = this.selectList?.map((item) => item.id);
          // 批量关闭
          if (type == 0) {
            inviteMembersClose({ uids: ids })
              .then((res) => {
                this.$Modal.remove();
                if (res.success) {
                  this.$Message.success("操作成功");
                  this.clearSelectAll();
                  this.getDataList();
                }
              })
              .finally(() => {
                this.$Modal.remove();
              });
          }
          // 批量启用
          if (type == 1) {
            inviteMembersOpen({ uids: ids })
              .then((res) => {
                this.$Modal.remove();
                if (res.success) {
                  this.$Message.success("操作成功");
                  this.clearSelectAll();
                  this.getDataList();
                }
              })
              .finally(() => {
                this.$Modal.remove();
              });
          }
        },
      });
    },
    // 删除会员
    removeFn(row) {
      this.$Modal.confirm({
        title: `温馨提示`,
        content: `删除后无法恢复，请谨慎操作!`,
        loading: true,
        onOk: () => {
          deleteMember({ uid: row.id, id: row.id })
            .then((res) => {
              this.$Modal.remove();
              if (res.success) {
                this.$Message.success("删除成功");
                this.clearSelectAll();
                this.getDataList();
              }
            })
            .finally(() => {
              this.$Modal.remove();
            });
        },
      });
    },
    removeJcLoginLimnit(row) {
      this.$Modal.confirm({
        title: `温馨提示`,
        render: (h) => {
          return h('div', [
            h('p', '清除登录限制，请谨慎操作!'),
            h('Input', {
              props: {
                value: this.googleCode,
                placeholder: '请输入6位Google验证码',
                maxlength: 6
              },
              on: {
                input: (val) => { this.googleCode = val; }
              },
              style: { marginTop: '10px' }
            })
          ]);
        },
        onOk: () => {
          // 验证输入
          if (!this.googleCode) {
            this.$Message.error('请输入Google验证码');
            return false;
          }

          if (!/^\d{6}$/.test(this.googleCode)) {
            this.$Message.error('验证码必须是6位数字');
            return false;
          }

          // 调用接口
          return jcLoginLimnit({
            uid: row.id,
            id: row.id,
            phone: row.phone,
            googleCode: this.googleCode
          }).then(res => {
            if (res.success) {
              this.$Message.success("清除成功");
              this.clearSelectAll();
              this.getDataList();
              return true;
            }
          }).catch(err => {
            this.googleCode = '';
            return false;
          }).finally(() => {
            this.googleCode = '';
          });
        },
        onCancel: () => {
          this.googleCode = '';
        }
      });
    },
    // 清除支付限制
    removeJcPayLimnit(row) {
      this.$Modal.confirm({
        title: `温馨提示`,
        render: (h) => {
          return h('div', [
            h('p', '清除支付限制，请谨慎操作!'),
            h('Input', {
              props: {
                value: this.googleCode,
                placeholder: '请输入6位Google验证码'
              },
              on: {
                input: (val) => { this.googleCode = val; }
              },
              style: { marginTop: '10px' }
            })
          ]);
        },
        onOk: () => {
          // 验证输入
          if (!this.googleCode) {
            this.$Message.error('请输入Google验证码');
            return false; // 阻止关闭
          }

          if (!/^\d{6}$/.test(this.googleCode)) {
            this.$Message.error('验证码必须是6位数字');
            return false;
          }

          // 调用接口
          return jcPayLimnit({
            uid: row.id,
            id: row.id,
            phone: row.phone,
            googleCode: this.googleCode // 直接使用组件的googleCode字段
          }).then(res => {
            if (res.success) {
              this.$Message.success("清除成功");
              this.clearSelectAll();
              this.getDataList();
              return true; // 关闭弹窗
            }
          }).catch(err => {
            this.googleCode = ''; // 清空字段
            return false;
          }).finally(() => {
            this.googleCode = ''; // 清空字段
          });
        },
        onCancel: () => {
          this.googleCode = ''; // 取消时清空
        }
      });
    },
    // 清除实名认证
    removeRealNameFn(row) {
      this.$Modal.confirm({
        title: `温馨提示`,
        render: (h) => {
          return h('div', [
            h('p', '清除后，会员需要重新实名认证，请谨慎操作!'),
            h('Input', {
              props: {
                value: this.googleCode,
                placeholder: '请输入6位Google验证码',
                maxlength: 6
              },
              on: {
                input: (val) => { this.googleCode = val; }
              },
              style: { marginTop: '10px' }
            })
          ]);
        },
        onOk: () => {
          // 验证输入
          if (!this.googleCode) {
            this.$Message.error('请输入Google验证码');
            return false;
          }

          if (!/^\d{6}$/.test(this.googleCode)) {
            this.$Message.error('验证码必须是6位数字');
            return false;
          }

          // 调用接口
          return removeRealName({
            uid: row.id,
            id: row.id,
            phone: row.phone,
            googleCode: this.googleCode
          }).then(res => {
            if (res.success) {
              this.$Message.success("清除成功");
              this.clearSelectAll();
              this.getDataList();
              return true;
            }
          }).catch(err => {
            this.googleCode = '';
            return false;
          }).finally(() => {
            this.googleCode = '';
          });
        },
        onCancel: () => {
          this.googleCode = '';
        }
      });
    },
    // 注销用户
    logOutUser(row) {
      const _this = this;
      if (Number(row.totalAssets) > 0) {
        _this.$Modal.error({
          title: "温馨提示",
          content: "当前用户钱包有资产，暂不能删除，请联系管理员",
        });
        return;
      }

      this.$Modal.confirm({
        title: `温馨提示`,
        render: (h) => {
          return h('div', [
            h('p', '删除用户后无法恢复，请谨慎操作!'),
            h('Input', {
              props: {
                value: this.googleCode,
                placeholder: '请输入6位Google验证码',
                maxlength: 6
              },
              on: {
                input: (val) => { this.googleCode = val; }
              },
              style: { marginTop: '10px' }
            })
          ]);
        },
        onOk: () => {
          // 验证输入
          if (!this.googleCode) {
            this.$Message.error('请输入Google验证码');
            return false;
          }
          if (!/^\d{6}$/.test(this.googleCode)) {
            this.$Message.error('验证码必须是6位数字');
            return false;
          }
          // 调用接口
          return logoutUser({
            uid: row.id,
            id: row.id,
            phone: row.phone,
            googleCode: this.googleCode
          }).then(res => {
            if (res.success) {
              this.$Message.success("清除成功");
              this.clearSelectAll();
              this.getDataList();
              return true;
            }
          }).catch(err => {
            this.googleCode = '';
            return false;
          }).finally(() => {
            this.googleCode = '';
          });
        },
        onCancel: () => {
          this.googleCode = '';
        }
      });
    },
    showSelect(e) {
      this.selectList = e;
      this.selectList.length = e.length;
    },
    // 编辑
    edit(v) {
      for (let attr in v) {
        if (v[attr] == null) {
          v[attr] = "";
        }
      }
      let str = JSON.stringify(v);
      let data = JSON.parse(str);
      this.form = data;
      this.visible = true;
    },
    // 余额增减
    balanceEdit(v) {
      for (let attr in v) {
        if (v[attr] == null) {
          v[attr] = "";
        }
      }
      let str = JSON.stringify(v);
      let data = JSON.parse(str);
      this.form = data;
      this.balanceVisible = true;
    },
    // 余额增减
    megeVipUpdate(v) {
      for (let attr in v) {
        if (v[attr] == null) {
          v[attr] = "";
        }
      }
      let str = JSON.stringify(v);
      let data = JSON.parse(str);
      this.form = data;
      this.cooperativeVisible = true;
    },
    // 修改真实姓名
    updateRelame(v) {
      for (let attr in v) {
        if (v[attr] == null) {
          v[attr] = "";
        }
      }
      let str = JSON.stringify(v);
      let data = JSON.parse(str);
      this.form = data;
      this.removeRealNameVisible = true;
    },
    // 修改密码
    updatePwd(v) {
      for (let attr in v) {
        if (v[attr] == null) {
          v[attr] = "";
        }
      }
      let str = JSON.stringify(v);
      let data = JSON.parse(str);
      this.form = data;
      this.updatePwdVisible = true;
    },
    // 修改手机号
    updatePhone(v) {
      for (let attr in v) {
        if (v[attr] == null) {
          v[attr] = "";
        }
      }
      let str = JSON.stringify(v);
      let data = JSON.parse(str);
      this.form = data;
      this.updatePhoneVisible = true;
    },
    // 资金流水
    moneyRecordEdit(v) {
      for (let attr in v) {
        if (v[attr] == null) {
          v[attr] = "";
        }
      }
      let str = JSON.stringify(v);
      let data = JSON.parse(str);
      this.form = data;
      console.log(this.form);
      this.moneyRecordVisible = true;
    },
    handleSummary({ columns, data }) {
      const sums = {};
      columns.forEach((column, index) => {
        const key = column.key;
        if (key === "indexName") {
          sums[key] = {
            key,
            value: "小计",
          };
          return;
        }
        const targetKeys = [
          "investTotalIncome",
          "investTotalAmount",
          "totalWithdrawAmount",
          "totalArrivalAmount",
          "balance",
          "principal",
          "interest",
          "totalAssets",
          "fundBalance",
           "netWorth"
        ];
        const values = data.map((item) => Number(item[key]));
        if (
          !values.every((value) => isNaN(value)) &&
          targetKeys.includes(key)
        ) {
          const v = values.reduce((prev, curr) => {
            const value = Number(curr);
            if (!isNaN(value)) {
              return prev + curr;
            }
          }, 0);
          sums[key] = {
            key,
            value: toDecimal(v),
          };
        } else {
          sums[key] = {
            key,
            value: "",
          };
        }
      });

      return sums;
    },
    // 导出功能
    exportAll() {
      if (!this.dataList.length) {
        this.$Message.error("没有可导出的数据");
        return;
      }
      this.$Modal.confirm({
        title: `温馨提示`,
        content: `导出的数据总条数为：${this.dataList.length}条，确认导出么?`,
        loading: true,
        onOk: () => {
          const header = this.columns
            .filter((col) => col.key !== "selection" && col.key !== "action")
            .map((col) => col.title);
          const csvData = this.dataList.map((row, index) => {
            return this.columns
              .filter((col) => col.key !== "selection" && col.key !== "action")
              .map((col) => {
                let value = row[col.key] || "--";
                if (col.key === "isTest") {
                  value = getLabel(dictIsTrueStatus, row[col.key]);
                } else if (col.key === "nameAndPhone") {
                  value = `${row["firstName"] || '--'}/${row["firstPhone"] || '--'}`
                } else if (col.key === "isCertified") {
                  value = getLabel(dictIsAuthenticationStatus, row[col.key]);
                } else if (col.key === "status") {
                  value = value == 1 ? "冻结" : "启用";
                } else if (col.key === "isInvite") {
                  value = value == 1 ? "开启" : "关闭";
                } else if (col.key === "indexName") {
                  value = index + 1;
                } else if (col.key === "gender") {
                  if (row[col.key] == 0) {
                    value = "女";
                  } else if (row[col.key] == 1) {
                    value = "男";
                  } else {
                    value = "--";
                  }
                } else if (
                  col.key === "balance" ||
                  col.key === "totalPayAmount" ||
                  col.key === "totalWithdrawAmount" ||
                  col.key === "totalAssets" ||
                  col.key === "fundBalance"
                ) {
                  value = value ? toDecimal(value) : "0.00";
                }
                return `"${value}"`; // 确保值被引号包围
              })
              .join(",");
          });

          const csvContent = [header.join(","), ...csvData].join("\n");
          const blob = new Blob([`\ufeff${csvContent}`], {
            type: "text/csv;charset=utf-8;",
          }); // 加入 BOM
          const link = document.createElement("a");
          link.href = URL.createObjectURL(blob);
          link.setAttribute(
            "download",
            `会员列表_${getCurrentTimeString()}.csv`
          );
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          this.$Modal.remove();
        },
      });
    },
    listRestriction(){
      this.liftVisible = true;
    },
    updateFileds(value) {
      localStorage.setItem("userSelectedFields", JSON.stringify(value));
    },
    onInitSession() {
      // 在 mounted 中设置 selectedFields 默认显示所有字段
      const fields = localStorage.getItem("userSelectedFields");
      let filedsNew = [];
      try {
        filedsNew = JSON.parse(fields);
      } catch (e) {
        filedsNew = [];
      }
      if (filedsNew && filedsNew.length > 0) {
        const v = filedsNew;
        this.selectedFields = v;
      } else {
        this.selectedFields = this.columns.map((item) => item.key);
      }
      localStorage.setItem(
        "userSelectedFields",
        JSON.stringify(this.selectedFields)
      );
    },
    // 下级会员
    nextChild(row) {
      this.$router.push({
        name: "child-user",
        query: {
          pid: row.id,
          agentPid: row.id,
          phone: row.phone,
          backRoute: this.$route.name,
        },
      });
    },
  },
};
