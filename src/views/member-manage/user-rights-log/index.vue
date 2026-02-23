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
          <FormItem label="真实姓名" prop="realName" class="form-item-box">
            <Input
              v-model="searchForm.realName"
              class="inputWidth180"
              placeholder="请输入真实姓名"
              type="text"
            />
          </FormItem>
          <FormItem label="拖账号" prop="isTest" class="form-item-box5">
            <Select
              v-model="searchForm.isTest"
              class="inputWidth180"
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
          <FormItem label="手机号" prop="phone" class="form-item-box">
            <InputNumber
              :min="0"
              :max="999999999999999"
              v-model="searchForm.phone"
              class="inputWidth180"
              placeholder="请输入手机号"
            />
          </FormItem>
          <FormItem label="上级手机号" prop="pidPhone" class="form-item-box">
            <InputNumber
              :min="0"
              :max="999999999999999"
              v-model="searchForm.pidPhone"
              class="inputWidth180"
              placeholder="请输入上级手机号"
            />
          </FormItem>
          <FormItem label="顶级手机号" prop="firstPhone" class="form-item-box">
            <InputNumber
              :min="0"
              :max="999999999999999"
              v-model="searchForm.firstPhone"
              class="inputWidth180"
              placeholder="请输入顶级手机号"
            />
          </FormItem>
          <FormItem label="权益等级" prop="level" class="form-item-box">
            <Input
              v-model="searchForm.level"
              class="inputWidth180"
              placeholder="请输入权益等级"
              type="text"
            />
          </FormItem>
          <FormItem label="奖励时间" class="form-item-box">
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
          <FormItem label="操作人" prop="handler" class="form-item-box">
            <Input
              v-model="searchForm.handler"
              class="inputWidth180"
              placeholder="请输入操作人"
              type="text"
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
import { cooperativeEquityLevelRecords } from "@/api/member-api";
import {
  dictIsTrueStatus,
  getLabel,
  getLabelColor,
  tableHeight,
} from "@/libs/dict";
import { convertEmptyStringsToNull, toDecimal } from "@/libs/util";
export default {
  name: "user-rights-log1",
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
        isTest: null,
        realName: null, // 真实姓名
        pidPhone: null, // 上级手机号
        firstPhone: null, // 顶级手机号
        level: null, // 会员权益等级
        startTime: null, // 奖励开始时间
        endTime: null, // 奖励结束时间
        handler: null, // 操作员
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
          title: "真实姓名",
          key: "realName",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.realName || "--");
          },
        },
        {
          title: "拖账号",
          key: "isTest",
          align: "center",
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
          title: "手机号",
          key: "phone",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.phone || "--");
          },
        },
        {
          title: "上级手机号",
          key: "pidPhone",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.pidPhone || "--");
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
          title: "等级名称",
          key: "levelName",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.levelName || "--");
          },
        },
        {
          title: "会员权益等级",
          key: "level",
          align: "center",
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.level || "--");
          },
        },
        {
          title: "奖励金额",
          key: "level",
          align: "center",
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.bonus));
          },
        },
        {
          title: "奖励日期",
          key: "awardTime",
          width: 170,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.awardTime || "--");
          },
        },
        {
          title: "操作人",
          key: "handlerName",
          align: "center",
          width: 140,
          render: (h, { row }) => {
            return h("div", row.handlerName || "--");
          },
        },
      ],
    };
  },
  methods: {
    dictIsTrueStatus() {
      return dictIsTrueStatus;
    },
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
      // 多条件搜索用户列表
      this.loading = true;
      const params = convertEmptyStringsToNull(this.searchForm);
      cooperativeEquityLevelRecords(params).then((res) => {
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
      this.searchForm.expired = null;
      this.searchForm.phone = null;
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
