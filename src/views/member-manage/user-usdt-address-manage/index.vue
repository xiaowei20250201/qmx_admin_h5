<template>
  <div class="search">
    <Card>
      <Row @keydown.enter.native="handleSearch">
        <Form ref="searchForm" :label-width="85" :model="searchForm" inline>
          <FormItem label="会员ID" prop="id" class="form-item-box">
            <InputNumber
              :min="0"
              :max="999999999999999"
              v-model="searchForm.id"
              class="inputWidth180"
              placeholder="请输入会员ID"
            />
          </FormItem>
          <FormItem label="真实姓名" prop="realName" class="form-item-box">
            <Input
              v-model="searchForm.realName"
              class="inputWidth180"
              placeholder="请输入真实姓名"
              type="text"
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
<!--          <FormItem label="网络协议" prop="walletType" class="form-item-box">-->
<!--            &lt;!&ndash;钱包类型 1: trc20 2: erc20&ndash;&gt;-->
<!--            <Select-->
<!--              v-model="searchForm.walletType"-->
<!--              class="inputWidth180"-->
<!--              placeholder="请选择"-->
<!--            >-->
<!--              <Option-->
<!--                v-for="item in dictWalletType"-->
<!--                :key="item.code"-->
<!--                :value="Number(item.code)"-->
<!--              >-->
<!--                {{ item.label }}-->
<!--              </Option>-->
<!--            </Select>-->
<!--          </FormItem>-->
          <FormItem label="钱包地址" prop="walletAddress" class="form-item-box">
            <Input
              v-model="searchForm.walletAddress"
              class="inputWidth180"
              placeholder="请输入钱包地址"
              type="text"
            />
          </FormItem>
          <FormItem label="添加时间" class="form-item-box">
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

    <!--新增，编辑-->
    <addEditModal
      v-model="visible"
      :data="form"
      :type="showType"
      @on-submit="getDataList"
    />

    <Modal v-model="qrcodeModal" title="用户提现信息" width="450">
      <div
          v-if="qrCodeObj"
          style="
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        "
      >
        <div v-if="qrCodeObj?.type === 0" style="
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        ">
          <p style="line-height: 30px; font-weight: bold; word-break: break-all">
            钱包地址：{{ qrCodeObj?.account || "--" }}
          </p>
          <Divider />
          <qr-code
              :text="qrCodeObj?.account"
              :key="qrCodeObj?.account"
              :size="300"
          />
        </div>
        <div v-if="qrCodeObj?.type === 1" style="
          display: flex;
          flex-direction: column;
        ">
          <p style="line-height: 30px; font-weight: bold; word-break: break-all">
            银行名称：{{ qrCodeObj?.bankName || "--" }}
          </p>
<!--          <p style="line-height: 30px; font-weight: bold; word-break: break-all">-->
<!--            开户行：{{ qrCodeObj?.openBank || "&#45;&#45;" }}-->
<!--          </p>-->
          <p style="line-height: 30px; font-weight: bold; word-break: break-all">
            银行卡号：{{ qrCodeObj?.account || "--" }}
          </p>
        </div>
        <div v-if="qrCodeObj?.type === 2" style="
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        ">
          <p style="line-height: 30px; font-weight: bold; word-break: break-all" v-if="qrCodeObj?.account">
            支付宝账号：{{ qrCodeObj?.account || "--" }}
          </p>
          <Divider v-if="qrCodeObj?.paymentCode"/>
          <img :src="qrCodeObj?.paymentCode" style="width: 300px; height: 300px;" v-if="qrCodeObj?.paymentCode"/>
        </div>
        <div v-if="qrCodeObj?.type === 3" style="
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        ">
          <p style="line-height: 30px; font-weight: bold; word-break: break-all" v-if="qrCodeObj?.account">
            微信账号：{{ qrCodeObj?.account || "--" }}
          </p>
          <Divider v-if="qrCodeObj?.paymentCode"/>
          <img :src="qrCodeObj?.paymentCode" style="width: 300px; height: 300px;" v-if="qrCodeObj?.paymentCode"/>
        </div>
      </div>
      <div slot="footer">
        <Button @click="qrcodeModal = false">关闭</Button>
      </div>
    </Modal>

  </div>
</template>

