<template>
  <div class="user-edit">
    <Drawer
      :title="title"
      v-model="visible"
      width="700"
      draggable
      :mask-closable="false"
    >
      <div
        :style="{ maxHeight: maxHeight, minHeight: '700px' }"
        class="drawer-content"
      >
        <Form
          ref="form"
          :model="form"
          label-colon
          label-position="right"
          :label-width="120"
        >
          <FormItem label="产品名称" prop="title">
            <Input
              v-model="form.name"
              autocomplete="off"
              :maxlength="15"
              placeholder="请输入产品名称"
            />
          </FormItem>
          <FormItem label="排序" prop="sort">
            <InputNumber
              :max="999999999999999"
              :min="0"
              v-model="form.sort"
              style="width: 100%"
              placeholder="请输入排序值"
            />
          </FormItem>
          <FormItem label="状态" prop="isDel">
            <i-switch
              size="large"
              v-model="form.isDel"
              :true-value="0"
              :false-value="1"
            >
              <span slot="open">开启</span>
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
import { getLabel } from "@/libs/dict";
import {scaleEcologySave, scaleEcologyUpdate} from "@/api/products-api";

export default {
  name: "productType-manage-modal",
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
    noticeAllList: {
      type: Array,
      default: [],
    },
  },
  data() {
    return {
      title: "",
      visible: this.value,
      submitLoading: false,
      maxHeight: 310,
      form: {
        name: null,
        status: null,
      },
    };
  },
  methods: {
    getLabel,
    submit() {
      if(!this.form.name) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "产品名称不能为空",
        });
        return;
      }
      this.submitLoading = true;
      const params = {...this.form};
      if (this.type === "1") {
        // 编辑
        scaleEcologyUpdate(params).then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.visible = false;
          }
        });
      } else if (this.type === "0") {
        // 新增
        delete params.id;
        scaleEcologySave(params).then((res) => {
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
        this.form.amount = this.data.amount ? this.data.amount : null;
        this.form = this.data;
        if (this.data.skipParam) {
          let v = null;
          try {
            v = JSON.parse(this.data.skipParam);
          } catch (e) {
            v = this.data.skipParam;
          }
          this.form.skipParam = v.id || null;
        }
      } else {
        this.form = {
          id: null,
          imgUrl: "",
          skipType: null,
          isCompleteUrl: null,
          baseUrl: null,
          skipParam: null,
          sort: null,
          status: null,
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
