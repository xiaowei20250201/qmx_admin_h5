<template>
  <div>
    <Card>
      <p slot="title" class="card-title">
        <Icon type="ios-stats" style="margin-right: 5px" />充值 / 提现 / 注册 /
        登录 / 新增 / 活跃 统计
      </p>
      <Row :gutter="10" style="height: 320px">
        <Col
          :xs="24"
          :sm="24"
          :md="12"
          :lg="12"
          :style="{ marginBottom: '6px' }"
        >
          <card-small
            icon="logo-usd"
            title="今日充值"
            background-color="#8950fc"
            :value="statisticData['rechargeToday']"
          />
        </Col>
        <Col
          :xs="24"
          :sm="24"
          :md="12"
          :lg="12"
          :style="{ marginBottom: '6px' }"
        >
          <card-small
            activeColor="#2db7f5"
            icon="logo-usd"
            background-color="#8950fc"
            title="今日提现"
            :value="statisticData['withdrawToday']"
          />
        </Col>
        <Col
          :xs="24"
          :sm="24"
          :md="12"
          :lg="12"
          :style="{ marginBottom: '6px' }"
        >
          <card-small
            activeColor="#19be6b"
            icon="logo-usd"
            background-color="#ff9900"
            title="明日返本金额"
            :value="statisticData['principalTomorrow']"
          />
        </Col>
        <Col
          :xs="24"
          :sm="24"
          :md="12"
          :lg="12"
          :style="{ marginBottom: '6px' }"
        >
          <card-small
            activeColor="#19be6b"
            icon="logo-usd"
            background-color="#ff9900"
            title="明日分红利息"
            :value="statisticData['interestTomorrow']"
          />
        </Col>
        <Col
          :xs="24"
          :sm="24"
          :md="12"
          :lg="12"
          :style="{ marginBottom: '6px' }"
        >
          <card-small
            icon="ios-pie-outline"
            title="收益池总资金"
            background-color="#19be6b"
            :value="statisticData['totalFund']"
          />
        </Col>
        <Col
          :xs="24"
          :sm="24"
          :md="12"
          :lg="12"
          :style="{ marginBottom: '6px' }"
        >
          <card-small
            icon="md-person"
            title="今日首存人数"
            background-color="#19be6b"
            :value="statisticData['firstRechargeTodayCount']"
          />
        </Col>
        <Col
          :xs="24"
          :sm="24"
          :md="24"
          :lg="12"
          :style="{ marginBottom: '6px' }"
        >
          <card-small
            activeColor="#19be6b"
            icon="md-person-add"
            background-color="#ef4e63"
            title="今日注册"
            :value="statisticData['registerToday']"
          />
        </Col>
        <Col
          :xs="24"
          :sm="24"
          :md="12"
          :lg="12"
          :style="{ marginBottom: '6px' }"
        >
          <card-small
            activeColor="#19be6b"
            icon="md-tablet-portrait"
            background-color="#ef4e63"
            title="今日登录"
            :value="statisticData['logInToday']"
          />
        </Col>
        <Col
          :xs="24"
          :sm="24"
          :md="12"
          :lg="12"
          :style="{ marginBottom: '6px' }"
        >
          <card-small
            activeColor="#19be6b"
            icon="ios-trending-up"
            background-color="#8950fc"
            title="今日实名"
            :value="statisticData['certificationToday']"
          />
        </Col>
        <Col
          :xs="24"
          :sm="24"
          :md="12"
          :lg="12"
          :style="{ marginBottom: '6px' }"
        >
          <card-small
            activeColor="#19be6b"
            icon="ios-trending-up"
            background-color="#8950fc"
            title="累计实名"
            :value="statisticData['certificationCount']"
          />
        </Col>
        <Col
          :xs="24"
          :sm="24"
          :md="12"
          :lg="12"
          :style="{ marginBottom: '6px' }"
        >
          <card-small
            activeColor="#19be6b"
            icon="ios-trending-up"
            background-color="#19be6b"
            title="三日新增"
            :value="statisticData['threeDayAdd']"
          />
        </Col>
        <Col
          :xs="24"
          :sm="24"
          :md="12"
          :lg="12"
          :style="{ marginBottom: '6px' }"
        >
          <card-small
            activeColor="#19be6b"
            icon="md-trending-up"
            background-color="#19be6b"
            title="七日新增"
            :value="statisticData['sevenDayAdd']"
          />
        </Col>
        <Col
          :xs="24"
          :sm="24"
          :md="12"
          :lg="12"
          :style="{ marginBottom: '6px' }"
        >
          <card-small
            activeColor="#19be6b"
            icon="md-people"
            title="七日活跃"
            :value="statisticData['sevenDayActive']"
          />
        </Col>
        <Col
          :xs="24"
          :sm="24"
          :md="12"
          :lg="12"
          :style="{ marginBottom: '6px' }"
        >
          <card-small
            activeColor="#19be6b"
            icon="ios-people"
            title="月活跃"
            :value="statisticData['monthActive']"
          />
        </Col>
      </Row>
    </Card>
  </div>
</template>

<script>
import cardSmall from "./cardSmall.vue";

export default {
  name: "visitSeparation",
  props: ["statisticData"],
  components: { cardSmall },
  data() {
    return {};
  },
  methods: {},
  mounted() {},
};
</script>
