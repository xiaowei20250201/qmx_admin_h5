<template>
  <div class="search">
    <Card>
      <div class="tab-box-v">
        <Tabs type="card" @on-click="tabChange" v-model="tabInitValue">
          <TabPane label="全部"></TabPane>
          <TabPane
            :label="item.label"
            v-for="item in dictVipAwardStatus()"
          ></TabPane>
        </Tabs>
      </div>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="90" :model="searchForm" inline>
          <FormItem label="奖品名称" prop="title" class="form-item-box">
            <Input
              v-model="searchForm.title"
              class="inputWidth180"
              clearable
              placeholder="请输入奖品名称"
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
    <!--增加中奖次数-->
    <editLotteryNumModal
      v-model="visibleLottery"
      :data="form"
      :type="showType"
      @on-submit="addEditRest"
    />
    <!--中奖记录-->
    <winnig-record-modal
      v-model="visibleWinning"
      :data="form"
      :type="showType"
      @on-submit="addEditRest"
    />
  </div>
</template>

<script>
import addEditModal from "./modal/addEditModal.vue";
import editLotteryNumModal from "./modal/editLotteryNumModal.vue";
import winnigRecordModal from "./modal/winnigRecordModal.vue";
import mixins from "@views/mixins";
import permissionsMins from "@views/permissionsMins";
import { lotteryConfigDelete, lotteryConfigQueryAll } from "@/api/app-api";
import { convertEmptyStringsToNull, toDecimal, viewImage } from "@/libs/util";
import { dictVipAwardStatus, getLabel, getLabelColor } from "@/libs/dict";
export default {
  name: "lottery-config",
  mixins: [mixins, permissionsMins],
  components: {
    addEditModal,
    editLotteryNumModal,
    winnigRecordModal,
  },
  data() {
    return {
      drop: true,
      dropDownContent: "收起",
      dropDownIcon: "ios-arrow-up",
      showType: "1",
      visible: false,
      visibleLottery: false,
      visibleWinning: false,
      loading: true,
      tabInitValue: 0,
      searchForm: {
        title: null,
        status: null,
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
          width: 110,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.id || "--");
          },
        },
        {
          title: "奖品名称(客户端显示)",
          key: "title",
          align: "center",
          width: 250,
          render: (h, { row }) => {
            return h("div", row.title || "--");
          },
        },
        {
          title: "奖品图片",
          key: "imgUrl",
          align: "center",
          width: 100,
          render: (h, { row }) => {
            if (!row.imgUrl) {
              return h("div", "--");
            }
            return h("img", {
              attrs: {
                src: row.imgUrl,
                alt: "奖品图片",
              },
              style: {
                maxWidth: "40px",
                height: "auto",
                marginTop: "5px",
                cursor: "pointer",
              },
              on: {
                click: () => viewImage(row.imgUrl),
              },
            });
          },
        },
        {
          title: "奖励描述(客户端中奖描述)",
          key: "content",
          align: "center",
          width: 350,
          render: (h, { row }) => {
            return h("div", row.content || "--");
          },
        },
        {
          title: "类型",
          key: "type",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: { color: getLabelColor(dictVipAwardStatus, row.type) },
                },
                getLabel(dictVipAwardStatus, row.type)
              ),
            ]);
          },
        },
        {
          title: "价值金额",
          key: "amount",
          width: 150,
          sortable: true,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.amount ? toDecimal(row.amount) : "--");
          },
        },
        {
          title: "黄金宝箱奖励库存",
          key: "hjMaxCount",
          width: 170,
          sortable: true,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.hjMaxCount || 0);
          },
        },
        {
          title: "紫晶宝箱奖励库存",
          key: "zjMaxCount",
          width: 170,
          sortable: true,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.zjMaxCount || 0);
          },
        },
        {
          title: "水晶宝箱奖励库存",
          key: "sjMaxCount",
          width: 170,
          sortable: true,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.sjMaxCount || 0);
          },
        },
        {
          title: "中奖次数",
          key: "testNum",
          width: 250, // 调整宽度以容纳按钮
          align: "center",
          render: (h, { row }) => {
            return h(
              "div",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                },
              },
              [
                h("div", { style: { textAlign: "left" } }, [
                  h("div", `托账号：${row.testNum || 0}次`), // 第一个字段
                  h("div", `真实用户：${row.realNum || 0}次`), // 第二个字段
                ]), // 左侧内容

                // 右侧按钮
                h(
                  "Button",
                  {
                    style: { marginLeft: "10px" },
                    props: {
                      type: "info",
                      size: "small",
                    },
                    on: {
                      click: () => {
                        this.winningRecord(row);
                      },
                    },
                  },
                  "中奖记录"
                ), // 按钮内容
              ]
            );
          },
        },
        {
          title: "排序",
          key: "sort",
          align: "center",
          width: 90,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.sort || "--");
          },
        },
        {
          title: "创建时间",
          key: "createdTime",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", row.createdTime || "--");
          },
        },
        // {
        //   title: "编辑时间",
        //   key: "updatedTime",
        //   align: "center",
        //   render: (h, { row }) => {
        //     return h("div", row.updatedTime || "--");
        //   },
        // },
        {
          title: "操作",
          key: "action",
          align: "center",
          fixed: "right",
          width: 140,
          render: (h, { row }) => {
            return h(
              "Dropdown",
              {
                props: {
                  trigger: "click",
                  transfer: true,
                  transferClassName: "dropdownH",
                  style: {
                    textAlign: "center",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  },
                },
              },
              [
                h("Button", [
                  "操作奖品",
                  h("Icon", { props: { type: "md-arrow-dropdown" } }),
                ]),
                h("DropdownMenu", { slot: "list" }, [
                  this.permissions.includes("edit") &&
                    h("DropdownItem", [
                      h(
                        "Button",
                        {
                          props: {
                            long: true,
                            type: "default",
                            size: "small",
                            icon: "ios-create-outline",
                          },
                          on: {
                            click: () => {
                              this.edit(row);
                            },
                          },
                        },
                        "编辑"
                      ),
                    ]),
                  this.permissions.includes("edit") &&
                    h("DropdownItem", [
                      h(
                        "Button",
                        {
                          props: {
                            long: true,
                            type: "primary",
                            size: "small",
                            icon: "ios-add",
                          },
                          on: {
                            click: () => {
                              this.editLottery(row);
                            },
                          },
                        },
                        "增加奖品数量"
                      ),
                    ]),
                  this.permissions.includes("edit") &&
                    h("DropdownItem", [
                      h(
                        "Button",
                        {
                          props: {
                            long: true,
                            type: "warning",
                            size: "small",
                            icon: "md-remove",
                          },
                          on: {
                            click: () => {
                              this.editJLottery(row);
                            },
                          },
                        },
                        "减少奖品数量"
                      ),
                    ]),
                  this.permissions.includes("delete") &&
                    h("DropdownItem", [
                      h(
                        "Button",
                        {
                          props: {
                            long: true,
                            type: "error",
                            size: "small",
                            icon: "ios-trash-outline",
                          },
                          on: {
                            click: () => {
                              this.remove(row);
                            },
                          },
                        },
                        "删除"
                      ),
                    ]),
                ]),
              ]
            );
          },
        },
      ],
    };
  },
  methods: {
    dictVipAwardStatus() {
      return dictVipAwardStatus;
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
      lotteryConfigQueryAll(params).then((res) => {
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
    tabChange(value) {
      if (value == 0) {
        this.searchForm.type = null;
      } else if (value == 1) {
        // 现金奖励
        this.searchForm.type = 1;
      } else if (value == 2) {
        //  实物奖励
        this.searchForm.type = 2;
      } else if (value == 3) {
        // 未中奖
        this.searchForm.type = 0;
      }
      this.handleSearch();
    },
    // 删除
    remove(row) {
      this.$Modal.confirm({
        title: `温馨提示`,
        content: `删除后无法恢复，请谨慎操作,关联宝箱等配置，删除后，宝箱配置也需要更改关联奖品配置`,
        loading: true,
        onOk: () => {
          lotteryConfigDelete({ id: row.id })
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
    // 编辑
    editLottery(v) {
      for (let attr in v) {
        if (v[attr] == null) {
          v[attr] = "";
        }
      }
      let str = JSON.stringify(v);
      let data = JSON.parse(str);
      this.form = data;
      this.showType = "1";
      this.visibleLottery = true;
    },
    editJLottery(v) {
      for (let attr in v) {
        if (v[attr] == null) {
          v[attr] = "";
        }
      }
      let str = JSON.stringify(v);
      let data = JSON.parse(str);
      this.form = data;
      this.showType = "0"; // 减奖品数量
      this.visibleLottery = true;
    },
    winningRecord(v) {
      for (let attr in v) {
        if (v[attr] == null) {
          v[attr] = "";
        }
      }
      let str = JSON.stringify(v);
      let data = JSON.parse(str);
      this.form = data;
      this.showType = "1";
      this.visibleWinning = true;
    },
  },
  mounted() {
    this.getDataList();
  },
};
</script>
