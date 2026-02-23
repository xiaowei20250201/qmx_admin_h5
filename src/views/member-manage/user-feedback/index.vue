<template>
  <div class="search">
    <Card>
      <div class="tab-box-v">
        <Tabs type="card" @on-click="tabChange" v-model="tabInitValue">
          <TabPane label="全部"></TabPane>
          <TabPane :label="item.label" v-for="item in dictFeedBack"></TabPane>
        </Tabs>
      </div>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="80" :model="searchForm" inline>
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
              :maxlength="50"
              class="inputWidth180"
              placeholder="请输入真实姓名"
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
          <FormItem label="反馈时间" class="form-item-box">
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
        style="overflow-y: auto"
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
import { userFeedBack } from "@/api/member-api";
import {
  dictFeedBack,
  getLabel,
  getLabelColor,
  tableHeight650,
} from "@/libs/dict";
import { convertEmptyStringsToNull, viewImage } from "@/libs/util";
export default {
  name: "user-feedback1",
  computed: {
    dictFeedBack() {
      return dictFeedBack;
    },
  },
  mixins: [mixins],
  data() {
    return {
      loading: true,
      selectDate: null,
      dataList: [], // 添加这行
      total: 0, // 添加这行
      tabInitValue: 0,
      searchForm: {
        startTime: null,
        endTime: null,
        type: null,
        uid: null,
        realName: null,
        phone: null,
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
          title: "手机号",
          key: "phone",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.phone || "--");
          },
        },
        {
          title: "反馈类型",
          key: "type",
          align: "center",
          width: 140,
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(dictFeedBack, row.type),
                  },
                },
                getLabel(dictFeedBack, row.type)
              ),
            ]);
          },
        },
        {
          title: "描述",
          key: "content",
          align: "center",
          width: 500,
          render: (h, { row }) => {
            return h("div", { style: { margin: "10px" } }, row.content);
          },
        },
        {
          title: "反馈图片",
          key: "urlArray",
          align: "center",
          width: 250,
          render: (h, { row }) => {
            if (!row.urlArray) {
              return h("div", "--");
            }
            const urlArray = JSON.parse(row.urlArray);
            if (urlArray.length === 0) {
              return h("div", "--");
            }
            const imageElements = urlArray.map((url) =>
              h("img", {
                attrs: {
                  src: url,
                  alt: "反馈图片",
                },
                style: {
                  maxWidth: "40px",
                  maxHeight: "60px",
                  cursor: "pointer",
                },
                on: {
                  click: () => viewImage(url),
                },
              })
            );
            // 将所有图片元素加入容器中
            return h(
              "div",
              {
                style: {
                  margin: "10px",
                  display: "flex",
                  flexDirection: "row",
                  flexWrap: "wrap",
                  gap: "10px",
                  justifyContent: "center",
                },
              },
              imageElements
            );
          },
        },
        {
          title: "反馈时间",
          key: "feedbackTime",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.feedbackTime || "--");
          },
        },
      ],
    };
  },
  methods: {
    tableHeight650() {
      return tableHeight650;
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
      userFeedBack(params).then((res) => {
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
    tabChange(value) {
      // 状态 状态 1: 审核中 2: 审核通过 3: 审核拒绝'
      this.searchForm.type = value;
      if (!value) {
        this.searchForm.type = null;
      }
      this.handleSearch();
    },
    handleSearch() {
      this.searchForm.page = 1;
      this.getDataList();
    },
    handleReset() {
      this.$refs.searchForm.resetFields();
      this.selectDate = "";
      this.searchForm.startTime = null;
      this.searchForm.endTime = null;
      this.searchForm.page = 1;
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
