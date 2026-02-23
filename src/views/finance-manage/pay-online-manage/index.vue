<template>
  <div class="search">
    <Card>
      <div class="tab-box-v">
        <Tabs type="card" @on-click="tabChange" v-model="tabInitValue">
          <TabPane label="全部"></TabPane>
          <TabPane :label="item.label" v-for="item in dictPayType"></TabPane>
        </Tabs>
      </div>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="80" :model="searchForm" inline>
          <FormItem label="商户ID" prop="merchantId" class="form-item-box">
            <Input
              v-model="searchForm.merchantId"
              class="inputWidth180"
              placeholder="请输入商户ID	"
              type="text"
            />
          </FormItem>
          <!--          <FormItem label="支付方式" prop="payType" class="form-item-box">-->
          <!--            <Select-->
          <!--              v-model="searchForm.payType"-->
          <!--              class="inputWidth180"-->
          <!--              placeholder="请选择"-->
          <!--            >-->
          <!--              <Option-->
          <!--                :key="item.code"-->
          <!--                :value="Number(item.code)"-->
          <!--                v-for="item in dictPayType"-->
          <!--              >-->
          <!--                {{ item.label }}-->
          <!--              </Option>-->
          <!--            </Select>-->
          <!--          </FormItem>-->
          <FormItem label="通道类型" prop="channelType" class="form-item-box">
            <Select
              v-model="searchForm.channelType"
              class="inputWidth180"
              placeholder="请选择"
            >
              <Option
                :key="item.code"
                :value="Number(item.code)"
                v-for="item in dictAisleType"
              >
                {{ item.label }}
              </Option>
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
  dictAisleType,
  dictPayType,
  getLabel,
  getLabelColor,
  tableHeight,
} from "@/libs/dict";
import {
  payChannelDel,
  payChannelEdit,
  payChannelList,
} from "@/api/fiance-api";
export default {
  name: "pay-online-manage1",
  mixins: [mixins, permissionsMins],
  components: {
    addEditModal,
  },
  computed: {
    dictAisleType() {
      return dictAisleType;
    },
    dictPayType() {
      return dictPayType;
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
      tabInitValue: 0,
      searchForm: {
        merchantId: null,
        payType: null,
        channelType: null,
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
          width: 90,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.id || "--");
          },
        },
        {
          title: "通道LOGO",
          key: "icon",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            if (!row.icon) {
              return h("div", "--");
            }
            return h("img", {
              attrs: {
                src: row.icon,
                alt: "通道LOGO",
              },
              style: {
                width: "50px",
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
          title: "通道名称",
          key: "description",
          align: "center",
          width: 220,
          render: (h, { row }) => {
            return h("div", row.description || "--");
          },
        },
        {
          title: "商户编号",
          key: "merchantId",
          align: "center",
          width: 100,
          render: (h, { row }) => {
            return h("div", row.merchantId || "--");
          },
        },
        {
          title: "通道类型",
          key: "channelType",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(dictAisleType, row.channelType),
                  },
                },
                getLabel(dictAisleType, row.channelType)
              ),
            ]);
          },
        },
        {
          title: "支付方式",
          key: "payType",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(dictPayType, row.payType),
                  },
                },
                getLabel(dictPayType, row.payType)
              ),
            ]);
          },
        },
        {
          title: "API_KEY",
          key: "apiKey",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", { class: "ellipsis-cell" }, row.apiKey || "--");
          },
        },
        {
          title: "API_SECRET_KEY ",
          key: "apiSecretKey",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h(
              "div",
              { class: "ellipsis-cell" },
              row.apiSecretKey || "--"
            );
          },
        },
        {
          title: "通道编码",
          key: "bankCode",
          width: 130,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.bankCode || "--");
          },
        },
        {
          title: "支付api地址",
          key: "payApi",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", { class: "ellipsis-cell" }, row.payApi || "--");
          },
        },
        {
          title: "回调地址",
          key: "callBack",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", { class: "ellipsis-cell" }, row.callBack || "--");
          },
        },
        {
          title: "最小充值金额",
          key: "minRecharge",
          width: 140,
          sortable: true,
          align: "center",
          render: (h, { row }) => {
            return h("div", toDecimal(row.minRecharge) || "--");
          },
        },
        {
          title: "最大充值金额",
          key: "maxRecharge",
          width: 140,
          sortable: true,
          align: "center",
          render: (h, { row }) => {
            return h("div", toDecimal(row.maxRecharge) || "--");
          },
        },
        {
          title: "快捷金额",
          key: "quickValue",
          width: 170,
          align: "center",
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
          key: "status",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            return h("div", [
              h("i-switch", {
                props: {
                  value: row.status == 1 ? true : false,
                  disabled: !this.permissions.includes("edit"),
                },
                on: {
                  input: (newValue) => {
                    console.log(newValue);
                    payChannelEdit({ ...row, status: newValue ? 1 : 2 }).then(
                      (res) => {
                        if (res.success) {
                          this.getDataList();
                          this.$Message.success("操作成功");
                        }
                      }
                    );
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
          title: "更新时间",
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
      payChannelList(params).then((res) => {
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
    // 删除
    remove(row) {
      this.$Modal.confirm({
        title: `温馨提示`,
        content: `删除后无法恢复，请谨慎操作!`,
        loading: true,
        onOk: () => {
          payChannelDel({ id: row.id })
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
    tabChange(value) {
      this.searchForm.payType = value ? value : null;
      this.handleSearch();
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
