<template>
  <div class="search">
    <Card>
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
  </div>
</template>

<script>
import addEditModal from "./modal/addEditModal.vue";
import mixins from "@views/mixins";
import permissionsMins from "@views/permissionsMins";
import { findBySignAwardConfigList, lotteryConfigDelete } from "@/api/app-api";
import {convertEmptyStringsToNull, toDecimal} from "@/libs/util";
import {dictIsTrueStatus, getLabel, getLabelColor} from "@/libs/dict";

export default {
  name: "sign-in-rewards-config",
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
      searchForm: {
        businessType: null,
        taskName: null,
        type: null,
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
          minWidth: 100,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.id || "--");
          },
        },
        {
          title: "用户等级",
          key: "level",
          align: "center",
          sortable: true,
          minWidth: 110,
          render: (h, { row }) => {
            return h("div", row.level || "--");
          },
        },
        {
          title: "等级奖励",
          key: "award",
          align: "center",
          minWidth: 120,
          render: (h, { row }) => {
            return h("div", row.award || "--");
          },
        },
        {
          title: "奖励卡片数量",
          key: "cardCount",
          align: "center",
          minWidth: 120,
          render: (h, { row }) => {
            return h("div", row.cardCount || "--");
          },
        },
        {
          title: "是否奖励卡片",
          key: "isCard",
          align: "center",
          minWidth: 130,
          render: (h, { row }) => {
            return h(
              "Tag",
              {
                props: {
                  color: getLabelColor(dictIsTrueStatus, row.isCard),
                },
              },
              getLabel(dictIsTrueStatus, row.isCard)
            );
          },
        },
        {
          title: "10天奖励金额",
          key: "awardDays10",
          align: "center",
          minWidth: 130,
          render: (h, { row }) => {
            return h("div", toDecimal(row.awardDays10 || 0));
          },
        },
        {
          title: "20天奖励金额",
          key: "awardDays20",
          align: "center",
          minWidth: 130,
          render: (h, { row }) => {
            return h("div", toDecimal(row.awardDays20 || 0));
          },
        },
        {
          title: "30天奖励金额",
          key: "awardDays30",
          align: "center",
          minWidth: 130,
          render: (h, { row }) => {
            return h("div", toDecimal(row.awardDays30 || 0));
          },
        },
        {
          title: "创建时间",
          key: "createdTime",
          align: "center",
          minWidth: 170,
          render: (h, { row }) => {
            return h("div", row.createdTime || "--");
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
                    style: { marginRight: "5px", marginTop: "5px" },
                    on: {
                      click: () => {
                        this.edit(row);
                      },
                    },
                  },
                  "编辑"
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
    getDataList() {
      this.loading = true;
      const params = convertEmptyStringsToNull(this.searchForm);
      findBySignAwardConfigList(params).then((res) => {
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
      this.searchForm.page = 1;
      this.searchForm.pageSize = 10;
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
    addEditRest() {
      if (this.showType == "0") {
        this.searchForm.page = 1;
      }
      // 重新加载数据
      this.getDataList();
    },
  },
  mounted() {
    this.getDataList();
  },
};
</script>
