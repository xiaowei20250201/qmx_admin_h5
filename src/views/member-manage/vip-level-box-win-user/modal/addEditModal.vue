<template>
  <div class="user-edit">
    <Drawer
      :title="title"
      v-model="visible"
      width="600"
      draggable
      :mask-closable="false"
    >
      <div
        :style="{
          maxHeight: maxHeight,
          minHeight: '700px',
          marginRight: '30px',
        }"
        class="drawer-content"
      >
        <Form
          ref="form"
          :model="form"
          :rules="formValidate"
          label-colon
          label-position="right"
          :label-width="100"
        >
          <FormItem
            label="发放手机号"
            prop="phone"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999999999"
              :min="0"
              v-model="form.phone"
              style="width: 100%"
              placeholder="请输入发放手机号"
              :disabled="type == '1'"
            />
          </FormItem>
          <FormItem
            label="宝箱类型"
            prop="boxType"
            required
            :show-message="false"
          >
            <Select
              v-model="form.boxType"
              clearable
              placeholder="请选择"
              @on-change="handleTypeChange"
            >
              <Option
                :value="Number(item.code)"
                v-for="item in dictBoxStatus"
                :key="item.code"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <FormItem
            label="奖品"
            prop="awardId"
            required
            :show-message="false"
            :key="form.boxType"
          >
            <Select
              v-model="form.awardId"
              clearable
              placeholder="请选择"
              :disabled="!lotteryList.length"
            >
              <Option
                :value="Number(item.id)"
                v-for="item in lotteryList"
                :key="item.id"
              >
                {{ item.title }}
              </Option>
            </Select>
          </FormItem>
        </Form>
      </div>
      <div class="drawer-footer br">
        <Button type="primary" :loading="submitLoading" @click="submit"
          >提交
        </Button>
        <Button @click="visible = false">取消</Button>
      </div>
    </Drawer>
  </div>
</template>

<script>
import WangEditor from "@views/my-components/xboot/wang-editor.vue";
import dict from "@views/my-components/xboot/dict.vue";
import {
  getLotteryListConfig,
  specifyAwardAdd,
  specifyAwardEdit,
} from "@/api/app-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import { dictBoxStatus } from "@/libs/dict";

export default {
  name: "designatedSerWinsPrize-modal",
  components: { uploadPicThumb, dict, WangEditor },
  props: {
    value: {
      type: Boolean,
      default: false,
    },
    data: {
      type: Object,
    },
    type: {
      type: String,
      default: "1",
    },
  },
  computed: {
    dictBoxStatus() {
      return dictBoxStatus;
    },
  },
  data() {
    return {
      title: "",
      visible: this.value,
      submitLoading: false,
      maxHeight: 510,
      lotteryList: [], // 奖品列表
      form: {
        id: null,
        phone: null,
        boxType: null,
        awardId: null,
      },
      formValidate: {},
    };
  },
  methods: {
    submit() {
      if (!this.form.phone) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "会员手机号不能为空",
        });
        return;
      }
      if (!this.form.boxType) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "请选择宝箱类型",
        });
        return;
      }
      if (!this.form.awardId) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "请选择奖品",
        });
        return;
      }
      console.log("activityAwardConfig", this.lotteryList);
      const awardText = this.lotteryList.find(
        (item) => item.id === this.form.awardId
      );
      const params = {
        ...this.form,
      };
      const _this = this;
      // 编辑
      _this.$Modal.confirm({
        title: `温馨提示`,
        content: `确认给手机号${_this.form.phone}，发放${
          awardText ? awardText.title : "--"
        }奖品吗? 一经发放不可撤回，请谨慎操作！`,
        loading: true,
        onOk: () => {
          _this.submitLoading = false;
          if (_this.type === "1") {
            specifyAwardEdit(params)
              .then((res) => {
                _this.submitLoading = false;
                if (res.success) {
                  _this.$Message.success("操作成功");
                  _this.$emit("on-submit", true);
                  _this.visible = false;
                }
              })
              .finally(() => {
                _this.$Modal.remove();
              });
          } else {
            specifyAwardAdd(params)
              .then((res) => {
                _this.submitLoading = false;
                if (res.success) {
                  _this.$Message.success("操作成功");
                  _this.$emit("on-submit", true);
                  _this.visible = false;
                }
              })
              .finally(() => {
                _this.$Modal.remove();
              });
          }
        },
      });
    },
    async getLotteryList(type) {
      const res = await getLotteryListConfig({ boxType: type });
      if (res.code === 200 && res.result && res.result.length) {
        this.lotteryList = res.result;
      } else {
        this.lotteryList = [];
      }
    },
    handleTypeChange(type) {
      console.log(1111);
      if (!type) {
        return;
      }
      this.getLotteryList(type);
    },
    async setCurrentValue(value) {
      if (value === this.visible) {
        return;
      }
      this.maxHeight =
        Number(document.documentElement.clientHeight - 121) + "px";
      this.title = this.type === "1" ? "编辑" : "新增";
      // 清空数据
      this.$refs.form.resetFields();
      this.visible = value;
      if (this.type === "1") {
        // 获取宝箱数据
        this.lotteryList = [];
        await this.getLotteryList(this.data.boxType);
        this.form = this.data;
        this.form.boxType = this.data.boxType ? this.data.boxType : null;
      } else {
        this.lotteryList = [];
        this.form = {
          id: null,
          phone: null,
          boxType: null,
          awardId: null,
        };
      }
      this.visible = value;
    },
  },
  watch: {
    value(val) {
      this.setCurrentValue(val);
    },
    visible(value) {
      this.$emit("input", value);
    },
  },
};
</script>

<style lang="less">
@import "@/styles/drawer-common.less";
</style>
