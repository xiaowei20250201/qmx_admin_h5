<template>
  <div class="user-edit">
    <Drawer
      :title="title"
      v-model="visible"
      width="800"
      draggable
      :mask-closable="false"
    >
      <div :style="{ maxHeight: maxHeight }" class="drawer-content">
        <Form
          ref="form"
          :model="form"
          :rules="formValidate"
          label-colon
          label-position="right"
          :label-width="140"
        >
          <FormItem
            label="奖品名称"
            prop="title"
            required
            :show-message="false"
          >
            <Input
              v-model="form.title"
              autocomplete="off"
              :maxlength="15"
              placeholder="请输入奖品名称"
            />
          </FormItem>
          <FormItem label="类型" prop="type" required :show-message="false">
            <Select v-model="form.type" placeholder="请选择" clearable>
              <Option
                :value="Number(item.code)"
                v-for="item in dictVipAwardStatus"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <FormItem
            label="奖品图片"
            prop="imgUrl"
            :key="form.imgUrl"
            required
            :show-message="false"
          >
            <upload-pic-thumb
              v-model="form.imgUrl"
              :multiple="false"
              height="70px"
              width="140px"
              :limit="1"
            />
          </FormItem>
          <FormItem
            label="价值金额"
            prop="amount"
            :required="form.type == 1"
            :show-message="false"
          >
            <InputNumber
              :max="999999999999999"
              :min="0"
              v-model="form.amount"
              style="width: 100%"
              placeholder="请输入价值金额"
            />
          </FormItem>
          <FormItem
            v-if="this.type !== '1'"
            label="黄金宝箱奖励库存"
            prop="hjMaxCount"
            required
            :show-message="false"
          >
            <InputNumber
              :min="0"
              :max="999999999"
              v-model="form.hjMaxCount"
              style="width: 100%"
              placeholder="请输入黄金宝箱奖励库存"
            />
          </FormItem>
          <FormItem
            v-if="this.type !== '1'"
            label="紫晶宝箱奖励库存"
            prop="zjMaxCount"
            required
            :show-message="false"
          >
            <InputNumber
              :min="0"
              :max="999999999"
              v-model="form.zjMaxCount"
              style="width: 100%"
              placeholder="请输入紫晶宝箱奖励库存"
            />
          </FormItem>
          <FormItem
            v-if="this.type !== '1'"
            label="水晶宝箱奖励库存"
            prop="sjMaxCount"
            required
            :show-message="false"
          >
            <InputNumber
              :min="0"
              :max="999999999"
              v-model="form.sjMaxCount"
              style="width: 100%"
              placeholder="请输入水晶宝箱奖励库存"
            />
          </FormItem>
          <FormItem
            label="奖励描述"
            prop="content"
            required
            :show-message="false"
          >
            <Input
              v-model="form.content"
              autocomplete="off"
              :maxlength="100"
              placeholder="请输入奖励描述"
            />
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
          <FormItem> </FormItem>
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
import WangEditor from "@views/my-components/xboot/wang-editor.vue";
import dict from "@views/my-components/xboot/dict.vue";
import { lotteryConfigAdd, lotteryConfigEdit } from "@/api/app-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import { dictVipAwardStatus } from "@/libs/dict";

export default {
  name: "lottery-config-modal",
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
    dictVipAwardStatus() {
      return dictVipAwardStatus;
    },
  },
  data() {
    return {
      title: "",
      visible: this.value,
      submitLoading: false,
      maxHeight: 510,
      form: {
        title: null,
        type: null,
        imgUrl: "",
        content: null,
        hjMaxCount: null,
        zjMaxCount: null,
        sjMaxCount: null,
      },
      formValidate: {
        title: [
          { required: true, message: "奖品名称不能为空", trigger: "change" },
        ],
        content: [
          { required: true, message: "奖励描述不能为空", trigger: "change" },
        ],
      },
    };
  },
  methods: {
    submit() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          if (this.form.type === null) {
            this.$Notice.error({
              title: "温馨提示",
              desc: "请选择类型",
            });
            return;
          }
          if (this.form.type == 1 && !this.form.amount) {
            this.$Notice.error({
              title: "温馨提示",
              desc: "价值金额不能为空",
            });
            return;
          }
          if (this.form.hjMaxCount === null || this.form.hjMaxCount === "") {
            this.$Notice.error({
              title: "温馨提示",
              desc: "黄金宝箱奖励库存不能为空",
            });
            return;
          }
          if (this.form.zjMaxCount === null || this.form.zjMaxCount === "") {
            this.$Notice.error({
              title: "温馨提示",
              desc: "紫晶宝箱奖励库存不能为空",
            });
            return;
          }
          if (this.form.sjMaxCount === null || this.form.sjMaxCount === "") {
            this.$Notice.error({
              title: "温馨提示",
              desc: "水晶宝箱奖励库存不能为空",
            });
            return;
          }
          if (this.form.imgUrl === "") {
            this.$Notice.error({
              title: "温馨提示",
              desc: "奖品图片不能为空",
            });
            return;
          }
          this.submitLoading = true;
          if (this.type === "1") {
            this.$Modal.confirm({
              title: `温馨提示`,
              content: `您修改的奖品为${this.form.title},确认更新奖品信息吗？`,
              loading: true,
              onOk: () => {
                lotteryConfigEdit(this.form)
                  .then((res) => {
                    this.submitLoading = false;
                    this.$Modal.remove();
                    if (res.success) {
                      this.$Message.success("操作成功");
                      this.$emit("on-submit", true);
                      this.visible = false;
                    }
                  })
                  .finally(() => {
                    this.$Modal.remove();
                  });
              },
              onCancel: () => {
                this.submitLoading = false;
              },
            });
            // 编辑
          } else if (this.type === "0") {
            // 新增
            lotteryConfigAdd(this.form).then((res) => {
              this.submitLoading = false;
              if (res.success) {
                this.$Message.success("操作成功");
                this.$emit("on-submit", true);
                this.visible = false;
              }
            });
          }
        }
      });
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
        this.form.type = this.data.type;
        this.form.amount = this.data.amount ? this.data.amount : null;
        this.form.hjMaxCount = this.data.hjMaxCount
          ? this.data.hjMaxCount
          : null;
        this.form.zjMaxCount = this.data.zjMaxCount
          ? this.data.zjMaxCount
          : null;
        this.form.sjMaxCount = this.data.sjMaxCount
          ? this.data.sjMaxCount
          : null;
      } else {
        this.form = {
          id: null,
          title: null,
          amount: null,
          content: null,
          imgUrl: "",
          type: null,
          sort: null,
          hjMaxCount: null,
          zjMaxCount: null,
          sjMaxCount: null,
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
