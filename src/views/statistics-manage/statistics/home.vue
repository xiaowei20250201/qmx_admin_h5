<template>
  <div class="statistics">
    <div>
      <Row :gutter="10" style="width: 100%; min-height: 370px; background: #bfbfbf; padding: 10px 10px 10px 10px; border-radius: 15px" :key="keyDate">
        <Col span="24" style="background: #1f1f1f; padding: 10px 5px; margin-bottom: 10px; border-radius: 10px; display: flex; justify-content: space-between; align-items: center;">
          <div style="float: left; cursor: pointer"  @click="restFn">
            <Icon
                type="md-refresh"
                size="18"
                style="margin-left: 5px; cursor: pointer; color: #fff"
            />
            <a style="padding-left: 10px; color: #fff; ">刷新全局报表数据</a>
          </div>
          <div style="float: right; margin-right: 20px;" >
            <DatePicker
                type="date"
                v-model="selectDate"
                :options="{ shortcuts: shortcutsDate() }"
                format="yyyy-MM-dd"
                placeholder="选择导出日期"
                style="width: 130px"
                :clearable="false"
            />
            <Button
                icon="md-exit"
                style="background: #888888; color: #fff; margin-left: 10px"
                @click="exportAll()"
            >导出业绩报表</Button
            >
          </div>
        </Col>
        <Col :span="6" :style="{ marginBottom: '10px' }" >
          <card1
              card-height="100"
              id="card1"
              prefix=""
              :end-val="statisticData.totalMembers || 0"
              title="总会员数"
              :image="require('@/assets/icon/vip.png')"
          />
        </Col>
        <Col
            :span="6"
            :style="{ marginBottom: '10px' }"
        >
          <card1
              card-height="100"
              id="card1_1"
              prefix=""
              :end-val="statisticData.positionsMembers || 0"
              title="总持仓人数"
              :image="require('@/assets/icon/member.png')"
          />
        </Col>
        <Col
            :span="6"
            :style="{ marginBottom: '10px' }"
        >
          <card1
              card-height="100"
              id="card1_user"
              prefix=""
              :end-val="statisticData.totalInvest || 0"
              title="总投资人数"
              :image="require('@/assets/icon/member.png')"
          />
        </Col>
        <Col
            :span="6"
            :style="{ marginBottom: '10px' }"
        >
          <card1
              card-height="100"
              id="card2"
              prefix=""
              :end-val="statisticData.totalEcologyPro || 0"
              title="总星辰计划产品数"
              :image="require('@/assets/icon/st11.png')"
          />
        </Col>
        <!--        <Col-->
        <!--            :span="6"-->
        <!--          :style="{ marginBottom: '10px' }"-->
        <!--        >-->
        <!--          <card1-->
        <!--            id="card3"-->
        <!--            prefix=""-->
        <!--            :end-val="statisticData.totalResearchPro || 0"-->
        <!--            title="总研究产品数"-->
        <!--            :image="require('@/assets/icon/yj11.png')"-->
        <!--            width="34px"-->
        <!--            height="34px"-->
        <!--          />-->
        <!--        </Col>-->
        <!--        <Col-->
        <!--            :span="4"-->
        <!--          :style="{ marginBottom: '10px' }"-->
        <!--        >-->
        <!--          <card1-->
        <!--            id="card4"-->
        <!--            prefix=""-->
        <!--            :end-val="statisticData.totalRecruit || 0"-->
        <!--            title="总招募数"-->
        <!--            :image="require('@/assets/icon/zm.png')"-->
        <!--            width="34px"-->
        <!--            height="34px"-->
        <!--          />-->
        <!--        </Col>-->
        <Col
            :span="6"
            :style="{ marginBottom: '10px' }"
        >
          <card1
              card-height="100"
              id="totalRecharge"
              prefix="$"
              :decimal-places="2"
              :end-val="statisticData.totalRecharge || 0"
              title="总充值"
              :image="require('@/assets/icon/zcz.png')"
          />
        </Col>
        <Col
            :span="6"
            :style="{ marginBottom: '10px' }"
        >
          <card1
              card-height="100"
              id="totalWithdrawal"
              prefix="$"
              :decimal-places="2"
              :end-val="statisticData.totalWithdrawal"
              title="总提现"
              :image="require('@/assets/icon/ztx.png')"
          />
        </Col>
        <Col
            :span="6"
            :style="{ marginBottom: '10px' }"
        >
          <card1
              card-height="100"
              id="principalTotal"
              prefix="$"
              :decimal-places="2"
              :end-val="statisticData.principalTotal"
              title="总返本金额"
              :image="require('@/assets/icon/fbicon.png')"
          />
        </Col>
        <Col
            :span="6"
            :style="{ marginBottom: '20px' }"
        >
          <card1
              card-height="100"
              id="interestTotal"
              prefix="$"
              :decimal-places="2"
              :end-val="statisticData.interestTotal"
              title="总分红利息"
              :image="require('@/assets/icon/lxicon.png')"
          />
        </Col>

        <Col :span="5" :style="{ marginBottom: '10px' }">
          <card1
              id="visit5"
              prefix="$"
              :decimal-places="2"
              :end-val="statisticData.totalFund || 0"
              title="收益池总资金"
              :image="require('@/assets/icon/zcz.png')"
          />
        </Col>
        <Col :span="5" :style="{ marginBottom: '10px' }">
          <card1
              id="visit1"
              p prefix="$"
              :decimal-places="2"
              :end-val="statisticData.rechargeToday || 0"
              title="今日充值"
              :image="require('@/assets/icon/zcz.png')"
              width="34px"
              height="34px"
          />
        </Col>
        <Col :span="5" :style="{ marginBottom: '10px' }">
          <card1
              id="visit2"
              prefix="$"
              :decimal-places="2"
              :end-val="statisticData.withdrawToday || 0"
              title="今日提现"
              :image="require('@/assets/icon/ztx.png')"
          />
        </Col>
        <Col :span="5" :style="{ marginBottom: '10px' }">
          <card1
              id="visit3"
              prefix="$"
              :decimal-places="2"
              :end-val="statisticData.principalTomorrow || 0"
              title="明日返本金额"
              :image="require('@/assets/icon/fbicon.png')"
          />
        </Col>
        <Col :span="4" :style="{ marginBottom: '10px' }">
          <card1
              id="visit4"
              prefix="$"
              :decimal-places="2"
              :end-val="statisticData.interestTomorrow || 0"
              title="明日分红利息"
              :image="require('@/assets/icon/lxicon.png')"
          />
        </Col>
      </Row>

      <Row :gutter="10">
        <Col
            :xs="24"
            :sm="24"
            :lg="24"
            :xl="24"
            :style="{ marginBottom: '10px', marginTop: '10px' }"
            :key="keyDate"
        >
          <visit-volume />
        </Col>
