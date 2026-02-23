<template>
  <div>
    <Card>
      <div slot="title">
        <div class="edit-head">
          <a @click="closeCurrentPage" class="back-title">
            <Icon type="ios-arrow-back" />
            返回
          </a>
          <div class="head-name">【 {{ $route.query.phone }} 】的下级会员</div>
          <span></span>
          <a @click="closeCurrentPage" class="window-close">
            <Icon type="ios-close" size="31" class="ivu-icon-ios-close" />
          </a>
        </div>
      </div>
      <div>
        <Row v-show="openSearch" @keydown.enter.native="handleSearch">
          <Form
            ref="searchForm"
            :label-width="90"
            :model="searchForm"
            inline
            label-colon
          >
            <FormItem label="会员ID" prop="uid" class="form-item-box5">
              <input-number-value
                v-model="searchForm.uid"
                placeholder="请输入会员ID"
                width="150"
              />
            </FormItem>
            <FormItem label="真实姓名" prop="realname" class="form-item-box5">
              <Input
                v-model="searchForm.realname"
                class="inputWidth150"
                placeholder="请输入真实姓名"
                type="text"
                clearable
              />
            </FormItem>
            <FormItem label="手机号" prop="phone" class="form-item-box5">
              <input-number-value
                v-model="searchForm.phone"
                placeholder="请输入手机号"
                width="150"
              />
            </FormItem>
            <FormItem label="上级手机号" prop="pidPhone" class="form-item-box5">
              <input-number-value
                v-model="searchForm.pidPhone"
                placeholder="请输入上级手机号"
                width="150"
              />
            </FormItem>
            <span v-if="drop">
              <FormItem
                  label="顶级手机号"
                  prop="firstPhone"
                  class="form-item-box5"
              >
              <input-number-value
                  v-model="searchForm.firstPhone"
                  placeholder="请输入顶级手机号"
                  width="150"
              />
              </FormItem>
              <FormItem label="拖账号" prop="isTest" class="form-item-box5">
                <Select
                  v-model="searchForm.isTest"
                  class="inputWidth150"
                  placeholder="请选择"
                  clearable
                >
                  <Option
                    :key="item.code"
                    :value="Number(item.code)"
                    v-for="item in dictIsTrueStatus"
                    >{{ item.label }}</Option
                  >
                </Select>
              </FormItem>
              <FormItem
                label="认证状态"
                prop="isCertified"
                class="form-item-box5"
              >
                <Select
                  v-model="searchForm.isCertified"
                  placeholder="请选择"
                  class="inputWidth150"
                  clearable
                >
                  <Option
                    :value="Number(item.code)"
                    v-for="item in dictIsAuthenticationStatus"
                    :key="item.code"
                  >
                    {{ item.label }}
                  </Option>
                </Select>
              </FormItem>
              <FormItem label="会员状态" prop="status" class="form-item-box5">
                <Select
                  v-model="searchForm.status"
                  class="inputWidth150"
                  placeholder="请选择"
                  clearable
                >
                  <Option :value="0">正常</Option>
                  <Option :value="1">冻结</Option>
                </Select>
              </FormItem>
              <FormItem label="邀请码" prop="invite" class="form-item-box5">
                <Input
                  v-model="searchForm.invite"
                  class="inputWidth150"
                  placeholder="请输入邀请码"
                  type="text"
                  clearable
                />
              </FormItem>
              <FormItem label="层级" prop="level" class="form-item-box5">
                <input-number-value
                  v-model="searchForm.level"
                  placeholder="请输入层级"
                  width="150"
                />
              </FormItem>
              <FormItem label="VIP等级" prop="vip" class="form-item-box5">
                <input-number-value
                  v-model="searchForm.vip"
                  placeholder="请输入VIP等级"
                  width="150"
                />
              </FormItem>
              <FormItem
                label="合作等级"
                prop="cooperativeEquityLevel"
                class="form-item-box5"
              >
                <input-number-value
                  v-model="searchForm.cooperativeEquityLevel"
                  placeholder="请输入合作等级"
                  width="150"
                />
              </FormItem>
              <FormItem label="注册IP" prop="registerIp" class="form-item-box5">
                <Input
                  v-model="searchForm.registerIp"
                  class="inputWidth150"
                  placeholder="请输入注册IP"
                  type="text"
                  clearable
                />
              </FormItem>
              <FormItem label="登录IP" prop="loginIp" class="form-item-box5">
                <Input
                  v-model="searchForm.loginIp"
                  class="inputWidth150"
                  placeholder="请输入登录IP"
                  type="text"
                  clearable
                />
              </FormItem>
              <FormItem label="余额" class="form-item-box5">
                <Row>
                  <Col>
                    <FormItem prop="balanceStart" class="form-item-box5">
                      <input-number-value
                        v-model="searchForm.balanceStart"
                        placeholder="开始"
                        width="80"
                      />
                    </FormItem>
                  </Col>
                  <Col> - &nbsp;</Col>
                  <Col>
                    <FormItem prop="balanceEnd" class="form-item-box5">
                      <input-number-value
                        v-model="searchForm.balanceEnd"
                        placeholder="结束"
                        width="80"
                      />
                    </FormItem>
                  </Col>
                </Row>
              </FormItem>
              <FormItem label="代收本金" class="form-item-box5">
                <Row>
                  <Col>
                    <FormItem prop="principalStart" class="form-item-box5">
                      <input-number-value
                        v-model="searchForm.principalStart"
                        placeholder="开始"
                        width="80"
                      />
                    </FormItem>
                  </Col>
                  <Col> - &nbsp;</Col>
                  <Col>
                    <FormItem prop="principalEnd" class="form-item-box5">
                      <input-number-value
                        v-model="searchForm.principalEnd"
                        placeholder="结束"
                        width="80"
                      />
                    </FormItem>
                  </Col>
                </Row>
              </FormItem>
              <FormItem label="代收利息" class="form-item-box5">
                <Row>
                  <Col>
                    <FormItem prop="interestStart" class="form-item-box5">
                      <input-number-value
                        v-model="searchForm.interestStart"
                        placeholder="开始"
                        width="80"
                      />
                    </FormItem>
                  </Col>
                  <Col> - &nbsp;</Col>
                  <Col>
                    <FormItem prop="interestEnd" class="form-item-box5">
                      <input-number-value
                        v-model="searchForm.interestEnd"
                        placeholder="结束"
                        width="80"
                      />
                    </FormItem>
                  </Col>
                </Row>
              </FormItem>
              <FormItem label="收益池余额" class="form-item-box5">
              <Row>
                <Col>
                  <FormItem prop="fundBalanceStart" class="form-item-box5">
                    <input-number-value
                        v-model="searchForm.fundBalanceStart"
                        placeholder="开始"
                        width="80"
                    />
                  </FormItem>
                </Col>
                <Col> - &nbsp;</Col>
                <Col>
                  <FormItem prop="fundBalanceEnd" class="form-item-box5">
                    <input-number-value
                        v-model="searchForm.fundBalanceEnd"
                        placeholder="结束"
                        width="80"
                    />
                  </FormItem>
                </Col>
              </Row>
            </FormItem>
            <FormItem label="注册时间" class="form-item-box5">
                <DatePicker
                    :editable="false"
                    v-model="selectDate"
                    :options="{ shortcuts: shortcuts() }"
                    class="inputWidth200"
                    format="yyyy-MM-dd"
                    placeholder="选择起-始时间"
                    type="daterange"
                    @on-change="selectDateRange"
                    clearable
                />
             </FormItem>
            <FormItem label="充提时间" class="form-item-box5">
              <DatePicker
                  :editable="false"
                  v-model="selectDate3"
                  :options="{ shortcuts: shortcuts() }"
                  class="inputWidth200"
                  format="yyyy-MM-dd"
                  placeholder="选择起-始时间"
                  type="daterange"
                  @on-change="selectDate3Range"
                  clearable
              />
            </FormItem>
            </span>
            <FormItem class="br" :label-width="10">
              <Button icon="ios-search" type="primary" @click="handleSearch"
                >搜索</Button
              >
              <Button @click="handleReset2">重置</Button>
              <a class="drop-down" @click="dropDown">
                {{ dropDownContent }}
                <Icon :type="dropDownIcon"></Icon>
              </a>
            </FormItem>
          </Form>
        </Row>
        <div
          class="operation"
          style="width: 100%; overflow: hidden; padding-bottom: 10px"
        >
          <div style="float: left">
            <Button
              @click="closeCurrentPage"
              type="primary"
              icon="ios-arrow-back"
            >
              返回
            </Button>
            <!--          <Button icon="md-add" type="primary" @click="addVisible = true"-->
            <!--            >注册</Button-->
            <!--          >-->
            <!--          <Button-->
            <!--            icon="md-add"-->
            <!--            type="warning"-->
            <!--            style="margin-right: 20px"-->
            <!--            @click="addBatchVisible = true"-->
            <!--            >批量注册</Button-->
            <!--          >-->
            <Button
              icon="ios-lock-outline"
              @click="batchAll(1)"
              style="background: #888888; color: #fff"
              >冻结账号</Button
            >
            <Button
              type="success"
              icon="ios-switch"
              @click="batchAll(0)"
              style="margin-right: 20px"
              >解冻账号</Button
            >
            <Button
              icon="ios-switch"
              style="background: #888888; color: #fff"
              @click="batchInviteAll(0)"
              >关闭邀请</Button
            >
            <Button
              icon="ios-switch"
              type="success"
              style="margin-right: 20px"
              @click="batchInviteAll(1)"
              >打开邀请</Button
            >

            <Button
              icon="md-exit"
              style="background: #888888; color: #fff; margin-right: 20px"
              @click="exportAll()"
              >导出</Button
            >
            <Button
                v-has="'output'"
                icon="ios-remove-circle-outline"
                style="background: #111; color: #fff; margin-right: 20px"
                @click="listRestriction()"
            >解除限制</Button
            >
          </div>
          <div v-has="'view'" style="float: right; margin-top: 10px">
            <Tag color="red" size="medium"
            >净资产: ${{ toDecimal(totalProfitTotalAmount) }}</Tag
            >
            <Tag color="purple" size="medium"
            >充值: ${{ toDecimal(totalArrivalAmount) }}</Tag
            >
            <Tag color="purple" size="medium"
            >提现: ${{ toDecimal(pageWithdrawAmount) }}</Tag
            >
            <Tag color="purple" size="medium" style="margin-right: 15px"
            >研发: ${{ toDecimal(totalInvestTotalAmount) }}</Tag
            >
            <Tag color="cyan" size="medium"
            >总待收本金: ${{ toDecimal(pagePrincipal) }}</Tag
            >
            <Tag color="cyan" size="medium"
            >总待收利息: ${{ toDecimal(pageInterest) }}</Tag
            >
          </div>
        </div>
        <Alert v-show="openTip" class="alert-container">
          <div
            style="
              display: flex;
              justify-content: space-between;
              align-items: center;
            "
          >
            <div>
              已选择
              <span class="select-count">{{ this.selectList.length }}</span> 项
              <a class="select-clear" @click="clearSelectAll">清空</a>
            </div>
            <div>
              筛选显示：
              <Select
                size="small"
                v-model="selectedFields"
                multiple
                :max-tag-count="2"
                style="width: 250px"
                placeholder="选择显示字段"
                @on-change="updateFileds"
              >
                <Option
                  v-for="field in columns"
                  :key="field.key"
                  :value="field.key"
                >
                  {{ field.title }}
                </Option>
              </Select>
            </div>
          </div>
        </Alert>
        <Table
          style="overflowy: auto"
          ref="table"
          :columns="filteredColumns"
          :data="dataList"
          :loading="loading"
          border
          sortable="custom"
          @on-selection-change="showSelect"
          class="table-wrapper"
          show-summary
          :summary-method="handleSummary"
        />
        <Row class="page" justify="end" type="flex" style="margin-top: 20px">
          <Page
            :current="searchForm.page"
            :page-size="searchForm.pageSize"
            :page-size-opts="[10, 15, 20, 50, 100, 200, 300, 500]"
            :total="total"
            show-elevator
            show-sizer
            show-total
            size="small"
            @on-change="changePage"
            @on-page-size-change="changePageSize"
          ></Page>
        </Row>
      </div>
    </Card>

    <!--编辑用户信息-->
    <editModal v-model="visible" :data="form" @on-submit="getDataList" />
    <!--新增用户信息-->
    <addModal v-model="addVisible" @on-submit="getDataList" />
    <!--余额增减-->
    <balanceModal
      v-model="balanceVisible"
      :data="form"
      @on-submit="getDataList"
    />

    <!--资金流水-->
    <moneyRecordModal
      v-model="moneyRecordVisible"
      :data="form"
      @on-submit="getDataList"
    />
    <!--合作权益等级跳转-->
    <cooperative-modal
      v-model="cooperativeVisible"
      :data="form"
      @on-submit="getDataList"
    />
    <!--批量新增用户-->
    <add-test-user-modal v-model="addBatchVisible" @on-submit="handleReset2" />
    <!--修改实名-->
    <edit-rename-modal
      :data="form"
      v-model="removeRealNameVisible"
      @on-submit="getDataList"
    />
    <!--修改密码-->
    <update-pwd-modal
      v-model="updatePwdVisible"
      :data="form"
      @on-submit="getDataList"
    />
    <!--修改手机号-->
    <update-phone-modal
        v-model="updatePhoneVisible"
        :data="form"
        @on-submit="getDataList"
    />
    <!--解除限制-->
    <liftRestrictionsModal v-model="liftVisible" @on-submit="handleReset" />
  </div>
