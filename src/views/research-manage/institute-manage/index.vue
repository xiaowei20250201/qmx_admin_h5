<template>
  <div class="search">
    <Card>
      <div class="tab-box-v">
        <Tabs type="card" @on-click="tabChange" v-model="tabInitValue">
          <TabPane name="" label="全部"></TabPane>
          <TabPane
              :name="item.code + ''"
              :label="item.label"
              :key="item.code"
              v-for="item in dataListType"
          ></TabPane>
        </Tabs>
      </div>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="85" :model="searchForm" inline>
          <FormItem label="团购名称	" prop="name" class="form-item-box">
            <Input
              v-model="searchForm.name"
              class="inputWidth180"
              clearable
              placeholder="请输入团购名称	"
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

    <!--新增，编辑-->
    <addEditModal
      v-model="visible"
      :data="form"
      :type="showType"
      :dataListType="dataListType"
      :levelList="levelList"
      :cardList="cardList"
      @on-submit="addEditRest"
    />
  </div>
</template>

<script>
import addEditModal from "./modal/addEditModal.vue";
import mixins from "@views/mixins";
import permissionsMins from "@views/permissionsMins";
import {
  dictDividendRulesStatus, dictIsTrueStatus,
  dictPropStatus,
  getLabel,
  getLabelColor,
  getLabelObj,
  instituteProductStatus,
  tableHeight,
} from "@/libs/dict";
import { convertEmptyStringsToNull, toDecimal, viewImage } from "@/libs/util";
import {
  getScaleResearchProList, researchEcologyProList, scaleEcologyProList,
  scaleResearchProDel,
  scaleResearchProEdit,
} from "@/api/products-api";
import { getLevelConfig } from "@/api/app-api";
import {getStarCardList} from "@/api/general-config-api";
export default {
  name: "institute-manage1",
  mixins: [mixins, permissionsMins],
  components: {
    addEditModal,
  },
  computed: {
    instituteProductStatus() {
      return instituteProductStatus;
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
      levelList: [], // vip等级
      dataListType: [],
      searchForm: {
        type: null,
        name: null,
      },
      cardList: [],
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
          title: "团购名称",
          key: "name",
          align: "center",
          width: 150,
          render: (h, { row }) => {
            return h("div", row.name || "--");
          },
        },
        {
          title: "图片",
          key: "picture",
          align: "center",
          width: "120",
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
                width: "40px",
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
          title: "团购类型",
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
          title: "团购状态",
          key: "proState",
          align: "center",
          sortable: true,
          width: 130,
          render: (h, { row }) => {
            return h("div", [
              h(
                "Tag",
                {
                  props: {
                    color: getLabelColor(dictPropStatus, row.proState),
                  },
                },
                getLabel(dictPropStatus, row.proState)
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
        {
          title: "单用户启动限制次数",
          key: "limitNum",
          align: "center",
          width: 130,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.limitNum === 0 ? "不限制" : row.limitNum);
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
          width: 120,
          sortable: true,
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
          title: "启动红包",
          key: "startupBonus",
          align: "center",
          width: 120,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.startupBonus);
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
          title: "分包份数",
          key: "subcontractNum",
          align: "center",
          width: 120,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.subcontractNum);
          },
        },
        {
          title: "虚拟份数",
          key: "virtualNum",
          align: "center",
          width: 120,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.virtualNum);
          },
        },
        {
          title: "启动倒计时(天)",
          key: "startCountdown",
          align: "center",
          width: 150,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.startCountdown);
          },
        },
        {
          title: "已启动次数",
          key: "startNum",
          align: "center",
          width: 150,
          sortable: true,
          render: (h, { row }) => {
            return h("div", row.startNum || 0);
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
          title: "排序",
          key: "sort",
          align: "center",
          width: 100,
          render: (h, { row }) => {
            return h("div", row.sort || '--');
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
          title: "卡片",
          key: "cardName",
          align: "center",
          width: 250,
          render: (h, { row }) => {
            return h("div", row.cardName || "--");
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
          title: "排序",
          key: "sort",
          align: "center",
          width: 90,
          render: (h, { row }) => {
            return h("div", row.sort || "--");
          },
        },
        {
          title: "是否开启",
          key: "isEnabled",
          fixed: "right",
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
                    scaleResearchProEdit({ ...row, isEnabled: newValue }).then(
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
          align: "center",
          fixed: "right",
          width: 140,
          render: (h, { row }) => {
            return h(
              "Dropdown",
              {
                props: {
                  trigger: "click",
                  transfer: true,
                  transferClassName: "dropdownH",
                  style: {
                    textAlign: "center",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  },
                },
              },
              [
                h("Button", [
                  "操作产品",
                  h("Icon", { props: { type: "md-arrow-dropdown" } }),
                ]),
                h("DropdownMenu", { slot: "list" }, [
                  this.permissions.includes("edit") &&
                    h("DropdownItem", [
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
                        "编辑"
                      ),
                    ]),
                  this.permissions.includes("delete") &&
                    h("DropdownItem", [
                      h(
                        "Button",
                        {
                          props: {
                            long: true,
                            type: "error",
                            size: "small",
                            icon: "ios-trash-outline",
                          },
                          on: {
                            click: () => {
                              this.remove(row);
                            },
                          },
                        },
                        "删除"
                      ),
                    ]),
                ]),
              ]
            );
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
      const params = convertEmptyStringsToNull(this.searchForm);
      getScaleResearchProList(params).then((res) => {
        this.loading = false;
        if (res.code === 200) {
          this.dataList = (res.result.records || []).map(item => {
            return {
              ...item,
              cardName: (() => {
                if (!item.cardIds) return '--';
                const ids = item?.cardIds.split(',').map(id => Number(id));
                const names = ids
                    .map(id => this.cardList.find(c => c.id === id)?.name)
                    .filter(Boolean);

                return names.length ? names.join('，') : '--';
              })()
            };
          });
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
      this.getDataListType();
      this.getDataList();
    },
    addEditRest() {
      if (this.showType == "0") {
        this.searchForm.page = 1;
      }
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
          scaleResearchProDel({ id: row.id })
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
    async getCardList() {
      try {
        const vList = await getLevelConfig({});
        this.levelList = vList.result || [];
      } catch (err) {
        this.levelList = [];
      }
      return getStarCardList({page: 1, pageSize: 500, status: 1}).then((res) => {
        if (res.code === 200) {
          this.cardList = res.result;
        }
      });
    }
  },
  async mounted() {
    await this.getCardList();
    await this.getDataListType();
    this.getDataList();
  },
};
</script>
<style>

</style>
