<template>
  <div class="user-edit">
    <Drawer
      :title="title"
      v-model="visible"
      width="1000"
      draggable
      :mask-closable="false"
    >
      <div
        :key="type"
        :style="{
          maxHeight: maxHeight,
          minHeight: '500px',
          marginRight: '20px',
        }"
        class="drawer-content"
      >
        <Form
          ref="form"
          :model="form"
          :rules="formValidate"
          label-colon
          label-position="right"
          :label-width="190"
        >
          <Form
            :model="form"
            label-colon
            label-position="right"
            :label-width="190"
          >
            <FormItem
              label="产品图"
              prop="picture"
              :key="form.picture"
              required
              :show-message="false"
            >
              <upload-pic-thumb
                v-model="form.picture"
                :multiple="false"
                height="70px"
                width="120px"
                :limit="1"
                :max-size="20"
              />
            </FormItem>
          </Form>
          <FormItem label="团购名称" prop="name" required :show-message="false">
            <Input
              v-model="form.name"
              autocomplete="off"
              :maxlength="16"
              placeholder="请输入团购名称"
            />
          </FormItem>
<!--          <FormItem label="团购类型" prop="type" required :show-message="false">-->
<!--            <Select v-model="form.type" clearable placeholder="请选择">-->
<!--              <Option-->
<!--                :value="Number(item.code)"-->
<!--                v-for="item in instituteProductStatus"-->
<!--                :key="item.code"-->
<!--              >-->
<!--                {{ item.label }}-->
<!--              </Option>-->
<!--            </Select>-->
<!--          </FormItem>-->
          <FormItem label="团购类型" prop="type" required :show-message="false">
            <Select v-model="form.type" clearable placeholder="请选择">
              <Option
                  :value="Number(item.code)"
                  v-for="item in dataListType"
                  :key="item.code"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <FormItem
            label="用户启动等级"
            prop="startVipLevelConfig"
            required
            :show-message="false"
          >
            <Select
              v-model="form.startVipLevelConfig"
              clearable
              placeholder="请选择"
              multiple
            >
              <Option
                :value="String(item.level)"
                v-for="item in levelList"
                :key="item.level"
              >
                {{ item.level }} - {{ item.name }}
              </Option>
            </Select>
          </FormItem>
          <FormItem
            label="分红规则"
            prop="rules"
            required
            :show-message="false"
          >
            <Select v-model="form.rules" clearable placeholder="请选择">
              <Option
                :value="Number(item.code)"
                v-for="item in dictDividendRulesStatus"
                :key="item.code"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <Divider />
          <Row :gutter="20">
            <Col :span="24">
              <FormItem
                label="研发总额"
                prop="rdTotalAmount"
                required
                :show-message="false"
              >
                <InputNumber
                  :max="999999999999999"
                  :min="0"
                  v-model="form.rdTotalAmount"
                  style="width: 100%"
                  placeholder="请输入研发总额"
                />
              </FormItem>
            </Col>
            <Col :span="24">
              <FormItem
                label="分包份数"
                prop="subcontractNum"
                required
                :show-message="false"
              >
                <InputNumber
                  :max="999999999"
                  :min="0"
                  v-model="form.subcontractNum"
                  style="width: 100%"
                  placeholder="分包份数"
                />
                <span
                  v-if="
                    form.subcontractNum &&
                    !Number.isInteger(form.rdTotalAmount / form.subcontractNum)
                  "
                  style="color: red"
                  >温馨提示：分包份数 不能整除，请重新输入</span
                >
              </FormItem>
            </Col>
            <Col :span="24">
              <FormItem label="单次启动研发总额">
                <Input
                  v-model="getSingleMoney"
                  style="width: 100%"
                  disabled
                  placeholder="研发总额/分包份数 自动计算"
                />
              </FormItem>
            </Col>
            <Col :span="24">
              <FormItem
                label="虚拟进度(百分比%)"
                prop="virtualNum"
                style="position: relative; margin-bottom: 0px"
              >
                <InputNumber
                  style="width: 100%"
                  v-model="form.virtualNum"
                  placeholder="请填写虚拟进度"
                  :max="100"
                  :min="0"
                >
                </InputNumber>
                <div style="position: absolute; right: 20px; top: 0">%</div>
                <div v-if="form.virtualNum && form.subcontractNum">
                  <span
                    v-if="Number.isInteger(virtualTimesMax)"
                    style="color: blue"
                  >
                    温馨提示：{{ form.virtualNum }} %，相当于虚拟
                    {{ virtualTimesMax }}次
                  </span>
                  <span v-else style="color: red"
                    >温馨提示：{{ form.virtualNum }} %，相当于虚拟
                    {{ virtualTimesMax }}次，不能整除，请重新输入</span
                  >
                </div>
              </FormItem>
            </Col>
            <Divider />
            <Col span="24">
              <FormItem
                label="单用户每份投入研发金额"
                prop="rdAmount"
                required
                :show-message="false"
              >
                <InputNumber
                  :max="999999999"
                  :min="0"
                  v-model="form.rdAmount"
                  style="width: 100%"
                  placeholder="请输入单用户每份投入研发金额"
                />
              </FormItem>
            </Col>
            <Col span="12">
              <FormItem
                label="单用户启动限制次数"
                prop="limitNum"
                required
                :show-message="false"
              >
                <InputNumber
                  :max="999999999"
                  :min="0"
                  v-model="form.limitNum"
                  style="width: 100%"
                  placeholder="启动限制次数 (0 不限制)"
                />
              </FormItem>
            </Col>
            <Col :span="12">
              <FormItem
                label="研发周期"
                prop="rdCycle"
                required
                :show-message="false"
                style="position: relative"
              >
                <Input
                  v-model.number="form.rdCycle"
                  placeholder="请输入研发周期-大于0正整数"
                >
                  <template #append> 天 </template>
                </Input>
              </FormItem>
            </Col>
            <Col :span="24">
              <FormItem
                label="研发权益"
                prop="rdRights"
                required
                :show-message="false"
              >
                <Input
                  v-model.number="form.rdRights"
                  placeholder="请输入研发权益"
                >
                  <template #append>
                    <span>%</span>
                  </template>
                </Input>
              </FormItem>
            </Col>
            <Col :span="12">
              <FormItem
                label="启动红包"
                prop="startupBonus"
                required
                :show-message="false"
              >
                <InputNumber
                  :max="999999999"
                  :min="1"
                  :precision="0"
                  v-model="form.startupBonus"
                  style="width: 100%"
                  placeholder="启动红包"
                />
              </FormItem>
            </Col>
            <Col :span="12">
              <FormItem
                label="参与红包"
                prop="participationBonus"
                required
                :show-message="false"
              >
                <InputNumber
                  :max="999999999"
                  :min="1"
                  :precision="0"
                  v-model="form.participationBonus"
                  style="width: 100%"
                  placeholder="请输入参与红包"
                />
              </FormItem>
            </Col>

            <Col :span="12">
              <FormItem
                label="启动倒计时(天)"
                prop="startCountdown"
                required
                :show-message="false"
              >
                <InputNumber
                  :max="999999999"
                  :min="0"
                  v-model="form.startCountdown"
                  style="width: 100%"
                  placeholder="启动倒计时(天)"
                />
              </FormItem>
            </Col>
            <Col :span="24">
              <FormItem
                label="产品描述"
                prop="remark"
                required
                :show-message="false"
              >
                <Input
                  type="textarea"
                  :rows="7"
                  v-model="form.remark"
                  autocomplete="off"
                  :maxlength="200"
                  show-word-limit
                  placeholder="请输入产品描述"
                />
              </FormItem>
            </Col>
          </Row>
          <Row :gutter="20">
            <Col span="12">
              <FormItem
                label="开始时间"
                prop="startTime"
                required
                :show-message="false"
              >
                <DatePicker
                  :editable="false"
                  placeholder="请选择开始时间"
                  v-model="form.startTime"
                  style="display: block"
                  type="datetime"
                  transfer
                  format="yyyy-MM-dd HH:mm:ss"
                  @change="handleDateChange('startTime', $event)"
                ></DatePicker>
              </FormItem>
            </Col>
            <Col span="24">
              <FormItem
                label="产品状态"
                prop="proState"
                required
                :show-message="false"
              >
                <Select v-model="form.proState" placeholder="请选择状态">
                  <Option
                    :key="item.code"
                    :value="Number(item.code)"
                    v-for="item in dictPropStatus"
                  >
                    {{ item.label }}
                  </Option>
                </Select>
              </FormItem>
            </Col>
            <Col span="24">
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
            </Col>
            <Col span="24" v-if="form.isCard">
              <FormItem
                  label="奖励卡片数量"
                  prop="cardCount"
                  :required="form.isCard"
                  :show-message="false"
              >
                <InputNumber
                    :max="999999999"
                    :min="0"
                    v-model="form.cardCount"
                    style="width: 100%"
                    placeholder="请输入奖励卡片数量"
                />
              </FormItem>
            </Col>
            <Col span="24" v-if="form.isCard">
              <FormItem label="奖励卡片（多选）" prop="cardIds">
                <Select
                    v-model="form.cardIds"
                    filterable
                    clearable
                    transfer
                    placeholder="请选择卡片"
                    multiple
                >
                  <Option :value="0" :key="0">无卡片,请选择卡片</Option>
                  <Option :value="String(item.id)" :key="item.id" v-for="item in cardList">【{{ item.name }}】{{item.title}}</Option>
                </Select>
              </FormItem>
            </Col>
            <Col :span="24">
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
                  <span slot="open">开启</span>
                  <span slot="close">关闭</span>
                </i-switch>
              </FormItem>
            </Col>
            <Col :span="24">
              <FormItem
                  label="排序"
                  prop="sort"
              >
                <Input
                    type="number"
                    v-model="form.sort"
                    autocomplete="off"
                    :maxlength="5"
                    placeholder="请输入排序"
                />
              </FormItem>
            </Col>
          </Row>
          <br />
          <br />
          <br />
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
import uploadPicThumb from "@views/my-components/xboot/upload-pic-thumb.vue";
import {
  dictDividendRulesStatus,
  dictPropStatus,
  getLabelObj,
  instituteProductStatus,
  dictIsTrueStatus
} from "@/libs/dict";
import { scaleResearchProAdd, scaleResearchProEdit } from "@/api/products-api";
import { formatDate } from "@/libs/util";
import Decimal from "decimal.js";

