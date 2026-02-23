<template>
  <div class="search">
    <Card>
      <div class="tab-box-v">
        <Tabs type="card" @on-click="tabChange" v-model="tabInitValue">
          <TabPane label="全部"></TabPane>
          <TabPane
            :label="item.label"
            v-for="item in dictUserAuthentication()"
          ></TabPane>
        </Tabs>
      </div>
      <Row v-show="openSearch" @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="90" :model="searchForm" inline>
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
              autocomplete="off"
              :maxlength="16"
              class="inputWidth180"
              placeholder="真实姓名"
            />
          </FormItem>
          <FormItem label="手机号" prop="phone" class="form-item-box">
            <InputNumber
              :min="0"
              :max="999999999999999"
              v-model="searchForm.phone"
              class="inputWidth180"
              placeholder="请输入手机号"
            />
          </FormItem>
          <FormItem label="上级手机号" prop="pidPhone" class="form-item-box">
            <InputNumber
              :min="0"
              :max="999999999999999"
              v-model="searchForm.pidPhone"
              class="inputWidth180"
              placeholder="请输入上级手机号"
            />
          </FormItem>
          <FormItem label="顶级手机号" prop="firstPhone" class="form-item-box">
            <InputNumber
              :min="0"
              :max="999999999999999"
              v-model="searchForm.firstPhone"
              class="inputWidth180"
              placeholder="请输入顶级手机号"
            />
          </FormItem>

          <span v-if="drop">
            <FormItem
              label="身份证号"
              prop="credentialsCode"
              class="form-item-box"
            >
              <Input
                v-model="searchForm.credentialsCode"
                autocomplete="off"
                class="inputWidth180"
                :maxlength="30"
                placeholder="身份证"
              />
            </FormItem>
            <FormItem label="团队长" prop="teamLeader" class="form-item-box">
              <Input
                  v-model="searchForm.teamLeader"
                  autocomplete="off"
                  :maxlength="16"
                  class="inputWidth180"
                  placeholder="团队长"
              />
            </FormItem>
            <FormItem label="申请时间" class="form-item-box">
              <DatePicker
                :editable="false"
                v-model="selectDate"
                :options="{ shortcuts: shortcuts() }"
                class="inputWidth180"
                format="yyyy-MM-dd"
                placeholder="选择起-始时间"
                type="daterange"
                @on-change="selectDateRange"
              />
            </FormItem>
            <FormItem label="审核时间" class="form-item-box">
              <DatePicker
                :editable="false"
                v-model="selectDate2"
                :options="{ shortcuts: shortcuts() }"
                class="inputWidth180"
                format="yyyy-MM-dd"
                placeholder="选择起-始时间"
                type="daterange"
                @on-change="selectDateRange2"
              />
            </FormItem>
          </span>
          <FormItem class="br" style="margin-left: -35px">
            <Button icon="ios-search" type="primary" @click="handleSearch"
              >搜索</Button
            >
            <Button @click="handleReset">重置</Button>
            <Button icon="md-refresh" @click="handleReset">刷新</Button>
          </FormItem>
        </Form>
      </Row>
      <div class="operation" style="width: 100%; overflow: hidden">
        <div style="float: left">
          <Button
              icon="md-add"
              type="primary"
              @click="addVisible = true"
          >新增实名</Button
          >
        </div>
      </div>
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

    <Modal
      v-model="modalShow"
      :loading="modalLoading"
      title="审核提示"
      width="300"
      @on-ok="submit"
    >
      <Form ref="formSubmit" :model="formSubmit">
        <FormItem prop="id" class="form-item-box">
          <Input
            v-model="formSubmit.reviewRemark"
            placeholder="请输入审核原因"
            type="textarea"
            :maxlength="15"
            show-word-limit
          />
        </FormItem>
      </Form>
    </Modal>

    <!--新增用户信息-->
    <addRealModal v-model="addVisible" @on-submit="handleReset" />
  </div>
</template>