<!--        <Col-->
<!--            :xs="24"-->
<!--            :sm="24"-->
<!--            :lg="24"-->
<!--            :xl="10"-->
<!--            :style="{ marginBottom: '10px' }"-->
<!--        >-->
<!--          <visit-separation :statisticData="statisticData" />-->
<!--        </Col>-->
      </Row>

      <Row :gutter="10" style="width: 100%; background: #333; padding: 10px 5px 0px 5px; margin-bottom: 10px; border-radius: 15px" :key="keyDate">
        <Col :span="4" :style="{ marginBottom: '10px' }">
          <card1
              id="visit7"
              prefix=""
              :end-val="statisticData.firstRechargeTodayCount || 0"
              title="今日首存人数"
              :image="require('@/assets/icon/vip.png')"
              width="34px"
              height="34px"
          />
        </Col>

        <Col :span="4" :style="{ marginBottom: '10px' }">
          <card1
              id="visit8"
              prefix=""
              :end-val="statisticData.registerToday || 0"
              title="今日注册"
              :image="require('@/assets/icon/vip.png')"
              width="34px"
              height="34px"
          />
        </Col>
        <Col :span="4" :style="{ marginBottom: '10px' }">
          <card1
              id="visit9"
              prefix=""
              :end-val="statisticData.logInToday || 0"
              title="今日登陆"
              :image="require('@/assets/icon/vip.png')"
              width="34px"
              height="34px"
          />
        </Col>

        <Col :span="4" :style="{ marginBottom: '10px' }">
          <card1
              id="visit10"
              prefix=""
              :end-val="statisticData.certificationToday || 0"
              title="今日实名"
              :image="require('@/assets/icon/vip.png')"
              width="34px"
              height="34px"
          />
        </Col>

        <Col :span="4" :style="{ marginBottom: '10px' }">
          <card1
              id="visit11"
              prefix=""
              :end-val="statisticData.certificationCount || 0"
              title="累计实名"
              :image="require('@/assets/icon/vip.png')"
              width="34px"
              height="34px"
          />
        </Col>

        <Col :span="4" :style="{ marginBottom: '10px' }">
          <card1
              id="visit12"
              prefix=""
              :end-val="statisticData.threeDayAdd || 0"
              title="三日新增"
              :image="require('@/assets/icon/vip.png')"
              width="34px"
              height="34px"
          />
        </Col>

        <Col :span="4" :style="{ marginBottom: '10px' }">
          <card1
              id="visit13"
              prefix=""
              :end-val="statisticData.sevenDayAdd || 0"
              title="七日新增"
              :image="require('@/assets/icon/vip.png')"
              width="34px"
              height="34px"
          />
        </Col>

        <Col :span="4" :style="{ marginBottom: '10px' }">
          <card1
              id="visit14"
              prefix=""
              :end-val="statisticData.sevenDayActive || 0"
              title="七日活跃"
              :image="require('@/assets/icon/vip.png')"
              width="34px"
              height="34px"
          />
        </Col>

        <Col :span="4" :style="{ marginBottom: '10px' }">
          <card1
              id="visit15"
              prefix=""
              :end-val="statisticData.monthActive || 0"
              title="月活跃"
              :image="require('@/assets/icon/vip.png')"
              width="34px"
              height="34px"
          />
        </Col>
      </Row>
    </div>
  </div>
