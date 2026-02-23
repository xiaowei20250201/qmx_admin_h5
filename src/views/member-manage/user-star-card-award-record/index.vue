<template>
  <div class="search">
    <Card>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="80" :model="searchForm" inline>
          <FormItem label="会员ID" prop="uid" class="form-item-box">
            <Input
              v-model="searchForm.uid"
              type="number"
              class="inputWidth180"
              placeholder="请输入会员ID"
            />
          </FormItem>
          <FormItem label="真实姓名" prop="realName" class="form-item-box">
            <Input
              v-model="searchForm.realName"
              autocomplete="off"
              class="inputWidth180"
              :maxlength="16"
              placeholder="真实姓名"
              clearable
            />
          </FormItem>
          <FormItem label="手机号" prop="phone" class="form-item-box">
            <Input
              type="number"
              v-model="searchForm.phone"
              class="inputWidth180"
              placeholder="请输入手机号"
            />
          </FormItem>
          <FormItem label="卡名称" prop="cardName" class="form-item-box">
            <Input
              v-model="searchForm.cardName"
              autocomplete="off"
              class="inputWidth180"
              :maxlength="16"
              placeholder="请输入卡名称"
              clearable
            />
          </FormItem>
          <!--<FormItem label="奖励名称" prop="awardName" class="form-item-box">
            <Input
              v-model="searchForm.awardName"
              autocomplete="off"
              class="inputWidth180"
              :maxlength="16"
              placeholder="请输入奖励名称"
              clearable
            />
          </FormItem>-->
          <!--<FormItem label="拖账号" prop="isTest" class="form-item-box5">
            <Select
                v-model="searchForm.isTest"
                class="inputWidth150"
                placeholder="请选择"
            >
              <Option
                  :key="item.code"
                  :value="Number(item.code)"
                  v-for="item in dictIsTrueStatus()"
              >{{ item.label }}</Option
              >
            </Select>
          </FormItem>-->
          <FormItem label="奖励日期" class="form-item-box">
            <DatePicker
              :editable="false"
              v-model="selectDate"
              :options="{ shortcuts: shortcuts() }"
              class="inputWidth180"
              format="yyyy-MM-dd"
              placeholder="选择起-始时间"
              type="daterange"
              @on-change="selectDateRange"
            />
          </FormItem>
          <FormItem class="br" style="margin-left: -35px">
            <Button icon="ios-search" type="primary" @click="handleSearch"
              >搜索</Button
            >
            <Button @click="handleReset">重置</Button>
          </FormItem>
        </Form>
      </Row>
      <Table
        style="overflowy: auto"
        ref="table"
        :columns="columns"
        :data="dataList"
        :loading="loading"
        border
      ></Table>
      <Row class="page" justify="end" type="flex">
        <Page
          :current="searchForm.page"
          :page-size="searchForm.pageSize"
          :page-size-opts="[10, 20, 50]"
          :total="total"
          show-elevator
          show-sizer
          show-total
          size="small"
          @on-change="changePage"
          @on-page-size-change="changePageSize"
        ></Page>
      </Row>
    </Card>
  </div>
</template>

<script>
import mixins from "@views/mixins";
import {
  getLabel,
  getLabelColor,
  tableHeight,
  dictIsTrueStatus,
  dictStarCardType,
  signInTypeChild,
  dailyTaskTypeChild,
  starPlanTypeChild,
  starGroupBuyingTypeChild,
  exclusiveDictType,
} from "@/libs/dict";
import {
  userStarCardAwardRecords,
} from "@/api/member-api";
import { toDecimal } from "@/libs/util";

export default {
  name: "user-star-card-award-record",
  mixins: [mixins],
  data() {
    return {
      loading: true,
      selectDate: null,
      searchForm: {
        uid: null,
        realName: undefined, // 真实姓名
        phone: null, // 手机号
        cardName: undefined, // 卡名称
        // awardName: undefined, // 奖励名称
        startTime: undefined,
        endTime: undefined,
      },
      columns: [
        {
          type: "index",
          width: 60,
          align: "center",
        },
        {
          title: "会员ID",
          key: "uid",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.uid || "--");
          },
        },
        {
          title: "卡名称",
          key: "cardName",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.cardName || "--");
          },
        },
        {
          title: "卡片数量",
          key: "awardCount",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.awardCount || "--");
          },
        },
        {
          title: "奖励类型",
          key: "awardType",
          align: "center",
          width: 180,
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(dictStarCardType, row.awardType),
                  },
                },
                getLabel([...signInTypeChild, ...dailyTaskTypeChild, ...starPlanTypeChild, ...starGroupBuyingTypeChild, ...exclusiveDictType], row.awardType)
              ),
            ]);
          },
        },

        {
          title: "奖励名称",
          key: "awardName",
          align: "center",
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.awardName || "--");
          },
        },
        {
          title: "真实姓名",
          key: "realName",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.realName || "--");
          },
        },
        {
          title: "手机号",
          key: "phone",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.phone || "--");
          },
        },
        {
          title: "奖励日期",
          key: "awardDate",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", row.awardDate || "--");
          },
        },
      ],
    };
  },
  methods: {
    dictIsTrueStatus() {
      return dictIsTrueStatus
    },
    tableHeight() {
      return tableHeight;
    },
    selectDateRange(v) {
      if (v) {
        this.searchForm.startTime = v[0] ? v[0] + " 00:00:00" : null;
        this.searchForm.endTime = v[1] ? v[1] + " 23:59:59" : null;
      }
    },
    changePage(v) {
      this.searchForm.page = v;
      this.getDataList();
    },
    changePageSize(v) {
      this.searchForm.pageSize = v;
      this.getDataList();
    },
    getDataList() {
      // 多条件搜索用户列表
      this.loading = true;
      userStarCardAwardRecords(this.searchForm).then((res) => {
        this.loading = false;
        if (res.code === 200) {
          this.dataList = res.result.records;
          this.total = res.result.total;
          if (this.dataList.length == 0 && this.searchForm.page > 1) {
            this.searchForm.page -= 1;
            this.getDataList();
          }
        }
      });
    },
    handleSearch() {
      this.searchForm.page = 1;
      this.getDataList();
    },
    handleReset() {
      this.$refs.searchForm.resetFields();
      this.searchForm.page = 1;
      this.searchForm.pageSize = 10;
      this.selectDate = null;
      this.searchForm.startTime = null;
      this.searchForm.endTime = null;
      this.getDataList();
    },
  },
  mounted() {
    this.getDataList();
  },
};
</script>
