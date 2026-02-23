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
      @on-submit="addEditRest"
    />
  </div>
</template>

<script>
import addEditModal from "./modal/addEditModal.vue";
import mixins from "@views/mixins";
import permissionsMins from "@views/permissionsMins";
import { getLevelBoxConfig } from "@/api/app-api";
export default {
  name: "vip-level-box-config",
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
          title: "黄金宝箱抽奖次数",
          key: "goldBoxNumber",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.goldBoxNumber || "--");
          },
        },
        {
          title: "紫晶宝箱抽奖次数",
          key: "amethystBoxNumber",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.amethystBoxNumber || "--");
          },
        },
        {
          title: "水晶宝箱抽奖次数",
          key: "crystalBoxNumber",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.crystalBoxNumber || "--");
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
      getLevelBoxConfig({}).then((res) => {
        this.loading = false;
        if (res.code === 200) {
          this.dataList = res.result;
        }
      });
    },
    handleReset() {
      this.searchForm.page = 1;
      this.searchForm.pageSize = 10;
      this.getDataList();
    },
    addEditRest() {
      if (this.showType == "0") {
        this.searchForm.page = 1;
      }
      // 重新加载数据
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
