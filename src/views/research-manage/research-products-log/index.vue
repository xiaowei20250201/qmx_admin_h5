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
          <FormItem label="团购ID" prop="researchId" class="form-item-box">
            <Input
              v-model="searchForm.researchId"
              class="inputWidth180"
              clearable
              placeholder="请输入团购ID"
              type="text"
            />
          </FormItem>
          <FormItem label="产品分包ID" prop="researchStartupId" class="form-item-box">
            <Input
                v-model="searchForm.researchStartupId"
                class="inputWidth180"
                clearable
                placeholder="请输入产品分包ID"
                type="text"
            />
          </FormItem>
          <FormItem label="团购名称" prop="name" class="form-item-box">
            <Input
              v-model="searchForm.name"
              class="inputWidth180"
              clearable
              placeholder="请输入团购名称"
              type="text"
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
          <FormItem label="会员手机号" prop="phone" class="form-item-box">
            <Input
              v-model="searchForm.phone"
              class="inputWidth180"
              clearable
              placeholder="请输入会员手机号"
              type="text"
            />
          </FormItem>
          <!--          <FormItem label="团购类型" prop="type" class="form-item-box">-->
          <!--            <Select-->
          <!--              v-model="searchForm.type"-->
          <!--              class="inputWidth180"-->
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
          <FormItem label="拖账号" prop="isTest" class="form-item-box5">
            <Select
              v-model="searchForm.isTest"
              class="inputWidth180"
              clearable
              placeholder="请选择"
            >
              <Option
                :key="item.code"
                :value="Number(item.code)"
                v-for="item in dictIsTrueStatus"
                >{{ item.label }}</Option
              >
            </Select>
          </FormItem>
          <FormItem label="应收本金" class="form-item-box5">
            <Row>
              <Col>
                <FormItem prop="ysMinPrincipal" class="form-item-box5">
                  <InputNumber
                    :max="999999999999999"
                    :min="0"
                    v-model="searchForm.ysMinPrincipal"
                    placeholder="开始"
                    style="width: 80px"
                  />
                </FormItem>
              </Col>
              <Col> - &nbsp;</Col>
              <Col>
                <FormItem prop="ysMaxPrincipal" class="form-item-box5">
                  <InputNumber
                    :max="999999999"
                    :min="0"
                    v-model="searchForm.ysMaxPrincipal"
                    placeholder="结束"
                    style="width: 80px"
                  />
                </FormItem>
              </Col>
            </Row>
          </FormItem>
          <FormItem label="应收利息" class="form-item-box5">
            <Row>
              <Col>
                <FormItem prop="ysMinInterest" class="form-item-box5">
                  <InputNumber
                    :max="999999999"
                    :min="0"
                    v-model="searchForm.ysMinInterest"
                    placeholder="开始"
                    style="width: 80px"
                  />
                </FormItem>
              </Col>
              <Col> - &nbsp;</Col>
              <Col>
                <FormItem prop="ysMaxInterest" class="form-item-box5">
                  <InputNumber
                    :max="999999999"
                    :min="0"
                    v-model="searchForm.ysMaxInterest"
                    placeholder="结束"
                    style="width: 80px"
                  />
                </FormItem>
              </Col>
            </Row>
          </FormItem>
          <FormItem label="参与时间" class="form-item-box5">
            <DatePicker
                :editable="false"
                v-model="selectDate2"
                :options="{ shortcuts: shortcuts() }"
                class="inputWidth180"
                clearable
                format="yyyy-MM-dd"
                placeholder="选择起-始时间"
                type="daterange"
                @on-change="selectDateRange2"
            />
          </FormItem>
          <FormItem label="到期时间" class="form-item-box5">
            <DatePicker
              :editable="false"
              v-model="selectDate"
              :options="{ shortcuts: shortcuts() }"
              class="inputWidth180"
              clearable
              format="yyyy-MM-dd"
              placeholder="选择起-始时间"
              type="daterange"
              @on-change="selectDateRange"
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
        <span>
          <Button style="margin-right: 10px" type="warning"
            >$总本金: {{ toDecimal(totalPrincipal) }}</Button
          >
          <Button style="margin-right: 10px" type="warning"
            >$总利息: {{ toDecimal(totalInterest) }}</Button
          >
        </span>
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
  dictIsTrueStatus,
  dictStartCyStatus,
  getLabel,
  getLabelColor,
  instituteProductStatus,
  tableHeight,
} from "@/libs/dict";
import { convertEmptyStringsToNull, toDecimal } from "@/libs/util";
import {getscaleResearchProList, researchEcologyProList, scaleEcologyProList} from "@/api/products-api";
export default {
  name: "research-products-log1",
  mixins: [mixins, permissionsMins],
  computed: {
    instituteProductStatus() {
      return instituteProductStatus;
    },
    dictIsTrueStatus() {
      return dictIsTrueStatus;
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
      selectDate: null,
      selectDate2: null,
      tabInitValue: 0,
      dataListType: [],
      searchForm: {
        page: 1,
        pageSize: 15,
        researchId: null,
        researchStartupId: null,
        type: 0,
        name: null,
        phone: null,
        isTest: null, // 是否拖
        realName: null, // 真实姓名
        ysMinPrincipal: null, // 应收本金 start
        ysMaxPrincipal: null, // 应收本金 start
        ysMinInterest: null, // 应收利息 start
        ysMaxInterest: null, // 应收利息 end
        startTime: null,
        endTime: null,
        participationTimeStart: null,
        participationTimeEnd: null,
      },
      totalPrincipal: 0.0, // 总本金
      totalInterest: 0.0, // 总利息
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
          width: 110,
          render: (h, { row }) => {
            return h("div", row.id || "--");
          },
        },
        {
          title: "团购ID",
          key: "researchId",
          align: "center",
          width: 100,
          render: (h, { row }) => {
            return h("div", row.researchId || "--");
          },
        },
        {
          title: "团购产品分包ID",
          key: "researchStartupId",
          align: "center",
          width: 95,
          render: (h, { row }) => {
            return h("div", row.researchStartupId || "--");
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
          title: "数据类型",
          key: "dataType",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(dictStartCyStatus, row.dataType),
                  },
                },
                getLabel(dictStartCyStatus, row.dataType)
              ),
            ]);
          },
        },
        {
          title: "真实姓名",
          key: "realName",
          align: "center",
          width: 120,
          render: (h, { row }) => {
            return h("div", row.realName || "--");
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
          title: "是否拖",
          key: "isTest",
          width: 85,
          align: "center",
          render: (h, { row }) => {
            return h(
              "Tag",
              { props: { color: row.isTest ? "red" : "green" } },
              row.isTest ? "是" : "否"
            );
          },
        },
        {
          title: "应收本金",
          key: "ysPrincipal",
          align: "center",
          width: 130,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.ysPrincipal || "--");
          },
        },
        {
          title: "应收利息",
          key: "ysInterest",
          align: "center",
          width: 130,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.ysInterest || "--");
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
        //   title: "单用户可参与研发次数",
        //   key: "rdTime",
        //   align: "center",
        //   width: 110,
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
        // {
        //   title: "状态",
        //   key: "state",
        //   align: "center",
        //   width: 110,
        //   render: (h, { row }) => {
        //     return h("div", [
        //       h(
        //         "Tag",
        //         {
        //           props: {
        //             color: getLabelColor(ecologicalProductsStatus, row.state),
        //           },
        //         },
        //         getLabel(ecologicalProductsStatus, row.state)
        //       ),
        //     ]);
        //   },
        // },
        {
          title: "参与时间",
          key: "participationTime",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", row.participationTime || "--");
          },
        },
        {
          title: "分红到期时间",
          width: 170,
          key: "fhExpirationDate",
          align: "center",
          render: (h, { row }) => {
            return h("div", row.fhExpirationDate || "--");
          },
        },
      ],
    };
  },
  methods: {
    toDecimal,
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
      const params = convertEmptyStringsToNull(this.searchForm);
      getscaleResearchProList(params).then((res) => {
        this.loading = false;
        if (res.code === 200) {
          this.dataList = res.result.pageInfoVO.records;
          this.total = res.result.pageInfoVO.total;
          this.totalPrincipal = res.result.totalPrincipal; // 总本金
          this.totalInterest = res.result.totalInterest; // 总利息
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
      this.selectDate = null;
      this.selectDate2 = null;
      this.searchForm.timeStart = null;
      this.searchForm.timeEnd = null;
      this.searchForm.participationTimeStart = null;
      this.searchForm.participationTimeEnd = null;
      // 重新加载数据
      this.getDataListType();
      this.getDataList();
    },
    selectDateRange(v) {
      if (v) {
        this.searchForm.startTime = v[0] ? v[0] + " 00:00:00" : null;
        this.searchForm.endTime = v[1] ? v[1] + " 23:59:59" : null;
      }
    },
    selectDateRange2(v) {
      if (v) {
        this.searchForm.participationTimeStart = v[0] ? v[0] + " 00:00:00" : null;
        this.searchForm.participationTimeEnd = v[1] ? v[1] + " 23:59:59" : null;
      }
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
