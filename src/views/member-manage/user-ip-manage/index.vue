<template>
  <div class="search">
    <Card>
      <div class="tab-box-v">
        <Tabs type="card" @on-click="tabChange" v-model="tabInitValue">
          <TabPane label="全部"></TabPane>
          <TabPane label="IP黑名单"></TabPane>
          <TabPane label="IP白名单"></TabPane>
        </Tabs>
      </div>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="70" :model="searchForm" inline>
          <FormItem label="创建时间" class="form-item-box">
            <DatePicker
              :editable="false"
              v-model="selectDate"
              :options="{ shortcuts: shortcuts() }"
              style="width: 200px"
              format="yyyy-MM-dd"
              placeholder="选择起-始时间"
              type="daterange"
              @on-change="selectDateRange"
            />
          </FormItem>
          <FormItem label="IP" prop="ipAddress" class="form-item-box">
            <Input
              v-model="searchForm.ipAddress"
              class="inputWidth200"
              placeholder="请输入IP"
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
      <Row class="operation">
        <Button icon="md-refresh" @click="handleReset">刷新</Button>
        <Button icon="md-add" type="primary" @click="add" v-has="'add'"
          >添加</Button
        >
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
    <!--新增，编辑-->
    <addEditModal
      v-model="visible"
      :data="form"
      :type="showType"
      @on-submit="addEditRest"
    />
  </div>
</template>

<script>
import addEditModal from "./modal/addEditModal.vue";
import mixins from "@views/mixins";
import permissionsMins from "@views/permissionsMins";
import { convertEmptyStringsToNull, ipPatternVid } from "@/libs/util";
import { userIpBlackConfigDel, userIpBlackConfigList } from "@/api/member-api";
export default {
  name: "user-ip-manage1",
  mixins: [mixins, permissionsMins],
  components: {
    addEditModal,
  },
  data() {
    return {
      drop: true,
      dropDownContent: "收起",
      dropDownIcon: "ios-arrow-up",
      showType: "1",
      visible: false,
      loading: true,
      selectDate: null,
      tabInitValue: 0,
      searchForm: {
        type: null,
        ipAddress: null,
        startTime: null,
        endTime: null,
      },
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
          align: "center",
        },
        {
          title: "IP地址",
          key: "ipAddress",
          align: "center",
        },
        {
          title: "IP类型",
          key: "type",
          align: "center",
          render: (h, { row }) => {
            return h(
              "Tag",
              {
                props: {
                  color:
                    row.type == 1
                      ? "#111"
                      : row.type == 2
                      ? "#09bd0b"
                      : "#b3b2b2",
                },
              },
              row.type == 1 ? "黑名单" : row.type == 2 ? "白名单" : "--"
            );
          },
        },
        {
          title: "创建时间",
          key: "createdTime",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.createdTime || "--");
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
        {
          title: "操作",
          key: "action",
          width: 110,
          align: "center",
          fixed: "right",
          render: (h, { row }) => {
            return h("div", { style: { margin: "5px" } }, [
              this.permissions.includes("edit") &&
                h("Button", {
                  props: {
                    type: "default",
                    size: "small",
                    icon: "ios-create-outline",
                  },
                  style: { marginRight: "5px", marginTop: "5px" },
                  on: {
                    click: () => {
                      this.edit(row);
                    },
                  },
                }),
              this.permissions.includes("delete") &&
                h("Button", {
                  props: {
                    type: "error",
                    size: "small",
                    icon: "ios-trash-outline",
                  },
                  style: { marginRight: "5px", marginTop: "8px" },
                  on: {
                    click: () => {
                      this.remove(row);
                    },
                  },
                }),
            ]);
          },
        },
      ],
    };
  },
  methods: {
    changePage(v) {
      this.searchForm.page = v;
      this.getDataList();
    },
    changePageSize(v) {
      this.searchForm.pageSize = v;
      this.getDataList();
    },
    getDataList() {
      if (
        this.searchForm.ipAddress &&
        ipPatternVid(this.searchForm.ipAddress)
      ) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "请输入合法的IP地址/IPv4/IPv6",
        });
        return;
      }
      // 多条件搜索用户列表
      this.loading = true;
      const params = convertEmptyStringsToNull(this.searchForm);
      userIpBlackConfigList(params).then((res) => {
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
      this.selectDate = "";
      this.searchForm.startTime = null;
      this.searchForm.endTime = null;
      // 重新加载数据
      this.getDataList();
    },
    // 删除
    remove(row) {
      this.$Modal.confirm({
        title: `温馨提示`,
        content: `删除后无法恢复，请谨慎操作!`,
        loading: true,
        onOk: () => {
          userIpBlackConfigDel({ id: row.id })
            .then((res) => {
              this.$Modal.remove();
              if (res.success) {
                this.$Message.success("删除成功");
                this.getDataList();
              }
            })
            .finally(() => {
              this.$Modal.remove();
            });
        },
      });
    },
    tabChange(value) {
      this.searchForm.type = value ? value : null;
      this.handleSearch();
    },
    addEditRest() {
      if (this.showType == "0") {
        this.searchForm.page = 1;
      }
      // 重新加载数据
      this.getDataList();
    },
    add() {
      this.showType = "0";
      this.visible = true;
    },
    // 编辑
    edit(v) {
      for (let attr in v) {
        if (v[attr] == null) {
          v[attr] = "";
        }
      }
      let str = JSON.stringify(v);
      let data = JSON.parse(str);
      this.form = data;
      this.showType = "1";
      this.visible = true;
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
