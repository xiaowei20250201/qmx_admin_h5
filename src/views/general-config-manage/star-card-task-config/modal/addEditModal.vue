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
          :rules="formValidate"
          label-colon
          label-position="right"
          :label-width="120"
        >
          <FormItem
            label="卡名称"
            prop="cardId"
            required
            :show-message="false"
          >
            <Select
              filterable
              v-model="form.cardId"
              clearable
              placeholder="请选择卡名称"
              class="custom-select"
            >
              <Option
                :key="item.id"
                :value="Number(item.id)"
                v-for="item in starCardList"
              >
                {{ item.name }}
              </Option>
            </Select>
          </FormItem>

          <FormItem
            label="任务类型"
            prop="taskType"
            required
            :show-message="false"
          >
            <Select
              v-model="form.taskType"
              clearable
              placeholder="请选择任务类型"
            >
              <Option
                :value="Number(item.code)"
                v-for="item in dictStarCardType"
                :key="item.code"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>

          <FormItem
            label="子任务类型"
            prop="typeChild"
            required
            :show-message="false"
          >
            <Select
              v-model="form.typeChild"
              :disabled="!form.taskType"
              clearable
              placeholder="请选择子任务类型"
            >
              <Option
                :value="Number(item.code)"
                v-for="item in dictTypeChildType"
                :key="item.code"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>

          <FormItem label="随机率" prop="weight" required :show-message="false">
            <InputNumber
              :max="999999999999999"
              :min="0"
              v-model="form.weight"
              style="width: 100%"
              placeholder="请输入随机率"
            />
          </FormItem>

          <!--<FormItem label="排序" prop="sort">
            <InputNumber
              :max="999999999999999"
              :min="0"
              v-model="form.sort"
              style="width: 100%"
              placeholder="请输入排序值"
            />
          </FormItem>-->
          <FormItem label="状态" prop="status">
            <i-switch
              size="large"
              v-model="form.status"
              :true-value="1"
              :false-value="0"
            >
              <span slot="open">启用</span>
              <span slot="close">禁用</span>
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
import { addStarCardTask, editStarCardTask} from "@/api/general-config-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import {
  dictStarCardType,
  signInTypeChild,
  dailyTaskTypeChild,
  getLabel,
  starPlanTypeChild,
  starGroupBuyingTypeChild,
  exclusiveDictType
} from "@/libs/dict";

export default {
  name: "star-card-config-modal",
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
    starCardList: {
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
        cardId: null,
        cardName: null,
        taskType: null,
        typeChild: null,
        weight: null,
        status: 1,
      },
      formValidate: {},
      dictStarCardType
    };
  },
  computed: {
    dictTypeChildType() {
      let list = []
      switch (this.form.taskType) {
        case 1:
          list = signInTypeChild;
          break;
        case 2:
          list = dailyTaskTypeChild;
          break;
        case 3:
          list = starPlanTypeChild;
          break;
        case 4:
          list = starGroupBuyingTypeChild;
          break;
        case 5:
          list = exclusiveDictType;
          break;
      }
      return list;
    }
  },
  methods: {
    getLabel,
    submit() {
      // this.$refs.form.validate((valid) => {
      //   if (valid) {
      //
      //   }
      // });
      const errors = [];
      const fields = [
        { name: "cardId", label: "卡名称" },
        { name: "taskType", label: "任务类型" },
        { name: "typeChild", label: "子任务类型" },
        { name: "weight", label: "随机率" },
      ];
      // 检查每个字段
      for (const field of fields) {
        const value = this.form[field.name];
        if (field.type === "number" && (value === null || isNaN(value))) {
          errors.push(`${field.label}不能为空或格式不正确`);
        } else if (value === "" || value === undefined || value == null) {
          errors.push(`${field.label}不能为空`);
        }
      }
      if (errors.length > 0) {
        this.$Notice.error({
          title: "温馨提示",
          desc: errors.join("<br>"),
        });
        return;
      }

      this.submitLoading = true;

      this.form.cardName = this.starCardList.find(item => item.id === this.form.cardId).name;

      if (this.type === "1") {
        // 编辑
        editStarCardTask(this.form).then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.visible = false;
          }
        });
      } else if (this.type === "0") {
        // 新增
        addStarCardTask(this.form).then((res) => {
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
      } else {
        this.form = {
          cardId: null,
          cardName: null,
          taskType: null,
          typeChild: null,
          weight: null,
          status: 1,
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
