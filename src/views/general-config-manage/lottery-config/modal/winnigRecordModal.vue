<template>
  <div class="user-edit">
    <Drawer
      title="中奖记录"
      v-model="visible"
      width="85%"
      draggable
      :mask-closable="false"
    >
      <div :style="{ maxHeight: maxHeight }" class="drawer-content">
        <div class="search">
          <Card>
            <Row @keydown.enter.native="handleSearch">
              <Form
                ref="searchForm"
                :label-width="80"
                :model="searchForm"
                inline
              >
                <FormItem label="手机号" prop="phone" class="form-item-box">
                  <InputNumber
                    :min="0"
                    :max="999999999999999"
                    v-model="searchForm.phone"
                    class="inputWidth180"
                    placeholder="请输入手机号"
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
                <FormItem class="br" style="margin-left: -35px">
                  <Button icon="ios-search" type="primary" @click="handleSearch"
                    >搜索</Button
                  >
                  <Button @click="handleReset">重置</Button>
                </FormItem>
              </Form>
            </Row>
            <Row class="operation">
              <Button icon="md-refresh" @click="handleReset">刷新</Button>
            </Row>
            <Table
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
      </div>
      <div class="drawer-footer br">
        <Button @click="visible = false">取消</Button>
      </div>
    </Drawer>
  </div>
</template>

<script>
import {
  dictActiveStatus,
  dictBoxStatus,
  dictEveyDayTasksStatus,
  dictIsTrueStatus,
  easterEggType,
  exclusiveDictType,
  getLabel,
  getLabelColor,
  typeChildDict,
} from "@/libs/dict";
import { convertEmptyStringsToNull, toDecimal } from "@/libs/util";
import { lotteryWinningConfigRecord } from "@/api/app-api";

export default {
  name: "winnigRecordModal",
  props: {
    value: {
      type: Boolean,
      default: false,
    },
    data: {
      type: Object,
    },
    type: {
      type: String,
      default: "1",
    },
  },
  data() {
    return {
      title: "",
      visible: this.value,
      submitLoading: false,
      maxHeight: 510,
      dataList: [],
      total: 0,
      searchForm: {
        isTest: null,
        phone: null,
        page: 1,
        pageSize: 10,
      },
      loading: true,
      form: {},
      columns: [
        {
          type: "index",
          width: 60,
          align: "center",
          fixed: "left",
        },
        {
          title: "ID",
          key: "id",
          width: 110,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.id || "--");
          },
        },
        {
          title: "真实姓名",
          key: "realName",
          width: 110,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.realName || "--");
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
          title: "手机号",
          key: "phone",
          width: 130,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.phone || "--");
          },
        },
        {
          title: "上级手机号",
          key: "pidPhone",
          width: 130,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.pidPhone || "--");
          },
        },
        {
          title: "顶级手机号",
          key: "firstPhone",
          width: 130,
          align: "center",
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
          title: "奖品名称",
          key: "title",
          width: 110,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.title || "--");
          },
        },
        {
          title: "奖品内容",
          key: "content",
          width: 230,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.content || "--");
          },
        },
        {
          title: "奖品价值",
          key: "content",
          width: 110,
          align: "center",
          render: (h, { row }) => {
            return h("div", toDecimal(row.amount || 0));
          },
        },
        {
          title: "奖励类型",
          key: "awardType",
          align: "center",
          width: 160,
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
            return h("div", getLabel(typeChildDict, row.awardType));
          },
        },
        {
          title: "中奖时间",
          key: "awardTime",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", row.awardTime || "--");
          },
        },
      ],
    };
  },
  methods: {
    dictIsTrueStatus() {
      return dictIsTrueStatus;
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
      lotteryWinningConfigRecord({
        ...params,
        content: this.form.content,
      }).then((res) => {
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
      // 重新加载数据
      this.getDataList();
    },
    setCurrentValue(value) {
      if (value === this.visible) {
        return;
      }
      this.maxHeight =
        Number(document.documentElement.clientHeight - 121) + "px";
      // 清空数据
      this.$refs.searchForm.resetFields();
      this.form = this.data;
      this.visible = value;
      this.getDataList();
    },
  },
  watch: {
    value(val) {
      this.setCurrentValue(val);
    },
    visible(value) {
      this.$emit("input", value);
    },
  },
};
</script>

<style lang="less">
@import "@/styles/drawer-common.less";
</style>