</template>

<script>
import { Button } from "view-design";
import { exportAllPort } from "@/api/app-api";
import { formatDateYDM, getCurrentTimeString } from "@/libs/util";
import { shortcutsDate } from "@/libs/shortcuts";
import visitSeparation from "@views/statistics-manage/statistics/components/visitSeparation.vue";
import visitVolume from "@views/statistics-manage/statistics/components/visitVolume.vue";
import card1 from "@views/my-components/widget/card1.vue";
import cardApp from "./components/cardApp.vue";
import cardCus from "@/views/my-components/widget/cardCus.vue";
import { statisticsApi } from "@/api/app-api";
import { toDecimal } from "@/libs/util";

export default {
  name: "home",
  components: {
    Button,
    visitVolume,
    visitSeparation,
    card1,
    cardCus,
    cardApp,
    // UserStatistics,
  },
  data() {
    return {
      keyDate: new Date().getTime(),

      selectDate: this.getYesterday(), // 默认选择为昨天

      showVideo: false,
      statisticData: {
        totalMembers: 0, // 总会员数
        totalEcologyPro: 0, // 总生态产品数量
        totalResearchPro: 0, // 总研究产品数量
        totalRecruit: 0, // 总招募数
        totalRecharge: 0, // 总充值
        totalArrivalAmount: 9, // 总到账就是总充值
        totalWithdrawal: 0, // 总提现
        classificationStatistics: 0, // 当前分类总记录数
        databaseDataVolume: 0, // 数据库表数据
        occupyingSpace: "0GB", //  占用空间
        numberOfAttachments: 0, // 附件数量
        attachmentSize: "0GB", //  附件大小
        numberOfImages: 0, // 图片数量
        imageSize: "0GB", //  图片大小
        interestTotal: 0, //  总的分红利息
        principalTotal: 0, //  总的返本金额
      },
    };
  },
  methods: {
    toDecimal,
    getStatisticsApi() {
      statisticsApi().then((res) => {
        if (res.code === 200) {
          if (res.result) {
            this.statisticData.occupyingSpace =
                res.result.occupyingSpace + "GB";
            this.statisticData.attachmentSize =
                res.result.attachmentSize + "GB";
            this.statisticData.imageSize = res.result.imageSize + "GB";
            this.statisticData = res.result;
          }
        }
      });
    },
    shortcutsDate() {
      return shortcutsDate;
    },
    getYesterday() {
      const date = new Date();
      date.setDate(date.getDate() - 1); // 设置为昨天
      return date;
    },
    restFn(){
      this.keyDate = new Date().getTime();
      this.getStatisticsApi();
      this.$Message.success("刷新成功");
    },
    exportAll() {
      this.$Modal.confirm({
        title: `温馨提示`,
        content: `确认导出日期为：${formatDateYDM(this.selectDate)}的报表吗?`,
        loading: true,
        onOk: async () => {
          try {
            const res = await exportAllPort({
              downloadTime: this.selectDate
                ? formatDateYDM(this.selectDate)
                : this.selectDate,
            });
            this.$Modal.remove(); // 移除模态框
            if (!res) {
              this.$Message.error("导出失败");
              return;
            }
            // 假设 res.data 是 Blob 数据，直接下载
            const url = window.URL.createObjectURL(new Blob([res]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute(
              "download",
              `报表_${formatDateYDM(this.selectDate)}.csv`
            ); // 指定下载文件名
            document.body.appendChild(link);
            link.click(); // 触发下载
            link.remove(); // 清理
            window.URL.revokeObjectURL(url); // 释放 Blob URL
            this.$Message.success("导出成功");
          } catch (e) {}
        },
      });
    },
  },
  mounted() {
    this.getStatisticsApi();
  },
};
</script>
<style lang="less">
@import "./index.less";
</style>
<style lang="less">
.home-box {
  padding-top: 10px;
  .ivu-tabs-bar {
    margin-bottom: 5px !important;
  }
  .ivu-tabs-tab {
    border-radius: 0;
    background: #fff;
    padding: 5px 33px 4px !important;
  }
  .ivu-tabs-tab-active {
    border-top: 1px solid #3399ff;
    background: #2d8cf0 !important;
    color: #fff !important;
  }
}
</style>