export default {
  name: "institute-products-manage-modal",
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
    levelList: {
      type: Array,
      default: [],
    },
    dataListType:{
      type: Array,
      default: () => [],
    },
    cardList: {
      type: Array,
      default: () => [],
    }
  },
  computed: {
    dictDividendRulesStatus() {
      return dictDividendRulesStatus;
    },
    instituteProductStatus() {
      return instituteProductStatus;
    },
    dictPropStatus() {
      return dictPropStatus;
    },
    // 能虚拟的单个金额
    getSingleMoney() {
      if (this.form.rdTotalAmount && this.form.subcontractNum) {
        return new Decimal(this.form.rdTotalAmount)
          .dividedBy(this.form.subcontractNum) // 精确计算
          .toNumber(); // 转换为普通数字
      }
      return null; // 或者其他适合的默认值
    },

    // 能虚拟的总次数
    virtualTimesMax() {
      if (this.form.subcontractNum && this.form.virtualNum) {
        return new Decimal(this.form.subcontractNum)
          .times(this.form.virtualNum / 100) // 精确计算
          .toNumber(); // 转换为普通数字
      }
      return 0; // 默认值
    },
  },
  data() {
    return {
      title: "",
      visible: this.value,
      submitLoading: false,
      maxHeight: 510,
      virtualTimesRulesValue: null, // 原虚拟分数值
      form: {
        buyTimes: null, // 已购买次数 (integer)
        createdTime: "", // 操作时间 (string)
        id: null, // id (integer)
        name: "", // 生态名称 (string)
        picture: "", // 图片 (string)
        rdAmount: null, // 研发金额（用户每份投入金额） (number)
        rdCycle: null, // 研发周期，根据生态类型设定（天、周、月、年） (integer)
        rdRights: null, // 研发权益 100=100% (number)
        rdTime: null, // 研发次数（用户单次购买份数） (integer)
        limitNum: null,
        rdTotalAmount: null, // 研发总额 (number)
        remark: "", // 产品描述 (string)
        rules: null, // 分红规则见 (integer)
        times: null, // 研发总次数 (integer)
        type: null, // 生态类型枚举（1基础层 2技术层 3应用层 4服务层） (integer)
        updatedTime: "", // 更新时间 (string)
        virtualNum: 0, // 虚拟份数
        participationBonus: null, // 参与红包
        startCountdown: null, //启动倒计时(天)
        startNum: null, // 已启动份数(天)
        startupBonus: null, //启动红包
        subcontractNum: null, // 红包分数
        startTime: null, // 开始时间
        proState: null,
        isEnabled: true, // 研究状态
        startVipLevelConfig: null, // 用户启动等级
        sort: null,
        isCard: 1,
        cardCount: null,
        cardIds: "",
      },
      formValidate: {},
      dictIsTrueStatus
    };
  },
  methods: {
    getLabelObj,
    submit() {
      const errors = [];
      const fields = [
        { name: "name", label: "团购名称" },
        { name: "picture", label: "图片" },
        { name: "rdAmount", label: "团购金额", type: "number" },
        { name: "rdCycle", label: "团购周期", type: "number" },
        { name: "rdRights", label: "研发权益", type: "number" },
        { name: "rdTotalAmount", label: "研发总额", type: "number" },
        // { name: "rdTime", label: "单用户可参与研发次数", type: "number" },
        { name: "limitNum", label: "单用户启动限制次数", type: "number" },
        { name: "rules", label: "分红规则" },
        { name: "type", label: "团购类型" },
        { name: "participationBonus", label: "参与红包", type: "number" },
        { name: "startCountdown", label: "启动倒计时(天)", type: "number" },
        // { name: "startNum", label: " 已启动份数(天)", type: "number" },
        { name: "startupBonus", label: "启动红包", type: "number" },
        { name: "subcontractNum", label: "分包份数", type: "number" },
        { name: "remark", label: "产品描述" },
        { name: "startTime", label: "开始时间" },
        { name: "startVipLevelConfig", label: "用户启动等级" },
        { name: "proState", label: "团购状态" },
        { name: "sort", label: "排序", type: "number" },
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
      // if (this.type === "1") {
      //   if (
      //     Number(this.form.virtualTimes) < Number(this.virtualTimesRulesValue)
      //   ) {
      //     this.$Notice.error({
      //       title: "温馨提示",
      //       desc: "虚拟份数不能减少，只能增加，重新输入",
      //     });
      //
      //     return;
      //   }
      // }
      this.submitLoading = true;
      this.form.rdRights = this.form.rdRights;
      this.form.startTime = formatDate(this.form.startTime);
      const params = {
        ...this.form,
        virtualNum: this.virtualTimesMax ? this.virtualTimesMax : 0,
        startVipLevelConfig: this.form.startVipLevelConfig?.join(','),
        cardIds: this.form.cardIds?.join(','),
      };
      delete params.createdTime;
      delete params.updatedTime;
      if (this.type === "1") {
        // 编辑
        scaleResearchProEdit(params).then((res) => {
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
        scaleResearchProAdd(params).then((res) => {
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
        // 计算百分比值
        if (this.data.subcontractNum && this.data.virtualNum) {
          this.form.virtualNum = new Decimal(this.data.virtualNum)
            .dividedBy(this.data.subcontractNum) // 精确计算
            .times(100) // 计算百分比
            .toNumber(); // 转换为普通数字
        } else {
          this.form.virtualNum = 0; // 如果没有数据
        }
        this.form.cardIds = this.data.cardIds ? this.data.cardIds?.split(',') : [];
        this.form.startVipLevelConfig = String(this.data.startVipLevelConfig)?.split(",");
      } else {
        this.virtualTimesRulesValue = null;
        this.form = {
          buyTimes: null, // 已购买次数 (integer)
          createdTime: "", // 操作时间 (string)
          equityWeight: "", // 权益权重枚举（1所有用户，2等级用户） (integer)
          id: null, // id (integer)
          name: "", // 生态名称 (string)
          picture: "", // 图片 (string)
          rdAmount: null, // 研发金额（用户每份投入金额） (number)
          rdCycle: null, // 研发周期，根据生态类型设定（天、周、月、年） (integer)
          rdRights: "", // 研发权益 100=100% (number)
          rdTime: null, // 研发次数（用户单次购买份数） (integer)
          limitNum: null,
          rdTotalAmount: null, // 研发总额 (number)
          remark:
            "1.启动者最低需要达到白银卡等级，限制启动1次。\n" +
            "2.启动者需要一次性扣除2次团购金额。\n" +
            "3.参与者可以享受启动者的个人权益和合作权益。\n" +
            "4.启动和参与者在限时内完成团购次数启动成功。\n" +
            "5.启动成功后，系统自动派发红包至钱包余额。 \n" +
            "6.团购总额进度达到100%不可启动。\n" +
            "7.团购周期届满后，系统自动派发分红到钱包余额。\n" +
            "8.最终解释权归 启明星 平台。",
          rules: "", // 分红规则见 (integer)
          times: null, // 研发总次数 (integer)
          type: "", // 生态类型枚举（1基础层 2技术层 3应用层 4服务层） (integer)
          updatedTime: "", // 更新时间 (string)
          virtualNum: 0, // 虚拟份数
          participationBonus: null, // 参与红包
          startCountdown: null, //启动倒计时(天)
          startNum: null, // 已启动份数(天)
          startupBonus: null, //启动红包
          subcontractNum: null, // 红包分数
          startTime: null, // 开始时间
          proState: null,
          isEnabled: true, // 研究状态
          isCard: 1,
          cardCount: null,
          cardIds: [],
          startVipLevelConfig: []
        };
      }
      this.visible = value;
    },
    handleDateChange(field, value) {
      this.form[field] = value ? formatDate(value) : null;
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
