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
        :style="{ maxHeight: maxHeight, marginRight: '10px' }"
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
            label="用户等级"
            prop="level"
            required
            :show-message="false"
          >
            <Input
              type="number"
              v-model="form.level"
              style="width: 100%"
              placeholder="请输入用户等级"
            />
          </FormItem>
          <FormItem label="等级奖励" prop="award" required :show-message="false">
            <Input
              type="number"
              v-model="form.award"
              style="width: 100%"
              placeholder="请输入等级奖励"
            />
          </FormItem>
          <FormItem label="奖励卡片数量" prop="cardCount" required :show-message="false">
            <Input
              type="number"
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
          <FormItem label="10天奖励金额" prop="awardDays10" required :show-message="false">
            <Input
                type="number"
                v-model="form.awardDays10"
                style="width: 100%"
                placeholder="请输入10天奖励金额"
            />
          </FormItem>
          <FormItem label="20天奖励金额" prop="awardDays20" required :show-message="false">
            <Input
                type="number"
                v-model="form.awardDays20"
                style="width: 100%"
                placeholder="请输入20天奖励金额"
            />
          </FormItem>
          <FormItem label="30天奖励金额" prop="awardDays30" required :show-message="false">
            <Input
                type="number"
                v-model="form.awardDays30"
                style="width: 100%"
                placeholder="请输入30天奖励金额"
            />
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
import { saveSignAwardConfigAdd, saveSignAwardConfigEdit } from "@/api/app-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import {dictIsTrueStatus} from "@/libs/dict";

export default {
  name: "sign-in-rewards-config-modal",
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
  data() {
    return {
      title: "",
      visible: this.value,
      submitLoading: false,
      maxHeight: 510,
      form: {
        award: null,
        id: null,
        level: null,
        isCard: 1,
        cardCount: null,
        awardDays10: null,
        awardDays20: null,
        awardDays30: null,
      },
      formValidate: {},
      dictIsTrueStatus
    };
  },
  methods: {
    submit() {
      if (!this.form.level) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "用户等级不能为空",
        });
        return;
      }
      if (!this.form.award) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "等级奖励不能为空",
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
      this.submitLoading = true;
      const params = {
        ...this.form,
      };
      if (this.type === "1") {
        // 编辑
        saveSignAwardConfigEdit(params).then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.visible = false;
          }
        });
      } else if (this.type === "0") {
        // 新增
        saveSignAwardConfigAdd(params).then((res) => {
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
          award: null,
          id: null,
          level: null,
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
