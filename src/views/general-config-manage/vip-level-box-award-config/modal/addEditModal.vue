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
            :label-width="110"
        >
          <FormItem label="VIP等级" prop="vip" required :show-message="false">
            <Select v-model="form.vid" clearable placeholder="请选择">
              <Option
                  :value="Number(item.level)"
                  v-for="item in levelList"
                  :key="item.level"
              >
                {{ item.name }}
              </Option>
            </Select>
          </FormItem>
          <FormItem label="宝箱类型" prop="type" required :show-message="false">
            <Select v-model="form.type" clearable placeholder="请选择">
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
              label="奖励类型"
              prop="awardId"
              required
              :show-message="false"
          >
            <Select v-model="form.awardId" clearable placeholder="请选择">
              <Option
                  :value="Number(item.id)"
                  v-for="item in activityAwardConfig"
                  :key="item.id"
              >
                {{ item.title }}
              </Option>
            </Select>
          </FormItem>
          <!--          <FormItem-->
          <!--            label="奖品数量(-1 不限制)"-->
          <!--            prop="count"-->
          <!--            required-->
          <!--            :show-message="false"-->
          <!--          >-->
          <!--            <InputNumber-->
          <!--              :max="999999999999999"-->
          <!--              :min="-1"-->
          <!--              ::step="1"-->
          <!--              :precision="0"-->
          <!--              v-model="form.count"-->
          <!--              style="width: 100%"-->
          <!--              placeholder="请输入奖品数量(-1 不限制)"-->
          <!--            />-->
          <!--          </FormItem>-->
          <FormItem label="权重" prop="weights" required :show-message="false">
            <InputNumber
                :max="999999999999999"
                :min="0"
                v-model="form.weights"
                style="width: 100%"
                placeholder="请输入权重"
            />
          </FormItem>
          <FormItem label="拖账号权重" prop="testWeights" required :show-message="false">
            <InputNumber
                :max="999999999999999"
                :min="0"
                v-model="form.testWeights"
                style="width: 100%"
                placeholder="请输入拖账号权重"
            />
          </FormItem>
          <FormItem label="排序" prop="sort">
            <InputNumber
                :max="999999999999999"
                :min="0"
                v-model="form.sort"
                style="width: 100%"
                placeholder="请输入排序"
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
import { levelBoxAwardAdd, levelBoxAwardEdit } from "@/api/app-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import { dictBoxStatus } from "@/libs/dict";

export default {
  name: "vip-level-box-award-config-modal",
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
    activityAwardConfig: {
      type: Array,
      default: [],
    },
    levelList: {
      type: Array,
      default: [],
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
      form: {
        id: null,
        vid: null,
        // imgUrl: "",
        type: null,
        awardId: null,
        count: null,
        weights: null,
        testWeights: null,
        sort: null,
      },
      formValidate: {},
    };
  },
  methods: {
    submit() {
      if (this.form.vid == null) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "最低VIP等级不能为空",
        });
        return;
      }
      if (!this.form.type) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "宝箱类型不能为空",
        });
        return;
      }
      if (this.form.weights === null) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "权重不能为空",
        });
        return;
      }
      if (this.form.testWeights === null) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "拖账号权重不能为空",
        });
        return;
      }

      this.submitLoading = true;

      const params = {
        ...this.form,
      };
      if (this.type === "1") {
        delete params.updatedTime;
        delete params.createdTime;
        // 编辑
        levelBoxAwardEdit(params).then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.visible = false;
          }
        });
      } else if (this.type === "0") {
        // 新增
        levelBoxAwardAdd(params).then((res) => {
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
        this.form.weights = this.data.weights ? this.data.weights : 0;
        this.form.type = this.data.type ? this.data.type : null;
        this.form.sort = this.data.sort ? this.data.sort : null;
      } else {
        this.form = {
          id: null,
          // imgUrl: "",
          type: null,
          content: null,
          weights: null,
          count: null,
          sort: null,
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
