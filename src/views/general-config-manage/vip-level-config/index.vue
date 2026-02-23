<template>
  <div class="search">
    <Card>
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
    </Card>

    <!--新增，编辑-->
    <addEditModal
      v-model="visible"
      :data="form"
      :type="showType"
      @on-submit="getDataList"
    />
  </div>
</template>

<script>
import addEditModal from "./modal/addEditModal.vue";
import mixins from "@views/mixins";
import permissionsMins from "@views/permissionsMins";
import { getLevelConfig } from "@/api/app-api";
import { toDecimal, viewImage } from "@/libs/util";
import {
  dictIsTrueStatus,
  getLabel,
  getLabelColor,
} from "@/libs/dict";

export default {
  name: "vip-level-config",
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
      form: {},
      columns: [
        {
          type: "index",
          width: 60,
          align: "center",
        },
        {
          title: "VIP等级",
          key: "level",
          align: "center",
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.level || "--");
          },
        },
        {
          title: "图标",
          key: "icon",
          align: "center",
          width: "120",
          render: (h, { row }) => {
            if (!row.icon) {
              return h("div", "--");
            }
            return h("img", {
              attrs: {
                src: row.icon,
              },
              style: {
                display: "inline-block",
                width: "60px",
                height: "auto",
                marginTop: "5px",
                cursor: "pointer",
              },
              on: {
                click: () => viewImage(row.icon),
              },
            });
          },
        },
        {
          title: "VIP名称",
          key: "name",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.name || "--");
          },
        },
        {
          title: "等级奖励",
          key: "award",
          align: "center",
          render: (h, { row }) => {
            return h("div", toDecimal(row.award));
          },
        },
        {
          title: "收益池",
          key: "incomeRate",
          align: "center",
          render: (h, { row }) => {
            return h("div", toDecimal(row.incomeRate));
          },
        },
        {
          title: "个人权益",
          key: "privilegesRate",
          align: "center",
          render: (h, { row }) => {
            return h("div", toDecimal(row.privilegesRate));
          },
        },
        {
          title: "一级权益",
          key: "level1",
          align: "center",
          render: (h, { row }) => {
            return h("div", toDecimal(row.level1));
          },
        },
        {
          title: "二级权益",
          key: "level2",
          align: "center",
          render: (h, { row }) => {
            return h("div", toDecimal(row.level2));
          },
        },
        {
          title: "三级权益",
          key: "level3",
          align: "center",
          render: (h, { row }) => {
            return h("div", toDecimal(row.level3));
          },
        },
        {
          title: "所需研发资金",
          key: "condition",
          align: "center",
          sortable: true,
          width: 140,
          render: (h, { row }) => {
            return h("div", toDecimal(row.condition));
          },
        },
        {
          title: "奖励卡片数量",
          key: "cardCount",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            return h("div", row.cardCount || "--");
          },
        },
        {
          title: "是否奖励卡片",
          key: "isCard",
          align: "center",
          width: 130,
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
          title: "操作",
          key: "action",
          width: 100,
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
    getDataList() {
      // 多条件搜索用户列表
      this.loading = true;
      getLevelConfig({}).then((res) => {
        this.loading = false;
        if (res.code === 200) {
          this.dataList = res.result;
        }
      });
    },
    handleReset() {
      this.getDataList();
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
