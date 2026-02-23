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
          <FormItem label="标题" prop="title">
            <Input
              v-model="form.title"
              autocomplete="off"
              :maxlength="15"
              placeholder="请输入标题"
            />
          </FormItem>
          <FormItem label="封面" prop="imgUrl" :key="form.imgUrl">
            <upload-pic-thumb
              v-model="form.imgUrl"
              :multiple="false"
              height="80px"
              width="180px"
              :limit="1"
            />
          </FormItem>
          <!--          <FormItem label="跳转类型" prop="skipType">-->
          <!--            <Select-->
          <!--              v-model="form.skipType"-->
          <!--              placeholder="请选择跳转类型"-->
          <!--              clearable-->
          <!--              :disabled="type == '1'"-->
          <!--            >-->
          <!--              <Option :value="item.code" v-for="item in dictBannerGoUrlType">{{-->
          <!--                item.label-->
          <!--              }}</Option>-->
          <!--            </Select>-->
          <!--          </FormItem>-->
          <!--          <FormItem-->
          <!--            label="路径类型"-->
          <!--            prop="isCompleteUrl"-->
          <!--            v-if="form.skipType !== 0"-->
          <!--          >-->
          <!--            <Select v-model="form.isCompleteUrl" placeholder="请选择" clearable>-->
          <!--              <Option :value="1">完整路径</Option>-->
          <!--              <Option :value="0">业务路径（跳转公告详情）</Option>-->
          <!--            </Select>-->
          <!--          </FormItem>-->
          <!--          <FormItem label="跳转路径" prop="baseUrl" v-if="form.skipType !== 0">-->
          <!--            <Input-->
          <!--              v-model="form.baseUrl"-->
          <!--              autocomplete="off"-->
          <!--              :maxlength="50"-->
          <!--              placeholder="请输入跳转路径"-->
          <!--            />-->
          <!--          </FormItem>-->
          <!--          v-if="form.isCompleteUrl === 0 && form.skipType !== 0"-->
          <FormItem
            label="跳转公告详情"
            prop="skipParam"
            required
            :show-message="false"
          >
            <Select
              filterable
              v-model="form.skipParam"
              clearable
              placeholder="请选择跳转的公告（支持搜索选择）"
              class="custom-select"
            >
              <Option
                :key="item.id"
                :value="Number(item.id)"
                v-for="item in noticeAllList"
              >
                【 {{ getLabel(dictNoticeType, item.type) }} 】-
                {{ item.title }}
              </Option>
            </Select>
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
          <FormItem label="状态" prop="status">
            <i-switch
              size="large"
              v-model="form.status"
              :true-value="1"
              :false-value="0"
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
import WangEditor from "@views/my-components/xboot/wang-editor.vue";
import dict from "@views/my-components/xboot/dict.vue";
import { bannerConfigSave, updateConfigupdate } from "@/api/app-api";
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import { dictBannerGoUrlType, dictNoticeType, getLabel } from "@/libs/dict";

export default {
  name: "banner-manage-modal",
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
    noticeAllList: {
      type: Array,
      default: [],
    },
  },
  computed: {
    dictNoticeType() {
      return dictNoticeType;
    },
  },
  data() {
    return {
      title: "",
      visible: this.value,
      submitLoading: false,
      maxHeight: 310,
      form: {
        title: null,
        imgUrl: "",
        skipType: 1,
        isCompleteUrl: null,
        baseUrl: null,
        skipParam: null,
        sort: null,
        status: null,
      },
      formValidate: {
        title: [{ required: true, message: "标题不能为空", trigger: "change" }],
        imgUrl: [
          { required: true, message: "封面图不能为空", trigger: "change" },
        ],
      },
    };
  },
  methods: {
    getLabel,
    submit() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          // 0  不跳转  1 内部跳转 2 外部跳转
          // if (this.form.skipType === "") {
          //   this.$Notice.error({
          //     title: "温馨提示",
          //     desc: "跳转类型不能为空",
          //   });
          //   return;
          // }
          // if (this.form.skipType === 1 || this.form.skipType === 2) {
          //   if (this.form.isCompleteUrl === null) {
          //     this.$Notice.error({
          //       title: "温馨提示",
          //       desc: "路径类型不能为空",
          //     });
          //     return;
          //   }
          //   if (this.form.baseUrl === null) {
          //     this.$Notice.error({
          //       title: "温馨提示",
          //       desc: "跳转路径不能为空",
          //     });
          //     return;
          //   }
          // }

          // if (this.form.sort === null) {
          //   this.$Notice.error({
          //     title: "温馨提示",
          //     desc: "排序值不能为空",
          //   });
          //   return;
          // }

          this.submitLoading = true;
          if (this.form.skipParam) {
            this.form.skipParam = JSON.stringify({
              id: this.form.skipParam,
            });
          }
          if (this.type === "1") {
            // 编辑
            updateConfigupdate(this.form).then((res) => {
              this.submitLoading = false;
              if (res.success) {
                this.$Message.success("操作成功");
                this.$emit("on-submit", true);
                this.visible = false;
              }
            });
          } else if (this.type === "0") {
            // 新增
            bannerConfigSave(this.form).then((res) => {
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
