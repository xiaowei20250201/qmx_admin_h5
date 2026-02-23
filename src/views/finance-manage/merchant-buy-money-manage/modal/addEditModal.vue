<template>
  <div class="user-edit">
    <Drawer
      :title="title"
      v-model="visible"
      width="900"
      draggable
      :mask-closable="false"
    >
      <div
        :style="{ minHeight: maxHeight, marginRight: '20px' }"
        class="drawer-content"
      >
        <Form
          ref="form"
          :model="form"
          :rules="formValidate"
          label-colon
          label-position="right"
          :label-width="160"
        >
          <FormItem
            label="商家LOGO"
            prop="picture"
            required
            :show-message="false"
            :key="form.picture"
          >
            <upload-pic-thumb
              v-model="form.picture"
              :multiple="false"
              height="90px"
              width="90px"
              :limit="1"
            />
          </FormItem>
          <FormItem label="商家名称" prop="name" required :show-message="false">
            <Input
              v-model="form.name"
              autocomplete="off"
              :maxlength="20"
              placeholder="请输入商家名称"
            />
          </FormItem>
          <FormItem
            label="USDT汇率"
            prop="exchangeRate"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999"
              :min="0"
              v-model="form.exchangeRate"
              style="width: 100%"
              placeholder="请输入USDT汇率"
            />
          </FormItem>
          <FormItem label="类型" prop="type" required :show-message="false">
            <Select v-model="form.type" placeholder="请选择" clearable>
              <Option
                :value="Number(item.code)"
                v-for="item in dictMerchantType"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <FormItem
            label="限额最小值"
            prop="minRecharge"
            required
            :show-message="false"
            v-if="form.type == 1"
          >
            <InputNumber
              :max="999999999"
              :min="0"
              v-model="form.minRecharge"
              style="width: 100%"
              placeholder="请输入限额最小值"
            />
          </FormItem>
          <FormItem
            label="限额最大值"
            prop="maxRecharge"
            required
            :show-message="false"
            v-if="form.type == 1"
          >
            <InputNumber
              :max="999999999"
              :min="0"
              v-model="form.maxRecharge"
              style="width: 100%"
              placeholder="请输入限额最大值"
            />
          </FormItem>
          <FormItem label="快捷支付" prop="quickValue" v-if="form.type == 1">
            <Input
              v-model="form.quickValue"
              autocomplete="off"
              :maxlength="100"
              placeholder="请输入示例：20,50,100,500"
            />
          </FormItem>
          <FormItem
            label="在线支付通道"
            prop="channelId"
            v-if="form.type == 2"
            required
            :show-message="false"
          >
            <Select
              filterable
              v-model="form.channelId"
              placeholder="请选择"
              clearable
              class="custom-select"
            >
              <Option :value="Number(item.id)" v-for="item in onlineList">
                {{ item.description }}
              </Option>
            </Select>
          </FormItem>
          <FormItem label="排序" prop="sort">
            <InputNumber
              :max="999999999"
              :min="0"
              v-model="form.sort"
              style="width: 100%"
              placeholder="请输入排序值"
            />
          </FormItem>
          <FormItem label="状态" prop="isEnabled">
            <i-switch
              size="large"
              v-model="form.isEnabled"
              :true-value="true"
              :false-value="false"
            >
              <span slot="open">开启 </span>
              <span slot="close">关闭</span>
            </i-switch>
          </FormItem>
        </Form>
      </div>
      <div class="drawer-footer br">
        <Button type="primary" :loading="submitLoading" @click="submit"
          >提交</Button
        >
        <Button @click="visible = false">取消</Button>
      </div>
    </Drawer>
  </div>
</template>

<script>
import dict from "@views/my-components/xboot/dict.vue";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import { dictMerchantType, dictPayType } from "@/libs/dict";
import {
  merchantCoinsConfigAdd,
  merchantCoinsConfigEdit,
} from "@/api/fiance-api";

export default {
  name: "addEditModal-modal",
  components: { uploadPicThumb, dict },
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
    onlineList: {
      type: Array,
      default: [],
    },
  },
  computed: {
    dictMerchantType() {
      return dictMerchantType;
    },
  },
  data() {
    return {
      title: "",
      visible: this.value,
      submitLoading: false,
      maxHeight: 510,
      form: {
        id: null,
        exchangeRate: null,
        isEnabled: false,
        name: null,
        picture: "",
        type: null, // 之前是 null
        channelId: null,
        sort: null,
        maxRecharge: null,
        minRecharge: null,
        quickValue: null,
      },
      formValidate: {},
    };
  },
  methods: {
    submit() {
      const params = {
        ...this.form,
      };
      if (!params.picture) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "商家LOGO不能为空",
        });
        return;
      }
      if (!params.name) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "商家名称不能为空",
        });
        return;
      }
      if (params.exchangeRate === null) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "RMB兑换USDT汇率不能为空",
        });
        return;
      }
      if (!params.type) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "类型不能为空",
        });
        return;
      }
      if (params.type == 1) {
        if (this.form.minRecharge === null) {
          this.$Notice.error({
            title: "温馨提示",
            desc: "限额最小值不能为空",
          });
          return;
        }
        if (params.maxRecharge === null) {
          this.$Notice.error({
            title: "温馨提示",
            desc: "限额最大值不能为空",
          });
          return;
        }
        if (params.quickValue && !/^[0-9,]+$/.test(params.quickValue)) {
          this.$Notice.error({
            title: "温馨提示",
            desc: "快捷金额输入格式不正确，只能输入英文逗号和数字",
          });
          return;
        }
        params.channelId = 0;
      }

      if (params.type == 2 && params.channelId === null) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "通道id不能为空",
        });
        return;
      }
      this.submitLoading = true;
      if (this.type === "1") {
        // 编辑
        merchantCoinsConfigEdit(params).then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.visible = false;
          }
        });
      } else if (this.type === "0") {
        // 新增
        merchantCoinsConfigAdd(params).then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.visible = false;
          }
        });
      }
    },
    setCurrentValue(value) {
      if (value === this.visible) {
        return;
      }
      this.maxHeight =
        Number(document.documentElement.clientHeight - 121) + "px";
      this.title = this.type === "1" ? "编辑" : "新增";
      // 清空数据
      this.$refs.form.resetFields();
      if (this.type === "1") {
        this.form = this.data;
        this.form.sort = this.data.sort ? this.data.sort : null;
        this.form.maxRecharge = this.data.maxRecharge
          ? this.data.maxRecharge
          : null;
        this.form.minRecharge = this.data.minRecharge
          ? this.data.minRecharge
          : null;
      } else {
        this.form = {
          id: null,
          exchangeRate: null,
          isEnabled: false,
          name: null,
          picture: "",
          type: null, // 暂时设置为1
          url: null,
          sort: null,
          channelId: null,
          quickValue: null,
          maxRecharge: null,
          minRecharge: null,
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
.custom-select .ivu-select-dropdown {
  max-height: 200px !important; /* 设置最大高度 */
  overflow-y: auto; /* 允许垂直滚动 */
}
</style>
