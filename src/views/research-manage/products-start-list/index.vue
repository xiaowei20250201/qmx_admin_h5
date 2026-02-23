<template>
  <div class="search">
    <Card>
      <div class="tab-box-v">
        <Tabs type="card" @on-click="tabChange" v-model="tabInitValue">
          <TabPane name="" label="全部"></TabPane>
          <TabPane
              :name="item.code"
              :label="item.label"
              :key="item.code"
              v-for="item in dataListType"
          ></TabPane>
        </Tabs>
      </div>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="85" :model="searchForm" inline>
          <FormItem label="团购名称" prop="name" class="form-item-box">
            <Input
              v-model="searchForm.name"
              class="inputWidth150"
              clearable
              placeholder="请输入团购名称"
              type="text"
            />
          </FormItem>
          <FormItem label="会员手机号" prop="phone" class="form-item-box">
            <Input
              v-model="searchForm.phone"
              class="inputWidth150"
              clearable
              placeholder="请输入会员手机号"
              type="text"
            />
          </FormItem>
          <!--          <FormItem label="研究类型" prop="type" class="form-item-box">-->
          <!--            <Select-->
          <!--              v-model="searchForm.type"-->
          <!--              class="inputWidth150"-->
          <!--              clearable-->
          <!--              placeholder="请选择"-->
          <!--            >-->
          <!--              <Option-->
          <!--                :key="item.code"-->
          <!--                :value="Number(item.code)"-->
          <!--                v-for="item in instituteProductStatus"-->
          <!--              >-->
          <!--                {{ item.label }}-->
          <!--              </Option>-->
          <!--            </Select>-->
          <!--          </FormItem>-->
          <FormItem label="状态" prop="state" class="form-item-box">
            <Select
              v-model="searchForm.state"
              class="inputWidth150"
              clearable
              placeholder="请选择"
            >
              <Option
                :value="Number(item.code)"
                v-for="item in dictProductsStatus"
                :key="item.code"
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
          :page-size-opts="[10, 15, 20, 50]"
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
import permissionsMins from "@views/permissionsMins";
import { lotteryConfigDelete } from "@/api/app-api";
import {
  dictDividendRulesStatus,
  dictProductsStatus,
  getLabel,
  getLabelColor,
  instituteProductStatus,
  tableHeight,
} from "@/libs/dict";
import { convertEmptyStringsToNull, toDecimal } from "@/libs/util";
import {getProductsStartList, researchEcologyProList, scaleEcologyProList} from "@/api/products-api";
export default {
  name: "products-start-list1",
  mixins: [mixins, permissionsMins],
  computed: {
    instituteProductStatus() {
      return instituteProductStatus;
    },
    dictProductsStatus() {
      return dictProductsStatus;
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
      dataListType: [],
      searchForm: {
        pageSize: 15,
        researchId: null,
        type: 0,
        name: null,
        phone: null,
        state: 0,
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
          width: 90,
          render: (h, { row }) => {
            return h("div", row.id || "--");
          },
        },
        {
          title: "团购ID",
          key: "researchId",
          align: "center",
          width: 90,
          render: (h, { row }) => {
            return h("div", row.researchId || "--");
          },
        },
        {
          title: "团购名称",
          key: "name",
          align: "center",
          width: 150,
          render: (h, { row }) => {
            return h("div", row.name || "--");
          },
        },
        {
          title: "产品类型",
          key: "type",
          align: "center",
          width: 120,
          render: (h, { row }) => {
            return h("div", [
              h(
                  "Tag",
                  {
                    props: {
                      color: getLabelColor(this.dataListType, row.type),
                    },
                  },
                  getLabel(this.dataListType, row.type)
              ),
            ]);
          },
        },
        {
          title: "会员手机号",
          key: "phone",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            return h("div", row.phone || "--");
          },
        },
        {
          title: "分红规则",
          key: "rules",
          align: "center",
          width: 180,
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(dictDividendRulesStatus, row.rules),
                  },
                },
                getLabel(dictDividendRulesStatus, row.rules)
              ),
            ]);
          },
        },
        {
          title: "个人权益",
          key: "personalRights",
          align: "center",
          width: 120,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.personalRights || "--");
          },
        },
        {
          title: "状态",
          key: "state",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(dictProductsStatus, row.state),
                  },
                },
                getLabel(dictProductsStatus, row.state)
              ),
            ]);
          },
        },
        {
          title: "单用户每份投入研发金额",
          key: "rdAmount",
          align: "center",
          width: 130,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.rdAmount));
          },
        },
        // {
        //   title: "用户单次购买研发份数",
        //   key: "rdTime",
        //   align: "center",
        //   width: 150,
        //   render: (h, { row }) => {
        //     return h("div", row.rdTime || "--");
        //   },
        // },
        {
          title: "团购周期（天）",
          key: "rdCycle",
          align: "center",
          width: 170,
          sortable: true,
          render: (h, { row }) => {
            return h("div", `${row.rdCycle}`);
          },
        },
        {
          title: "研发权益",
          key: "rdRights",
          align: "center",
          width: 120,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.rdRights || "--");
          },
        },
        {
          title: "合作权益",
          key: "cooperationRights",
          align: "center",
          width: 150,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.cooperationRights || "--");
          },
        },
        {
          title: "团购总金额(分包总金额)",
          key: "rdTotalAmount",
          align: "center",
          width: 140,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.rdRights || "--"));
          },
        },
        {
          title: "研发总次数",
          key: "times",
          align: "center",
          width: 140,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.times || "--");
          },
        },
        {
          title: "启动红包",
          key: "startupBonus",
          align: "center",
          width: 120,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.startupBonus));
          },
        },
        {
          title: "参与红包",
          key: "participationBonus",
          align: "center",
          width: 130,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.participationBonus));
          },
        },
        {
          title: "已购买次数",
          key: "buyTimes",
          align: "center",
          width: 130,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.buyTimes || "--");
          },
        },
        {
          title: "真实启动次数",
          key: "realBuyNum",
          align: "center",
          width: 150,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.realBuyNum || 0);
          },
        },
        {
          title: "启动倒计时(天)",
          key: "startCountdown",
          align: "center",
          width: 150,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.startCountdown || "--");
          },
        },
        {
          title: "邀请码",
          key: "invitationCode",
          align: "center",
          width: 140,
          render: (h, { row }) => {
            return h("div", row.invitationCode);
          },
        },
        {
          title: "发起时间",
          key: "launchTime",
          align: "center",
          width: 180,
          render: (h, { row }) => {
            return h("div", row.launchTime);
          },
        },
        {
          title: "启动成功时间",
          key: "startupSuccessTime",
          align: "center",
          width: 180,
          render: (h, { row }) => {
            return h("div", row.startupSuccessTime || "--");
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
    async getDataList() {
      // 多条件搜索用户列表
      this.loading = true;
      if (!this.searchForm.type) {
        this.searchForm.type = 0;
      }
      if (!this.searchForm.state) {
        this.searchForm.state = 0;
      }
      const params = convertEmptyStringsToNull(this.searchForm);
      getProductsStartList(params).then((res) => {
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
    getDataListType() {
      const colorMap = {
        0: '#8416f8',
        1: '#04c99b',
        2: '#e80440',
        3: '#f1a71f',
        4: '#f80a26',
        5: '#5bb9fc',
        6: '#3b3bf7',
        7: '#0fb60f',
        8: '#f80a26',
        9: '#c81df8',
        10: '#f80a26',
      }
      // 多条件搜索用户列表
      this.loading = true;
      researchEcologyProList({}).then((res) => {
        this.loading = false;
        if (res.code === 200) {
          this.dataListType = res.result?.map((item,index) => {
            return { code: item.id, label: item.name, color: colorMap[index]? colorMap[index]: 'green'};
          });
          // this.total = res.result.total;
          // if (this.dataList.length == 0 && this.searchForm.page > 1) {
          //   this.searchForm.page -= 1;
          //   this.getDataList();
          // }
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
      // 重新加载数据
      this.getDataListType();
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
    tabChange(value) {
      this.searchForm.type = value ? value : 0;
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
  async mounted() {
    // 重新加载数据
    await this.getDataListType();
    this.getDataList();
  },
};
</script>
<style>

</style>
