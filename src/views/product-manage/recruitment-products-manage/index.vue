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
          <FormItem label="产品名称" prop="name" class="form-item-box">
            <Input
              v-model="searchForm.name"
              class="inputWidth180"
              clearable
              placeholder="请输入产品名称"
              type="text"
            />
          </FormItem>
          <!--          <FormItem label="生态类型" prop="type" class="form-item-box">-->
          <!--            <Select-->
          <!--              v-model="searchForm.type"-->
          <!--              class="inputWidth180"-->
          <!--              clearable-->
          <!--              placeholder="请选择"-->
          <!--            >-->
          <!--              <Option-->
          <!--                :key="item.code"-->
          <!--                :value="Number(item.code)"-->
          <!--                v-for="item in dictScaleEcologyProStatus"-->
          <!--              >-->
          <!--                {{ item.label }}-->
          <!--              </Option>-->
          <!--            </Select>-->
          <!--          </FormItem>-->
          <FormItem label="状态" prop="recruitState" class="form-item-box">
            <Select
              v-model="searchForm.recruitState"
              class="inputWidth180"
              clearable
              placeholder="请选择"
            >
              <Option
                :key="item.code"
                :value="Number(item.code)"
                v-for="item in recruitmentProductsStatus"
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

    <!--招募令-->
    <transModal v-model="visible" :data="form" @on-submit="getDataList" />
  </div>
</template>

<script>
import transModal from "./modal/transModal.vue";
import mixins from "@views/mixins";
import permissionsMins from "@views/permissionsMins";
import {
  dictDividendRulesStatus,
  dictScaleEcologyProStatus,
  dictUserStatus,
  getLabel,
  getLabelColor,
  getLabelObj,
  recruitmentProductsStatus,
} from "@/libs/dict";
import { convertEmptyStringsToNull, toDecimal, viewImage } from "@/libs/util";
import {getRecruitmentList, recruitmentEdit, scaleEcologyProList} from "@/api/products-api";
export default {
  name: "recruitment-products-manage1",
  mixins: [mixins, permissionsMins],
  components: {
    transModal,
  },
  computed: {
    dictScaleEcologyProStatus() {
      return dictScaleEcologyProStatus;
    },
    recruitmentProductsStatus() {
      return recruitmentProductsStatus;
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
        type: null,
        name: null,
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
          title: "活动ID",
          key: "recruitId",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            return h("div", row.recruitId || "--");
          },
        },
        {
          title: "产品名称",
          key: "name",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", row.name || "--");
          },
        },
        {
          title: "图片",
          key: "picture",
          align: "center",
          width: "90",
          render: (h, { row }) => {
            if (!row.picture || row.picture == "-") {
              return h("div", "--");
            }
            return h("img", {
              attrs: {
                src: row.picture,
              },
              style: {
                display: "inline-block",
                width: "50px",
                height: "auto",
                margin: "5px",
                cursor: "pointer",
              },
              on: {
                click: () => viewImage(row.picture),
              },
            });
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
          title: "权益权重",
          key: "equityWeight",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(dictUserStatus, row.equityWeight),
                  },
                },
                getLabel(dictUserStatus, row.equityWeight)
              ),
            ]);
          },
        },
        {
          title: "招募令状态",
          key: "recruitState",
          align: "center",
          width: 130,
          sortable: true,
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(
                      recruitmentProductsStatus,
                      row.recruitState
                    ),
                  },
                },
                getLabel(recruitmentProductsStatus, row.recruitState)
              ),
            ]);
          },
        },
        {
          title: "最低参与会员等级",
          key: "equityWeightLevel",
          align: "center",
          width: 120,
          sortable: true,
          render: (h, { row }) => {
            if (!row.equityWeightLevel && row.equityWeightLevel != 0) {
              return h("div", "--");
            }
            return h("div", row.equityWeightLevel);
          },
        },
        {
          title: "已购买次数",
          key: "buyTimes",
          align: "center",
          width: 140,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.buyTimes || "--");
          },
        },
        // {
        //   title: "真实购买次数",
        //   key: "realBuyNum",
        //   align: "center",
        //   width: 140,
        //   sortable: true,
        //   render: (h, { row }) => {
        //     return h("div", row.realBuyNum || "--");
        //   },
        // },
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
        //   width: 110,
        //   render: (h, { row }) => {
        //     return h("div", row.rdTime || "--");
        //   },
        // },
        {
          title: "单用户研发次数限制",
          key: "limitNum",
          align: "center",
          width: 120,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.limitNum === 0 ? "无限制" : row.limitNum);
          },
        },
        {
          title: "研发周期",
          key: "rdCycle",
          align: "center",
          width: 120,
          render: (h, { row }) => {
            return h("div", `${row.rdCycle} 天`);
          },
        },
        {
          title: "研发权益",
          key: "rdRights",
          align: "center",
          sortable: true,
          width: 120,
          render: (h, { row }) => {
            return h("div", row.rdRights || "--");
          },
        },

        {
          title: "研发总额",
          key: "rdTotalAmount",
          align: "center",
          width: 140,
          sortable: true,
          render: (h, { row }) => {
            return h("div", toDecimal(row.rdTotalAmount));
          },
        },
        {
          title: "研发总次数",
          key: "times",
          align: "center",
          width: 130,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.times);
          },
        },
        {
          title: "虚拟份数",
          key: "virtualTimes",
          align: "center",
          width: 120,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.virtualTimes);
          },
        },
        {
          title: "红包金额",
          key: "redAmount",
          align: "center",
          width: 120,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.redAmount);
          },
        },
        {
          title: "招募令结束时间",
          key: "endTime",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", row.endTime || "--");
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
                    recruitmentEdit({ ...row, isEnabled: newValue }).then(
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
                      size: "small",
                      icon: "ios-create-outline",
                    },
                    style: { marginRight: "5px", marginTop: "5px" },
                    on: {
                      click: () => {
                        this.trans(row);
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
    tableHeight() {
      return 600;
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
      const params = convertEmptyStringsToNull(this.searchForm);
      getRecruitmentList(params).then((res) => {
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
      scaleEcologyProList({}).then((res) => {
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
      this.getDataListType();
      this.getDataList();
    },
    // 转入招募令
    trans(v) {
      for (let attr in v) {
        if (v[attr] == null) {
          v[attr] = "";
        }
      }
      let str = JSON.stringify(v);
      let data = JSON.parse(str);
      this.form = data;
      this.visible = true;
    },
    tabChange(value) {
      this.searchForm.type = value ? value : 0;
      this.handleSearch();
    },
  },
  async mounted() {
    await this.getDataListType();
    this.getDataList();
  },
};
</script>
<style>

</style>
