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
          :label-width="120"
        >
          <FormItem label="VIP等级" prop="level" required :show-message="false">
            <InputNumber
              :max="999999999999999"
              :min="0"
              v-model="form.level"
              placeholder="请输入VIP等级"
              style="width: 100%"
              disabled
            />
          </FormItem>
          <FormItem label="名称" prop="name" required :show-message="false">
            <Input
              v-model="form.name"
              autocomplete="off"
              :maxlength="50"
              placeholder="请输入名称"
            />
          </FormItem>
          <FormItem
            label="图标"
            prop="icon"
            :key="form.icon"
            required
            :show-message="false"
          >
            <upload-pic-thumb
              v-model="form.icon"
              :multiple="false"
              height="50px"
              width="110px"
              :limit="1"
            />
          </FormItem>
          <FormItem
            label="等级奖励"
            prop="award"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999999999"
              :min="0"
              v-model="form.award"
              placeholder="请输入等级奖励"
              style="width: 100%"
            />
          </FormItem>
          <FormItem
            label="收益池"
            prop="incomeRate"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999999999"
              :min="0"
              v-model="form.incomeRate"
              placeholder="请输入收益池"
              style="width: 100%"
            />
          </FormItem>
          <FormItem
            label="个人权益"
            prop="privilegesRate"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999999999"
              :min="0"
              v-model="form.privilegesRate"
              placeholder="请输入个人权益"
              style="width: 100%"
            />
          </FormItem>
          <FormItem
            label="一级权益"
            prop="level1"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999"
              :min="0"
              v-model="form.level1"
              placeholder="请输入一级权益"
              style="width: 100%"
            />
          </FormItem>
          <FormItem
            label="二级权益"
            prop="level2"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999"
              :min="0"
              v-model="form.level2"
              placeholder="请输入二级权益"
              style="width: 100%"
            />
          </FormItem>
          <FormItem
            label="三级权益"
            prop="level3"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999"
              :min="0"
              v-model="form.level3"
              placeholder="请输入三级权益"
              style="width: 100%"
            />
          </FormItem>
          <FormItem
            label="所需研发资金"
            prop="condition"
            required
            :show-message="false"
          >
            <InputNumber
              :max="999999999"
              :min="0"
              v-model="form.condition"
              placeholder="请输入所需研发资金"
              style="width: 100%"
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
import {
  bannerConfigSave,
  levelConfigAdd,
  updateConfigupdate,
} from "@/api/app-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import { dictIsTrueStatus } from "@/libs/dict";

export default {
  name: "vip-level-config-modal",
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
      form: {},
      formValidate: {},
      dictIsTrueStatus
    };
  },
  methods: {
    submit() {
      this.submitLoading = true;
      if (this.type === "1") {
        levelConfigAdd(this.form).then((res) => {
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
        console.log("this.form", JSON.stringify(this.form));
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
