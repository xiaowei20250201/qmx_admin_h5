<template>
  <div class="search">
    <Card>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="90" :model="searchForm" inline>
          <FormItem label="手机号" prop="phone" class="form-item-box">
            <InputNumber
              :min="0"
              :max="999999999999999"
              v-model="searchForm.phone"
              class="inputWidth180"
              placeholder="请输入手机号"
            />
          </FormItem>
          <FormItem label="过期状态" prop="expired" class="form-item-box">
            <Select
              v-model="searchForm.expired"
              class="inputWidth180"
              placeholder="请选择"
            >
              <Option
                :value="Number(item.code)"
                v-for="item in dictMessageLogStatus"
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
import { userSmsVerifyCodeRecord } from "@/api/member-api";
import {
  dictMessageLogStatus,
  getLabel,
  getLabelColor,
  tableHeight,
} from "@/libs/dict";
import { convertEmptyStringsToNull } from "@/libs/util";
export default {
  name: "user-message-log1",
  computed: {
    dictMessageLogStatus() {
      return dictMessageLogStatus;
    },
  },
  mixins: [mixins],
  data() {
    return {
      loading: true,
      selectDate: null,
      dataList: [], // 添加这行
      total: 0, // 添加这行
      searchForm: {
        expired: null,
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
          title: "手机号",
          key: "phone",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.phone || "--");
          },
        },
        {
          title: "验证码",
          key: "code",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.code || "--");
          },
        },
        {
          title: "是否过期",
          key: "expired",
          align: "center",
          sortable: true,
          render: (h, { row }) => {
            return h(
              "Tag",
              {
                props: {
                  color: getLabelColor(dictMessageLogStatus, row.expired),
                },
              },
              getLabel(dictMessageLogStatus, row.expired)
            );
          },
        },
        {
          title: "更新时间",
          key: "updatedTime",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.updatedTime || "--");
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
      // 多条件搜索用户列表
      this.loading = true;
      const params = convertEmptyStringsToNull(this.searchForm);
      userSmsVerifyCodeRecord(params).then((res) => {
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
      this.searchForm.pageSize = 10;
      // 重新加载数据
      this.getDataList();
    },
  },
  mounted() {
    this.getDataList();
  },
};
</script>
