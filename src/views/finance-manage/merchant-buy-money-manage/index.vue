<template>
  <div class="search">
    <Card>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="90" :model="searchForm" inline>
          <FormItem label="商家名称" prop="name" class="form-item-box">
            <Input
              v-model="searchForm.name"
              class="inputWidth200"
              clearable
              placeholder="请输入商家名称"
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
        style="overflow: auto"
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
      :onlineList="onlineList"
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
import { convertEmptyStringsToNull, toDecimal, viewImage } from "@/libs/util";
import {
  dictMerchantType,
  getLabel,
  getLabelColor,
  tableHeight,
} from "@/libs/dict";
import {
  merchantCoinsConfigDel,
  merchantCoinsConfigEdit,
  merchantCoinsConfigList,
  payChannelAllList,
} from "@/api/fiance-api";
export default {
  name: "merchant-buy-money-manage1",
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
        merchantId: null,
        payType: null,
        channelType: null,
      },
      form: {},
      onlineList: [], // 在线支付通道
      columns: [
        {
          type: "index",
          width: 60,
          align: "center",
          fixed: "left",
        },
        {
          title: "商家LOGO",
          key: "picture",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            if (!row.picture) {
              return h("div", "--");
            }
            return h("img", {
              attrs: {
                src: row.picture,
                alt: "商家LOGO",
              },
              style: {
                width: "60px",
                height: "auto",
                marginTop: "5px",
                cursor: "pointer",
              },
              on: {
                click: () => viewImage(row.picture),
              },
            });
          },
        },
        {
          title: "商家名称",
          key: "name",
          width: 150,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.name || "--");
          },
        },

        {
          title: "USDT汇率",
          key: "exchangeRate",
          align: "center",
          width: 130,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.exchangeRate || "--");
          },
        },
        {
          title: "类型",
          key: "type",
          align: "center",
          width: 140,
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(dictMerchantType, row.type),
                  },
                },
                getLabel(dictMerchantType, row.type)
              ),
            ]);
          },
        },
        {
          title: "通道ID",
          key: "channelId",
          align: "center",
          width: 100,
          render: (h, { row }) => {
            return h("div", row.channelId || "--");
          },
        },

        {
          title: "限额最小值",
          key: "minRecharge",
          align: "center",
          width: 140,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.minRecharge) || "--");
          },
        },
        {
          title: "限额最大值",
          key: "maxRecharge",
          align: "center",
          width: 140,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.maxRecharge) || "--");
          },
        },
        {
          title: "快捷支付",
          key: "quickValue",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", row.quickValue || "--");
          },
        },
        {
          title: "排序",
          key: "sort",
          align: "center",
          sortable: true,
          width: 85,
          render: (h, { row }) => {
            return h("div", row.sort || "--");
          },
        },
        {
          title: "是否开启",
          key: "isEnabled",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            return h("div", [
              h("i-switch", {
                props: {
                  value: row.isEnabled,
                  disabled: !this.permissions.includes("edit"),
                },
                on: {
                  input: (newValue) => {
                    console.log(newValue);
                    merchantCoinsConfigEdit({
                      ...row,
                      isEnabled: newValue,
                    }).then((res) => {
                      if (res.success) {
                        this.getDataList();
                        this.$Message.success("操作成功");
                      }
                    });
                  },
                },
              }),
            ]);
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
      merchantCoinsConfigList(params).then((res) => {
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
    // 查询在线支付通道全部数据
    getOnlineList() {
      payChannelAllList({}).then((res) => {
        if (res.code === 200) {
          this.onlineList = res.result;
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
    // 删除
    remove(row) {
      this.$Modal.confirm({
        title: `温馨提示`,
        content: `删除后无法恢复，请谨慎操作!`,
        loading: true,
        onOk: () => {
          merchantCoinsConfigDel({ id: row.id })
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
      this.getOnlineList();
      this.showType = "0";
      this.visible = true;
    },
    // 编辑
    edit(v) {
      this.getOnlineList();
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
    this.getOnlineList();
    this.getDataList();
  },
};
</script>
