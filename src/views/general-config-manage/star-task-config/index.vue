<template>
  <div class="search">
    <Card>
      <!--<Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="70" :model="searchForm" inline>
          <FormItem label="名称" prop="name" class="form-item-box">
            <Input
              v-model="searchForm.name"
              class="inputWidth200"
              clearable
              placeholder="请输入名称"
              type="text"
            />
          </FormItem>
          <FormItem label="状态" prop="status" class="form-item-box5">
            <Select
              v-model="searchForm.status"
              class="inputWidth150"
              placeholder="请选择"
              clearable
            >
              <Option :value="0">禁用</Option>
              <Option :value="1">启用</Option>
            </Select>
          </FormItem>
          <FormItem class="br" style="margin-left: -35px">
            <Button icon="ios-search" type="primary" @click="handleSearch"
              >搜索</Button
            >
            <Button @click="handleReset">重置</Button>
          </FormItem>
        </Form>
      </Row>-->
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
      <!--<Row class="page" justify="end" type="flex">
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
      </Row>-->
    </Card>

    <!--新增，编辑-->
    <addEditModal
      v-model="visible"
      :data="form"
      :type="showType"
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
  getStarTaskList,
  deleteStarTask, getStarCardList
} from "@/api/general-config-api";
import {convertEmptyStringsToNull} from "@/libs/util";
export default {
  name: "star-task-config",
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
        name: null,
        status: ''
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
          title: "标题",
          key: "title",
          align: "center",
          minWidth: 120,
        },
        {
          title: "解锁国家数量",
          key: "count",
          align: "center",
          minWidth: 100,
        },
        {
          title: "奖励金额",
          key: "amount",
          align: "center",
          minWidth: 120,
        },
        {
          title: "奖励卡片",
          key: "cardNames",
          align: "center",
          minWidth: 200,
        },
        {
          title: "描述",
          key: "content",
          align: "center",
          minWidth: 200,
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
          title: "更新时间",
          key: "updatedTime",
          align: "center",
          minWidth: 170,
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
      const params = convertEmptyStringsToNull(this.searchForm);
      getStarTaskList(params).then((res) => {
        this.loading = false;
        if (res.code === 200) {
          const result = res?.result;
          this.dataList = result?.map(item => {
            return {
              ...item,
              cardNames: (item.cardIds ? item.cardIds?.split(',') : [])
                  .map(id => {
                    const card = this.cardList.find(c => c.id === Number(id)); // 转成数字
                    return card ? card.name : null;
                  })
                  .filter(Boolean)
                  .join(', ')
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
    handleSearch() {
      this.searchForm.page = 1;
      this.getDataList();
    },
    handleReset() {
      this.$refs.searchForm.resetFields();
      this.searchForm.page = 1;
      this.searchForm.pageSize = 10;
      this.searchForm.description = null;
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
          deleteStarTask({ id: row.id })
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
    getCardList(){
      return getStarCardList({ page: 1, pageSize: 500, status: 1 }).then((res) => {
        if (res.code === 200) {
          this.cardList = res.result;
        }
      });
    }
  },
  async mounted() {
    await this.getCardList();
    this.getDataList();
  },
};
</script>