<script>
import addEditModal from "./modal/addEditModal.vue";
import mixins from "@views/mixins";
import permissionsMins from "@views/permissionsMins";
import {
  dictIsTrueStatus,
  dictWalletType,
  getLabel,
  getLabelColor, hyWalletType,
  tableHeight,
} from "@/libs/dict";
import { walletAddressDel, walletAddressList } from "@/api/member-api";
import { convertEmptyStringsToNull } from "@/libs/util";
import {Button} from "view-design";
export default {
  name: "user-usdt-address-manage1",
  computed: {
    dictWalletType() {
      return dictWalletType;
    },
  },
  mixins: [mixins, permissionsMins],
  components: {
    Button,
    addEditModal,
  },
  data() {
    return {
      drop: true,
      showType: "1",
      visible: false,
      loading: true,
      selectDate: null,
      searchForm: {
        id: null,
        phone: null,
        realName: null,
        walletType: null,
        isTest: null,
        walletAddress: null,
        startTime: null,
        endTime: null,
        pidPhone: null, // 上级手机号
        firstPhone: null, // 顶级手机号
      },
      qrcodeModal: false,
      qrCodeObj: null,
      form: {},
      columns: [
        {
          type: "index",
          width: 60,
          align: "center",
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
          title: "手机号",
          key: "phone",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            return h("div", row.phone || "--");
          },
        },
        {
          title: "上级手机号",
          key: "pidPhone",
          width: 130,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.pidPhone || "--");
          },
        },
        {
          title: "顶级手机号",
          key: "firstPhone",
          width: 130,
          align: "center",
          render: (h, { row }) => {
            return h("div", row.firstPhone || "--");
          },
        },
        // {
        //   title: "网络协议",
        //   key: "walletType",
        //   align: "center",
        //   render: (h, { row }) => {
        //     if (!row.walletType) {
        //       return h("div", "--");
        //     }
        //     return h(
        //       "Tag",
        //       {
        //         props: { color: getLabelColor(dictWalletType, row.walletType) },
        //       },
        //       getLabel(dictWalletType, row.walletType)
        //     );
        //   },
        // },
        {
          title: "账号类型",
          key: "type",
          align: "center",
          width: 130,
          render: (h, { row }) => {
            return h(
                "Tag",
                {
                  props: { color: getLabelColor(hyWalletType, row.type) },
                },
                getLabel(hyWalletType, row.type)
            );
          },
        },
        {
          title: "提款账号信息",
          key: "walletAddress",
          align: "center",
          width: 125,
          render: (h, { row }) => {
            return h(
                "Button",
                {
                  props: {
                    size: "small",
                    icon: "md-eye",
                  },
                  style: {
                    marginRight: "5px",
                  },
                  on: {
                    click: () => {
                      this.showQrcode(row);
                    },
                  },
                },
                "查看"
            );
          },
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
          title: "操作",
          key: "action",
          width: 70,
          align: "center",
          fixed: "right",
          render: (h, { row }) => {
            return h("div", { style: { margin: "5px" } }, [
              // this.permissions.includes("edit") &&
              //   h("Button", {
              //     props: {
              //       type: "default",
              //       size: "small",
              //       icon: "ios-create-outline",
              //     },
              //     style: { marginRight: "5px", marginTop: "5px" },
              //     on: {
              //       click: () => {
              //         this.edit(row);
              //       },
              //     },
              //   }),
              this.permissions.includes("delete") &&
                h("Button", {
                  props: {
                    type: "error",
                    size: "small",
                    icon: "ios-trash-outline",
                  },
                  style: { marginRight: "5px", marginTop: "5px" },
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
    selectDateRange(v) {
      if (v) {
        this.searchForm.startTime = v[0] ? v[0] + " 00:00:00" : null;
        this.searchForm.endTime = v[1] ? v[1] + " 23:59:59" : null;
      }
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
      walletAddressList(params).then((res) => {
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
      this.selectDate = null;
      this.searchForm.startTime = null;
      this.searchForm.endTime = null;
      // 重新加载数据
      this.getDataList();
    },
    // 删除
    remove(row) {
      this.$Modal.confirm({
        title: `温馨提示`,
        render: (h) => {
          return h('div', [
            h('p', '删除后无法恢复，请谨慎操作!'),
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
          return walletAddressDel({
            id: row.id,
            googleCode: this.googleCode
          }).then(res => {
            if (res.success) {
              this.$Message.success("删除成功");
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
    showQrcode(row) {
      this.qrcodeModal = true;
      this.qrCodeObj = row;
    },
    add() {
      this.showType = "0";
      this.showUser = true;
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
