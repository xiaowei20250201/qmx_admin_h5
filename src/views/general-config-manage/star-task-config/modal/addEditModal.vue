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
          :label-width="130"
        >
          <FormItem label="标题" prop="title" required :show-message="false">
            <Input
              v-model="form.title"
              autocomplete="off"
              :maxlength="30"
              placeholder="请输入标题"
            />
          </FormItem>
          <FormItem label="解锁国家数量" prop="count" required :show-message="false">
            <InputNumber
              :max="999999999999999"
              :min="0"
              v-model="form.count"
              style="width: 100%"
              placeholder="请输入解锁国家数量"
            />
          </FormItem>
          <FormItem label="奖励金额" prop="amount" required :show-message="false">
            <InputNumber
              :max="999999999999999"
              :min="0"
              v-model="form.amount"
              style="width: 100%"
              placeholder="请输入奖励金额"
            />
          </FormItem>
          <FormItem
              label="奖励卡片(可多选)"
              prop="cardIds"
          >
            <Select
                v-model="form.cardIds"
                filterable
                multiple
                clearable
                transfer
                placeholder="请选择分类"
            >
              <Option :value="item.id" :key="item.id" v-for="item in cardList">【{{ item.name }}】{{item.title}}</Option>
            </Select>
          </FormItem>
          <FormItem label="描述" prop="content">
            <Input
                v-model="form.content"
                style="width: 100%"
                placeholder="请输入排序值"
                type="textarea"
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
import {addStarTask, editStarTask} from "@/api/general-config-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";

export default {
  name: "star-task-config-modal",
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
    cardList: {
      type: Array,
      default: () => [],
    }
  },
  data() {
    return {
      title: "",
      visible: this.value,
      submitLoading: false,
      maxHeight: 310,
      form: {
        title: "",
        cardIds:[],
        count: null,
        amount: null,
        sort: null,
        content: null,
      },
      formValidate: {},
    };
  },
  methods: {
    submit() {
      const errors = [];
      const fields = [
        { name: "title", label: "标题" },
        { name: "count", label: "解锁国家数量", type: "number" },
        { name: "amount", label: "奖励金额", type: "number" },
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
      const params = {
        ...this.form,
        cardIds: this.form.cardIds?.join(','),
      }
      if(this.type === "0") {
        delete params.id;
      }
      if (this.type === "1") {
        // 编辑
        editStarTask(params).then((res) => {
          this.submitLoading = false;
          if (res.success) {
            this.$Message.success("操作成功");
            this.$emit("on-submit", true);
            this.visible = false;
          }
        });
      } else if (this.type === "0") {
        // 新增
        addStarTask(params).then((res) => {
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
         this.form = {
           ...this.data,
           cardIds: (typeof this.data.cardIds === "string"
                   ? this.data.cardIds.split(",")
                   : this.data.cardIds || []
           ).map(id => Number(id))
         };
      } else {
        this.form = {
          title: "",
          count: null,
          amount: null,
          sort: null,
          cardIds: []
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
