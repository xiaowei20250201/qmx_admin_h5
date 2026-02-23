<template>
  <div class="search">
    <Card>
      <div class="tab-box-v">
        <Tabs type="card" @on-click="tabChange" v-model="tabInitValue">
          <TabPane label="全部"></TabPane>
          <TabPane :label="item.label" v-for="item in dictBoxStatus"></TabPane>
        </Tabs>
      </div>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="90" :model="searchForm" inline>
          <!--          <FormItem label="宝箱类型：" prop="title" class="form-item-box">-->
          <!--            <RadioGroup v-model="tabInitValue" @on-change="tabChange">-->
          <!--              <Radio label="" border>全部</Radio>-->
          <!--              <Radio :label="item.code" border v-for="item in dictBoxStatus">{{-->
          <!--                item.label-->
          <!--              }}</Radio>-->
          <!--            </RadioGroup>-->
          <!--          </FormItem>-->
          <FormItem label="VIP等级：" prop="level" class="form-item-box">
            <RadioGroup v-model="levelInitValue" @on-change="tabLevelChange">
              <Radio label="" border>全部</Radio>
              <Radio :label="item.level" border v-for="item in levelList">{{
                  item.name
                }}</Radio>
            </RadioGroup>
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
        :activityAwardConfig="activityAwardConfig"
        :levelList="levelList"
        :type="showType"
        @on-submit="getDataList"
    />
  </div>
</template>

<script>
import addEditModal from "./modal/addEditModal.vue";
import mixins from "@views/mixins";
import permissionsMins from "@views/permissionsMins";
import {
  getActivityAwardConfigsList,
  getLevelBoxAwardConfig,
  getLevelConfig,
  levelBoxAwardDel,
} from "@/api/app-api";
import { dictBoxStatus, getLabel, getLabelColor } from "@/libs/dict";
import { convertEmptyStringsToNull, viewImage } from "@/libs/util";
export default {
  name: "vip-level-box-award-config",
  mixins: [mixins, permissionsMins],
  components: {
    addEditModal,
  },
  computed: {
    dictBoxStatus() {
      return dictBoxStatus;
    },
  },
  data() {
    return {
      drop: true,
      dropDownContent: "收起",
      dropDownIcon: "ios-arrow-up",
      showType: "1",
      visible: false,
      loading: true,
      levelList: [], // vip等级
      tabInitValue: 0,
      levelInitValue: "",
      searchForm: {
        type: null,
        level: null,
      },
      // 奖励列表
      activityAwardConfig: [],
      form: {},
      columns: [
        {
          type: "index",
          width: 60,
          align: "center",
          fixed: "left",
        },
        {
          title: "等级名称",
          key: "vidName",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            return h("div", row.vidName);
          },
        },
        {
          title: "VIP等级",
          key: "vid",
          align: "center",
          width: 105,
          render: (h, { row }) => {
            return h("div", row.vid || "--");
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
              },
              style: {
                display: "inline-block",
                width: "35px",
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
          title: "宝箱类型",
          key: "type",
          align: "center",
          width: 135,
          render: (h, { row }) => {
            return h("div", [
              h(
                  "Tag",
                  {
                    props: { color: getLabelColor(dictBoxStatus, row.type) },
                  },
                  getLabel(dictBoxStatus, row.type)
              ),
            ]);
          },
        },
        {
          title: "奖励内容(客户端显示)",
          key: "content",
          align: "center",
          width: 300,
          render: (h, { row }) => {
            return h("div", row.content);
          },
        },
        // {
        //   title: "奖品数量",
        //   key: "count",
        //   width: 120,
        //   align: "center",
        //   sortable: true,
        //   render: (h, { row }) => {
        //     const content =
        //       row.count < 0 || row.count == null ? "无限制" : row.count;
        //     const style = {
        //       color: row.count < 0 || row.count == null ? "red" : "black",
        //     };
        //
        //     return h("div", { style }, content);
        //   },
        // },
        // {
        //   title: "奖品剩余数量",
        //   key: "awardLastCount",
        //   width: 140,
        //   align: "center",
        //   sortable: true,
        //   render: (h, { row }) => {
        //     if (!row.awardLastCount) {
        //       return h("div", 0);
        //     }
        //     return h("div", row.awardLastCount || "--");
        //   },
        // },
        {
          title: "权重",
          key: "weights",
          align: "center",
          sortable: true,
          width: 115,
          render: (h, { row }) => {
            return h("div", row.weights >= 0 ? row.weights : "--");
          },
        },
        {
          title: "拖账号权重",
          key: "testWeights",
          align: "center",
          sortable: true,
          width: 125,
          render: (h, { row }) => {
            return h("div", row.weights >= 0 ? row.testWeights : "--");
          },
        },
        {
          title: "排序",
          key: "sort",
          align: "center",
          width: 115,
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
        {
          title: "编辑时间",
          key: "updatedTime",
          align: "center",
          width: 170,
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
              h(
                  "Button",
                  {
                    props: {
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
              ),
              this.permissions.includes("delete") &&
              h(
                  "Button",
                  {
                    props: {
                      type: "error",
                      size: "small",
                      icon: "ios-trash-outline",
                    },
                    style: { marginLeft: "5px" },
                    on: {
                      click: () => {
                        this.remove(row);
                      },
                    },
                  },
              ),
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
    async getDataList() {
      const [dataOption, levelOption] = await Promise.all([
        getActivityAwardConfigsList(),
        getLevelConfig({}),
      ]);

      this.activityAwardConfig = dataOption.result;
      this.levelList = levelOption.result;
      // 多条件搜索用户列表
      this.loading = true;
      const params = convertEmptyStringsToNull(this.searchForm);
      getLevelBoxAwardConfig(params).then((res) => {
        this.loading = false;
        if (res.code === 200) {
          if (res.result.records && res.result.records.length) {
            res.result.records.map((item) => {
              this.levelList.map((vItem) => {
                if (item.vid == vItem.level) {
                  item.vidName = vItem.name;
                }
              });
            });
          }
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
      this.searchForm.level = null;
      this.searchForm.page = 1;
      this.searchForm.pageSize = 10;
      this.levelInitValue = "";
      this.tabInitValue = 0;
      // 重新加载数据
      this.getDataList();
    },
    tabChange(value) {
      // 状态 状态 1: 审核中 2: 审核通过 3: 审核拒绝'
      this.searchForm.type = value;
      if (!value) {
        this.searchForm.type = null;
      }
      this.handleSearch();
    },
    tabLevelChange(value) {
      // 状态 状态 1: 审核中 2: 审核通过 3: 审核拒绝'
      this.searchForm.level = value;
      this.handleSearch();
    },
    // 删除
    remove(row) {
      this.$Modal.confirm({
        title: `温馨提示`,
        content: `删除后无法恢复，请谨慎操作!`,
        loading: true,
        onOk: () => {
          levelBoxAwardDel({ id: row.id })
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
  },
  mounted() {
    this.getDataList();
  },
};
</script>