<script>
import {
  memberAuthenticationList,
  memberAuthenticationRemove,
  memberAuthenticationReview,
} from "@/api/member-api";
import mixins from "@views/mixins";
import {
  dictUserAuthentication,
  getLabel,
  getLabelColor,
  tableHeight,
} from "@/libs/dict";
import permissionsMins from "@views/permissionsMins";
import { convertEmptyStringsToNull, viewImage } from "@/libs/util";
import {Button} from "view-design";
import addRealModal from "./modal/addRealModal.vue";
import addModal from "@views/member-manage/user-list/modal/addModal.vue";
export default {
  name: "user-authentication-manage1",
  components: {addModal, Button,addRealModal},
  mixins: [mixins, permissionsMins],
  data() {
    return {
      drop: true,
      dropDownContent: "收起",
      dropDownIcon: "ios-arrow-up",
      visible: false,
      loading: true,
      openSearch: true,
      operationLoading: false,
      selectList: [],
      tabInitValue: 0,
      addVisible: false,
      searchForm: {
        uid: null,
        phone: null,
        pidPhone: null, // 上级手机号
        credentialsCode: null,
        realName: null,
        status: null,
        teamLeader: null, // 团队长
        startTime: null,
        endTime: null,
        firstPhone: null, // 顶级手机号
        reviewStartTime: null,
        reviewEndTime: null,
      },
      googleCode: null,
      selectDate: null,
      selectDate2: null,
      form: {},
      // 审核
      modalShow: false,
      modalLoading: true,
      formSubmit: {
        id: null,
        reviewRemark: null,
        status: null,
      },
      columns: [
        { type: "index", width: 60, align: "center", fixed: "left" },
        {
          title: "用户ID",
          key: "uid",
          align: "center",
          width: 120,
          render: (h, { row }) => {
            return h("div", row.uid || "--");
          },
        },
        {
          title: "手机号",
          key: "phone",
          align: "center",
          width: 135,
          render: (h, { row }) => {
            return h("div", row.phone || "--");
          },
        },
        {
          title: "上级手机号",
          key: "pidPhone",
          align: "center",
          width: 135,
          render: (h, { row }) => {
            return h("div", row.pidPhone || "--");
          },
        },
        {
          title: "团队长",
          key: "teamLeader",
          align: "center",
          width: 135,
          render: (h, { row }) => {
            return h("div", row.teamLeader || "--");
          },
        },
        {
          title: "顶级手机号",
          key: "firstPhone",
          align: "center",
          width: 135,
          render: (h, { row }) => {
            return h("div", row.firstPhone || "--");
          },
        },
        {
          title: "真实姓名",
          key: "realName",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            return h("div", row.realName || "--");
          },
        },
        {
          title: "身份证号",
          key: "credentialsCode",
          align: "center",
          width: 180,
          render: (h, { row }) => {
            return h("div", row.credentialsCode || "--");
          },
        },
        {
          title: "身份证正面",
          key: "credentialsFront",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            if (!row.credentialsFront) {
              return h("div", "--");
            }
            return h(
              "Button",
              {
                props: {
                  size: "small",
                  icon: "md-eye",
                },
                style: { marginRight: "5px", marginTop: "5px" },
                on: {
                  click: () => viewImage(row.credentialsFront),
                },
              },
              "查看"
            );
          },
        },
        {
          title: "身份证反面",
          key: "credentialsBack",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            if (!row.credentialsBack) {
              return h("div", "--");
            }
            return h(
              "Button",
              {
                props: {
                  size: "small",
                  icon: "md-eye",
                },
                style: { marginRight: "5px", marginTop: "5px" },
                on: {
                  click: () => viewImage(row.credentialsBack),
                },
              },
              "查看"
            );
          },
        },
        {
          title: "手持身份证正面",
          key: "handCredentialsFront",
          align: "center",
          width: 140,
          render: (h, { row }) => {
            if (!row.handCredentialsFront) {
              return h("div", "--");
            }
            return h(
              "Button",
              {
                props: {
                  size: "small",
                  icon: "md-eye",
                },
                style: { marginRight: "5px", marginTop: "5px" },
                on: {
                  click: () => viewImage(row.handCredentialsFront),
                },
              },
              "查看"
            );
          },
        },
        {
          title: "状态",
          key: "status",
          align: "center",
          width: 100,
          render: (h, { row }) => {
            // 状态 状态 1: 审核中 2: 审核通过 3: 审核拒绝'
            return h(
              "Tag",
              {
                props: {
                  color: getLabelColor(dictUserAuthentication, row.status),
                },
              },
              getLabel(dictUserAuthentication, row.status)
            );
          },
        },
        {
          title: "审核人",
          key: "reviewer",
          align: "center",
          width: 110,
          render: (h, { row }) => {
            return h("div", row.reviewer || "--");
          },
        },
        {
          title: "审核备注",
          key: "reviewRemark",
          align: "center",
          width: 150,
          render: (h, { row }) => {
            return h("div", row.reviewRemark || "--");
          },
        },
        {
          title: "申请时间",
          key: "createdTime",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", row.createdTime || "--");
          },
        },
        {
          title: "审核时间",
          key: "reviewTime",
          align: "center",
          width: 170,
          render: (h, { row }) => {
            return h("div", row.reviewTime || "--");
          },
        },
        {
          title: "操作",
          key: "action",
          width: 110,
          align: "center",
          fixed: "right",
          render: (h, { row }) => {
            // 审核通过的才有删除
            if (row.status === 2 && this.permissions.includes("delete")) {
              return h(
                "Button",
                {
                  props: {
                    type: "error",
                    size: "small",
                    icon: "ios-trash-outline",
                  },
                  on: {
                    click: () => {
                      this.deleteFn(row);
                    },
                  },
                },
                "删除"
              );
            }
            // 如果 待审核
            if (row.status === 1 && this.permissions.includes("edit")) {
              return h("div", { style: { margin: "5px" } }, [
                h(
                  "Button",
                  {
                    props: {
                      type: "primary",
                      size: "small",
                      icon: "md-checkbox-outline",
                    },
                    style: {
                      marginTop: "5px",
                    },
                    on: {
                      click: () => {
                        this.pass(row);
                      },
                    },
                  },
                  "通过"
                ),
                h(
                  "Button",
                  {
                    props: {
                      type: "warning",
                      size: "small",
                      icon: "md-close-circle",
                    },
                    style: { marginTop: "5px" },
                    on: {
                      click: () => {
                        this.reject(row);
                      },
                    },
                  },
                  "拒绝"
                ),
              ]);
            }
            return h(
              "div",
              {
                style: {
                  color: getLabelColor(dictUserAuthentication, row.status),
                },
              },
              `已${getLabel(dictUserAuthentication, row.status)}`
            );
          },
        },
      ],
      dataList: [],
      total: 0,
    };
  },
  methods: {
    dictUserAuthentication() {
      return dictUserAuthentication;
    },
    tableHeight() {
      return tableHeight;
    },
    changePage(v) {
      this.searchForm.page = v;
      this.getDataList();
      this.clearSelectAll();
    },
    changePageSize(v) {
      this.searchForm.pageSize = v;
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
        this.searchForm.reviewStartTime = v[0] ? v[0] + " 00:00:00" : null;
        this.searchForm.reviewEndTime = v[1] ? v[1] + " 23:59:59" : null;
      }
    },
    tabChange(value) {
      // 根据选择的需要切换状态
      // 状态 状态 1: 审核中 2: 审核通过 3: 审核拒绝'
      this.searchForm.status = value;
      if (!value) {
        this.searchForm.status = null;
      }
      this.getDataList();
    },
    getDataList() {
      // 多条件搜索用户列表
      this.loading = true;
      const params = convertEmptyStringsToNull(this.searchForm);
      memberAuthenticationList(params).then((res) => {
        this.loading = false;
        if (res.success) {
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
      this.selectDate = null;
      this.selectDate2 = null;
      this.searchForm.startTime = null;
      this.searchForm.endTime = null;
      this.searchForm.reviewStartTime = null;
      this.searchForm.reviewEndTime = null;
      // 重新加载数据
      this.getDataList();
    },
    // 拒绝
    reject(row) {
      this.modalShow = true;
      this.formSubmit.id = row.id;
      // 状态 状态 1: 审核中 2: 审核通过 3: 审核拒绝'
      this.formSubmit.status = 3; // 审核拒绝
    },
    // 审核拒绝弹窗
    submit() {
      if (!this.formSubmit.reviewRemark) {
        this.$Message.error("拒绝原因不能为空");
        this.modalLoading = false;
        return;
      }
      memberAuthenticationReview(this.formSubmit)
        .then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.modalShow = false;
            this.formSubmit.reviewRemark = null;
            this.getDataList();
          }
        })
        .catch((error) => {
          console.log(error);
          this.formSubmit.reviewRemark = null;
        });
    },
    pass(row) {
      // 状态 状态 1: 审核中 2: 审核通过 3: 审核拒绝'
      this.$Modal.confirm({
        title: "温馨提示",
        content: "确认审核通过吗？",
        loading: true,
        onOk: () => {
          memberAuthenticationReview({
            id: row.id,
            status: 2,
          })
            .then((res) => {
              if (res.success) {
                this.$Message.success("操作成功");
                this.$Modal.remove();
                this.getDataList();
              }
            })
            .catch(() => {
              this.$Modal.remove();
            })
            .finally(() => {
              this.$Modal.remove();
            });
        },
      });
    },
    deleteFn(row) {
      // 状态 状态 1: 审核中 2: 审核通过 3: 审核拒绝'
      this.$Modal.confirm({
        title: `温馨提示`,
        render: (h) => {
          return h('div', [
            h('p', '确认删除吗，请谨慎操作! '),
            h('Input', {
              props: {
                value: this.googleCode,
                placeholder: '请输入6位Google验证码',
                maxlength: 6
              },
              on: {
                input: (val) => { this.googleCode = val; }
              },
              style: { marginTop: '10px' }
            })
          ]);
        },
        onOk: () => {
          // 验证输入
          if (!this.googleCode) {
            this.$Message.error('请输入Google验证码');
            return false;
          }
          if (!/^\d{6}$/.test(this.googleCode)) {
            this.$Message.error('验证码必须是6位数字');
            return false;
          }
          // 调用接口
          return memberAuthenticationRemove({
            id: row.id,
            uid: row.uid,
            phone: row.phone,
            googleCode: this.googleCode
          }).then(res => {
            if (res.success) {
              this.$Message.success("清除成功");
              this.getDataList();
              return true;
            }
          }).catch(err => {
            this.googleCode = '';
            return false;
          }).finally(() => {
            this.googleCode = '';
          });
        },
        onCancel: () => {
          this.googleCode = '';
        }
      });
    },
  },
  mounted() {
    this.getDataList();
  },
};
</script>
