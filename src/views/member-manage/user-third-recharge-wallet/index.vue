<template>
  <div class="search">
    <Card>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="85" :model="searchForm" inline>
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
              class="inputWidth180"
              clearable
              placeholder="请输入真实姓名"
              type="text"
            />
          </FormItem>
          <FormItem label="会员手机号" prop="mobile" class="form-item-box">
            <Input
              v-model="searchForm.mobile"
              class="inputWidth180"
              clearable
              placeholder="请输入会员手机号"
              type="text"
            />
          </FormItem>
          <FormItem label="拖账号" prop="isTest" class="form-item-box">
            <Select
              v-model="searchForm.isTest"
              class="inputWidth180"
              placeholder="请选择"
            >
              <Option :value="1">是</Option>
              <Option :value="0">否</Option>
            </Select>
          </FormItem>
          <FormItem label="钱包地址" prop="walletAddress" class="form-item-box">
            <Input
              v-model="searchForm.walletAddress"
              class="inputWidth180"
              placeholder="请输入钱包地址"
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
    <!--    <addEditModal-->
    <!--      v-model="visible"-->
    <!--      :data="form"-->
    <!--      :type="showType"-->
    <!--      @on-submit="addEditRest"-->
    <!--    />-->
  </div>
</template>

<script>
import addEditModal from "./modal/addEditModal.vue";
import mixins from "@views/mixins";
import permissionsMins from "@views/permissionsMins";
import { convertEmptyStringsToNull } from "@/libs/util";
import {
  dictIsTrueStatus,
  getLabel,
  getLabelColor,
  tableHeight,
} from "@/libs/dict";
import {
  memberUsdtRechargeAddress,
  memberUsdtRechargeAddressDel,
} from "@/api/fiance-api";
export default {
  name: "user-third-recharge-wallet1",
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
        uid: null,
        mobile: null,
        realName: null,
        isTest: null,
        walletAddress: null,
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
          title: "拖账号",
          key: "isTest",
          align: "center",
          render: (h, { row }) => {
            return h(
              "Tag",
              {
                props: {
                  color: getLabelColor(dictIsTrueStatus, row.isTest),
                },
              },
              getLabel(dictIsTrueStatus, row.isTest)
            );
          },
        },
        {
          title: "会员手机号",
          key: "mobile",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.mobile || "--");
          },
        },
        {
          title: "钱包地址",
          key: "bindingAddress",
          align: "center",
          width: 600,
          render: (h, { row }) => {
            return h("div", row.bindingAddress || "--");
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
          width: 110,
          align: "center",
          fixed: "right",
          render: (h, { row }) => {
            return h("div", { style: { margin: "5px" } }, [
              this.permissions.includes("delete") &&
                h(
                  "Button",
                  {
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
                  },
                  "删除"
                ),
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
      memberUsdtRechargeAddress(params).then((res) => {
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
          memberUsdtRechargeAddressDel({ id: row.id })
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
  },
  mounted() {
    this.getDataList();
  },
};
</script>