</template>

<script>
import mixinUser from "./index";
import { getMemberList } from "@/api/member-api";
import mixins from "@views/mixins";
import { ipPatternVid, toDecimal } from "../../../libs/util";
import permissionsMins from "@views/permissionsMins";
import { tableHeight } from "@/libs/dict";
import InputNumberValue from "@views/my-components/xboot/input-number-value.vue";

export default {
  name: "childUser",
  components: { InputNumberValue },
  mixins: [mixinUser, mixins, permissionsMins],
  data() {
    return {
      drop: false,
      dropDownContent: "展开",
      dropDownIcon: "ios-arrow-down",
      backRoute: "",
      searchForm: {
        page: 1,
        pageSize: 15,
      },
    };
  },
  methods: {
    tableHeight() {
      return tableHeight;
    },
    toDecimal,
    getDataList() {
      if (this.searchForm.loginIp && ipPatternVid(this.searchForm.loginIp)) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "请输入合法的登录IP地址/IPv4/IPv6",
        });
        return;
      }
      if (
        this.searchForm.registerIp &&
        ipPatternVid(this.searchForm.registerIp)
      ) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "请输入合法的注册IP地址/IPv4/IPv6",
        });
        return;
      }
      // 多条件搜索用户列表
      this.loading = true;
      this.clearSelectAll();
      getMemberList(this.searchForm).then((res) => {
        this.loading = false;
        if (res.success) {
          this.dataList = res.result.pageInfoVO.records;
          this.total = res.result.pageInfoVO.total;
          // this.totalPayAmount = res.result.totalPayAmount;
          // this.totalWithdrawAmount = res.result.totalWithdrawAmount;
          // this.pagePayAmount = res.result.pagePayAmount; // 当前页充值
          this.totalArrivalAmount = res.result.totalArrivalAmount; // 总到账就是总充值
          this.pageWithdrawAmount = res.result.totalWithdrawAmount; // 统计总提现金额 pageWithdrawAmount
          this.pagePrincipal = res.result.pagePrincipal; // 待收本金
          this.pageInterest = res.result.pageInterest; // 待收利息
          this.totalInvestTotalAmount = res.result.totalInvestTotalAmount; // 总投资额
          this.totalProfitTotalAmount = res.result.totalProfitTotalAmount; // 总业绩
          if (this.dataList.length == 0 && this.searchForm.page > 1) {
            this.searchForm.page -= 1;
            this.getDataList();
          }
        }
      });
    },
    // 关闭当前页面
    closeCurrentPage() {
      this.$store.commit("removeTag", "add");
      localStorage.pageOpenedList = JSON.stringify(
        this.$store.state.app.pageOpenedList
      );
      this.$router.push({
        name: this.backRoute,
      });
      this.searchForm.agentPid = null;
    },
  },
  watch: {
    $route(to, from) {
      if (to.name == "child-user") {
        this.$refs.searchForm.resetFields();
        this.searchForm.page = 1;
        this.searchForm.pageSize = 15;
        this.selectDate = null;
        this.searchForm.startDate = "";
        this.searchForm.endDate = "";
        this.clearSelectAll();
        this.searchForm.agentPid = to.query.agentPid;
        this.getDataList();
      }
    },
  },
  mounted() {
    this.backRoute = this.$route.query.backRoute;
    this.searchForm.agentPid = this.$route.query.agentPid;
    // 在 mounted 中设置 selectedFields 默认显示所有字段
    this.onInitSession();
    this.getDataList();
  },
};
</script>
