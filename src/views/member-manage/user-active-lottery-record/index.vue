<template>
  <div class="search">
    <Card>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="90" :model="searchForm" inline>
          <FormItem label="会员ID" prop="uid" class="form-item-box">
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
              autocomplete="off"
              class="inputWidth180"
              :maxlength="16"
              placeholder="真实姓名"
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
          <FormItem label="标题" prop="title" class="form-item-box">
            <Input
              v-model="searchForm.title"
              class="inputWidth180"
              placeholder="请输入标题"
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
                v-for="item in dictIsTrueStatus"
                >{{ item.label }}</Option
              >
            </Select>
          </FormItem>
          <FormItem label="活动类型" prop="type" class="form-item-box">
            <Select
              v-model="searchForm.type"
              class="inputWidth180"
              placeholder="请选择"
              @on-change="selectType"
            >
              <Option
                v-for="item in dictActiveStatus"
                :key="item.code"
                :value="Number(item.code)"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <FormItem label="奖励类型" prop="awardType" class="form-item-box">
            <Select
              v-model="searchForm.awardType"
              class="inputWidth180"
              placeholder="请选择"
              :disabled="!searchForm.type"
            >
              <Option
                v-for="item in awardType"
                :key="item.code"
                :value="Number(item.code)"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <!--          <FormItem label="中奖状态" prop="status" class="form-item-box">-->
          <!--            <Select-->
          <!--              v-model="searchForm.status"-->
          <!--              class="inputWidth180"-->
          <!--              placeholder="请选择"-->
          <!--            >-->
          <!--              <Option-->
          <!--                v-for="item in dictUserLotteryStatus"-->
          <!--                :key="item.code"-->
          <!--                :value="Number(item.code)"-->
          <!--              >-->
          <!--                {{ item.label }}-->
          <!--              </Option>-->
          <!--            </Select>-->
          <!--          </FormItem>-->
          <FormItem label="中奖时间" class="form-item-box">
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
  dictActiveStatus,
  dictUserLotteryStatus,
  typeChildDict,
  getLabel,
  getLabelColor,
  tableHeight,
  dictIsTrueStatus,
  dictEveyDayTasksStatus,
  dictBoxStatus,
  exclusiveDictType,
  easterEggType, jlqmxDictType, awardTypeChild,
} from "@/libs/dict";
import { userActiveLotteryRecord } from "@/api/member-api";
import { toDecimal } from "@/libs/util";
export default {
  name: "user-active-lottery-record1",
  computed: {
    dictActiveStatus() {
      return dictActiveStatus;
    },
    dictIsTrueStatus() {
      return dictIsTrueStatus;
    },
  },
  mixins: [mixins],
  data() {
    return {
      loading: true,
      selectDate: null,
      searchForm: {
        uid: null,
        type: null,
        awardType: null,
        title: null,
        status: null,
        startDate: null,
        endDate: null,
        isTest: null, // 是否拖账号
        realName: null, // 真实姓名
        phone: null, // 手机号
        pidPhone: null, // 上级手机号
        firstPhone: null, // 顶级手机号
      },
      awardType: [],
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
          width: 100,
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
          width: 110,
          render: (h, { row }) => {
            return h("div", row.realName || "--");
          },
        },
        {
          title: "手机号",
          key: "phone",
          align: "center",
          width: 125,
          render: (h, { row }) => {
            return h("div", row.phone || "--");
          },
        },
        {
          title: "上级手机号",
          key: "pidPhone",
          align: "center",
          width: 125,
          render: (h, { row }) => {
            return h("div", row.pidPhone || "--");
          },
        },
        {
          title: "顶级手机号",
          key: "firstPhone",
          align: "center",
          width: 125,
          render: (h, { row }) => {
            return h("div", row.firstPhone || "--");
          },
        },
        {
          title: "活动类型",
          key: "activityType",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            return h(
              "Tag",
              {
                props: {
                  color: getLabelColor(dictActiveStatus, row.activityType),
                },
              },
              getLabel(dictActiveStatus, row.activityType)
            );
          },
        },
        {
          title: "订单号",
          key: "billNo",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", row.billNo || "--");
          },
        },
        {
          title: "奖励类型",
          key: "awardType",
          align: "center",
          width: 180,
          render: (h, { row }) => {
            // 宝箱
            if (row.activityType == 1) {
              return h("div", getLabel(dictBoxStatus, row.awardType));
            }
            // 神秘彩蛋
            if (row.activityType == 2) {
              return h("div", getLabel(easterEggType, row.awardType));
            }
            // 每日任务
            if (row.activityType == 3) {
              return h("div", getLabel(dictEveyDayTasksStatus, row.awardType));
            }
            if (row.activityType == 4) {
              return h("div", getLabel(exclusiveDictType, row.awardType));
            }
            if (row.activityType == 5) {
              return h("div", getLabel(jlqmxDictType, row.awardType));
            }
            return h("div", getLabel(typeChildDict, row.awardType));
          },
        },
        {
          title: "奖励标题",
          key: "title",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", row.title || "--");
          },
        },
        {
          title: "奖励金额",
          key: "amount",
          align: "center",
          width: 140,
          render: (h, { row }) => {
            return h("div", toDecimal(row.amount));
          },
        },
        {
          title: "奖励内容",
          key: "content",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", row.content || "--");
          },
        },
        {
          title: "中奖状态",
          key: "status",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            return h(
              "Tag",
              {
                props: {
                  color: getLabelColor(dictUserLotteryStatus, row.status),
                },
              },
              getLabel(dictUserLotteryStatus, row.status)
            );
          },
        },
        {
          title: "中奖时间",
          key: "createdTime",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", row.createdTime || "--");
          },
        },
        // {
        //   title: "更新时间",
        //   key: "updatedTime",
        //   align: "center",
        //   width: 170,
        //   render: (h, { row }) => {
        //     return h("div", row.updatedTime || "--");
        //   },
        // },
      ],
    };
  },
  methods: {
    tableHeight() {
      return tableHeight;
    },
    selectDateRange(v) {
      if (v) {
        this.searchForm.startDate = v[0] ? v[0] + " 00:00:00" : null;
        this.searchForm.endDate = v[1] ? v[1] + " 23:59:59" : null;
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
      const params = {
        ...this.searchForm,
        uid: this.searchForm.uid ? this.searchForm.uid : null,
        type: this.searchForm.type ? this.searchForm.type : null,
        title: this.searchForm.title ? this.searchForm.title : null,
        status: this.searchForm.status ? this.searchForm.status : null,
        startDate: this.searchForm.startDate ? this.searchForm.startDate : null,
        endDate: this.searchForm.endDate ? this.searchForm.endDate : null,
      };
      console.log(params);
      userActiveLotteryRecord(params).then((res) => {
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
    selectType(type) {
      if (type === 1) {
        this.awardType = dictBoxStatus;
      }
      // 神秘彩蛋
      if (type === 2) {
        this.awardType = easterEggType;
        // return h("div", "神秘彩蛋"); 5004
      }
      // 每日任务
      if (type === 3) {
        this.awardType = dictEveyDayTasksStatus;
      }
      if (type === 4) {
        this.awardType = exclusiveDictType;
      }
      if (type === 5) {
        this.awardType = jlqmxDictType;
      }
      // return typeChildDict;
    },
    handleReset() {
      this.$refs.searchForm.resetFields();
      this.searchForm.page = 1;
      this.searchForm.pageSize = 10;
      this.selectDate = null;
      this.searchForm.startDate = null;
      this.searchForm.endDate = null;
      this.searchForm.uid = null;
      this.searchForm.type = null;
      this.searchForm.title = null;
      this.searchForm.status = null;
      this.awardType = [];
      // 重新加载数据
      this.getDataList();
    },
  },
  mounted() {
    this.getDataList();
  },
};
</script>
