<template>
  <div class="search">
    <Card>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="80" :model="searchForm" inline>
          <FormItem label="会员ID" prop="uid" class="form-item-box">
            <InputNumber
              :min="0"
              :max="999999999999999"
              v-model="searchForm.uid"
              class="inputWidth150"
              placeholder="请输入会员ID"
            />
          </FormItem>
          <FormItem label="真实姓名" prop="realName" class="form-item-box">
            <Input
              v-model="searchForm.realName"
              autocomplete="off"
              class="inputWidth150"
              :maxlength="16"
              placeholder="真实姓名"
            />
          </FormItem>
          <FormItem label="手机号" prop="phone" class="form-item-box">
            <InputNumber
              :min="0"
              :max="999999999999999"
              v-model="searchForm.phone"
              class="inputWidth150"
              placeholder="请输入手机号"
            />
          </FormItem>
          <FormItem label="拖账号" prop="isTest" class="form-item-box5">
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
          </FormItem>
          <FormItem label="升级时间" class="form-item-box">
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
} from "@/libs/dict";
import {
  userActiveLotteryRecord,
  userVipUpgradeRecord,
} from "@/api/member-api";
import { toDecimal } from "@/libs/util";
export default {
  name: "user-level-upgrade-record1",
  mixins: [mixins],
  data() {
    return {
      loading: true,
      selectDate: null,
      searchForm: {
        uid: null,
        realName: null, // 真实姓名
        phone: null, // 手机号
        startTime: null,
        endTime: null,
      },
      columns: [
        {
          type: "index",
          width: 60,
          align: "center",
        },
        {
          title: "用户ID",
          key: "uid",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.uid || "--");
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
          title: "真实姓名",
          key: "realName",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.realName || "--");
          },
        },
        {
          title: "VIP等级",
          key: "level",
          align: "center",
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.level || "--");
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
          title: "上级手机号",
          key: "parentPhone",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.parentPhone || "--");
          },
        },
        {
          title: "顶级手机号",
          key: "firstPhone",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.firstPhone || "--");
          },
        },
        {
          title: "升级奖励",
          key: "award",
          align: "center",
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.award) || "--");
          },
        },
        {
          title: "升级时间",
          key: "upTime",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", row.upTime || "--");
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
      userVipUpgradeRecord(this.searchForm).then((res) => {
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
