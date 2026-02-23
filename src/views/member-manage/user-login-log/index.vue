<template>
  <div class="search">
    <Card>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="90" :model="searchForm" inline>
          <FormItem label="会员UID" prop="uid" class="form-item-box">
            <InputNumber
              :min="0"
              :max="999999999999999"
              v-model="searchForm.uid"
              class="inputWidth180"
              placeholder="请输入会员ID"
            />
          </FormItem>
          <FormItem label="手机号" prop="phone" class="form-item-box">
            <InputNumber
              :min="0"
              :max="999999999999999"
              v-model="searchForm.phone"
              class="inputWidth180"
              placeholder="请输入手机号"
            />
          </FormItem>
          <!--          <FormItem label="设备号" prop="deviceId" class="form-item-box">-->
          <!--            <Input-->
          <!--              v-model="searchForm.deviceId"-->
          <!--              class="inputWidth180"-->
          <!--              clearable-->
          <!--              placeholder="请输入设备号"-->
          <!--              type="text"-->
          <!--            />-->
          <!--          </FormItem>-->
          <FormItem label="登录IP" prop="ip" class="form-item-box">
            <Input
              v-model="searchForm.ip"
              class="inputWidth180"
              clearable
              placeholder="请输入登录IP"
              type="text"
            />
          </FormItem>
          <FormItem label="登录时间" class="form-item-box">
            <DatePicker
              :editable="false"
              v-model="selectDate"
              :options="{ shortcuts: shortcuts() }"
              class="inputWidth180"
              clearable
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
import { cooperativeEquityLevelRecords, userLoginLog } from "@/api/member-api";
import { tableHeight } from "@/libs/dict";
import {
  convertEmptyStringsToNull,
  ipPatternVid,
  toDecimal,
} from "@/libs/util";
export default {
  name: "user-login-log",
  mixins: [mixins],
  data() {
    return {
      loading: true,
      selectDate: null,
      dataList: [], // 添加这行
      total: 0, // 添加这行
      searchForm: {
        uid: null,
        phone: null,
        deviceId: null, // 设备号
        ip: null, // ip
        startTime: null, // 奖励开始时间
        endTime: null, // 奖励结束时间
        page: 1,
        pageSize: 10,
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
          title: "手机号",
          key: "phone",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.phone || "--");
          },
        },
        // {
        //   title: "设备号",
        //   key: "deviceId",
        //   align: "center",
        //   render: (h, { row }) => {
        //     return h("div", row.deviceId || "--");
        //   },
        // },
        {
          title: "登录IP",
          key: "ip",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.ip || "--");
          },
        },
        {
          title: "登录时间",
          key: "createdTime",
          width: 170,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.createdTime || "--");
          },
        },
      ],
    };
  },
  methods: {
    tableHeight() {
      return tableHeight;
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
      if (this.searchForm.ip && ipPatternVid(this.searchForm.ip)) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "请输入合法的IP地址/IPv4/IPv6",
        });
        return;
      }
      // 多条件搜索用户列表
      this.loading = true;
      const params = convertEmptyStringsToNull(this.searchForm);
      userLoginLog(params).then((res) => {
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
      this.selectDate = null;
      this.searchForm.startTime = null;
      this.searchForm.endTime = null;
      this.searchForm.pageSize = 10;
      // 重新加载数据
      this.getDataList();
    },
    selectDateRange(v) {
      if (v) {
        this.searchForm.startTime = v[0] ? v[0] + " 00:00:00" : null;
        this.searchForm.endTime = v[1] ? v[1] + " 23:59:59" : null;
      }
    },
  },
  mounted() {
    this.getDataList();
  },
};
</script>
