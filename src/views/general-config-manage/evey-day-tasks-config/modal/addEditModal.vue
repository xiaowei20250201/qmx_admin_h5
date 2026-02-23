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
        :style="{
          maxHeight: maxHeight,
          minHeight: '600px',
          marginRight: '10px',
        }"
        class="drawer-content"
      >
        <Form
          ref="form"
          :model="form"
          :rules="formValidate"
          label-colon
          label-position="right"
          :label-width="120"
        >
          <FormItem
            label="任务名称"
            prop="taskName"
            required
            :show-message="false"
          >
            <Input
              v-model="form.taskName"
              autocomplete="off"
              :maxlength="200"
              placeholder="请输入任务名称"
            />
          </FormItem>
          <FormItem
            label="任务类型"
            prop="taskType"
            required
            :show-message="false"
          >
            <Select
              :disabled="type === '1'"
              v-model="form.taskType"
              clearable
              placeholder="请选择"
            >
              <Option
                :value="Number(item.code)"
                v-for="item in dictEveyDayTasksBigStatus"
                :key="item.code"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <FormItem
            label="子任务类型"
            prop="businessType"
            required
            :show-message="false"
          >
            <Select
              :disabled="type === '1'"
              v-model="form.businessType"
              clearable
              placeholder="请选择"
              @on-change="handleRewardTypeChange"
            >
              <Option
                :value="Number(item.code)"
                v-for="item in dictEveyDayTasksStatus"
                :key="item.code"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <FormItem
            v-if="moneyShow"
            label="任务金额限制"
            prop="amountLimit"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999999999"
              :min="0"
              v-model="form.amountLimit"
              style="width: 100%"
              placeholder="请输入任务金额限制"
            />
          </FormItem>
          <FormItem
            label="奖励类型"
            prop="taskRewardType"
            required
            :show-message="false"
          >
            <Select
              :disabled="type === '1'"
              v-model="form.taskRewardType"
              clearable
              placeholder="请选择"
            >
              <Option
                :value="Number(item.code)"
                v-for="item in dictRewardType"
                :key="item.code"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <FormItem
            label="任务奖励数量"
            prop="taskRewardNum"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999"
              :min="0"
              v-model="form.taskRewardNum"
              style="width: 100%"
              placeholder="请输入任务奖励数量"
            />
          </FormItem>
          <FormItem label="排序" prop="sort" required :show-message="false">
            <InputNumber
              :max="999999999"
              :min="0"
              v-model="form.sort"
              style="width: 100%"
              placeholder="请输入排序值"
            />
          </FormItem>
          <FormItem label="奖励卡片数量" prop="cardCount" required>
            <InputNumber
              :max="999999999"
              :min="0"
              v-model="form.cardCount"
              style="width: 100%"
              placeholder="请输入奖励卡片数量"
            />
          </FormItem>
          <FormItem
            label="是否奖励卡片"
            prop="isCard"
            required
            :show-message="false"
          >
            <RadioGroup v-model="form.isCard">
              <Radio
                :label="Number(item.code)"
                v-for="item in dictIsTrueStatus"
                :key="item.code"
              >
                {{ item.label }}</Radio
              >
            </RadioGroup>
          </FormItem>
          <FormItem
            label="是否开启"
            prop="isEnabled"
            required
            :show-message="false"
          >
            <i-switch
              size="large"
              v-model="form.isEnabled"
              :true-value="true"
              :false-value="false"
            >
              <span slot="open">是</span>
              <span slot="close">否</span>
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
import WangEditor from "@views/my-components/xboot/wang-editor.vue";
import dict from "@views/my-components/xboot/dict.vue";
import { saveTaskConfig, updateBoxConfig } from "@/api/app-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import {
  dictIsTrueStatus,
  dictEveyDayTasksBigStatus,
  dictEveyDayTasksStatus,
  dictRewardType,
  getLabelObj,
} from "@/libs/dict";

export default {
  name: "evey-day-tasks-config-modal",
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
    dictEveyDayTasksStatus() {
      return dictEveyDayTasksStatus;
    },
    dictEveyDayTasksBigStatus() {
      return dictEveyDayTasksBigStatus;
    },
    dictRewardType() {
      return dictRewardType;
    },
  },
  data() {
    return {
      moneyShow: false,
      title: "",
      visible: this.value,
      submitLoading: false,
      maxHeight: 510,
      form: {
        taskName: null,
        taskType: null,
        businessType: null,
        taskRewardType: null,
        taskRewardNum: null,
        status: null,
        reviewType: null,
        jumpType: null,
        url: null,
        taskDetails: null,
        isEnabled: true,
        sort: null,
        amountLimit: null,
        isCard: 1,
        cardCount: null,
      },
      formValidate: {},
      dictIsTrueStatus
    };
  },
  methods: {
    getLabelObj,
    handleRewardTypeChange(value) {
      this.form.businessType = value;
      this.moneyShow = getLabelObj(dictEveyDayTasksStatus, value).money;
    },
    submit() {
      if (!this.form.taskName) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "任务名称不能为空",
        });
        return;
      }
      if (!this.form.taskType) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "请选择任务类型",
        });
        return;
      }
      if (!this.form.businessType) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "请选择子任务类型",
        });
        return;
      }
      if (getLabelObj(dictEveyDayTasksStatus, this.form.businessType).money) {
        if (!this.form.amountLimit) {
          this.$Notice.error({
            title: "温馨提示",
            desc: "请输入任务金额限制",
          });
          return;
        }
      }
      if (!this.form.taskRewardType) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "请选择奖励类型",
        });
        return;
      }
      if (!this.form.taskRewardNum) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "任务奖励数量不能为空",
        });
        return;
      }
      if (!this.form.cardCount) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "奖励卡片数量不能为空",
        });
        return;
      }
      // if (!this.form.status) {
      //   this.$Notice.error({
      //     title: "温馨提示",
      //     desc: "请选择任务状态",
      //   });
      //   return;
      // }
      // if (!this.form.reviewType) {
      //   this.$Notice.error({
      //     title: "温馨提示",
      //     desc: "请选择审核状态",
      //   });
      //   return;
      // }
      // if (!this.form.jumpType) {
      //   this.$Notice.error({
      //     title: "温馨提示",
      //     desc: "请选择跳转类型",
      //   });
      //   return;
      // }
      this.submitLoading = true;
      const params = {
        ...this.form,
      };
      if (this.type === "1") {
        // 编辑
        updateBoxConfig(params).then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.visible = false;
          }
        });
      } else if (this.type === "0") {
        // 新增
        saveTaskConfig(params).then((res) => {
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
        this.form.amountLimit = this.data.amountLimit
          ? this.data.amountLimit
          : null;
        this.moneyShow = getLabelObj(
          dictEveyDayTasksStatus,
          this.data.businessType
        ).money;
      } else {
        this.form = {
          id: null,
          taskName: null,
          taskType: null,
          businessType: null,
          taskRewardType: null,
          taskRewardNum: null,
          status: null,
          reviewType: null,
          jumpType: null,
          url: null,
          taskDetails: null,
          isEnabled: true,
          sort: null,
          amountLimit: null,
          isCard: 1,
          cardCount: null,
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
