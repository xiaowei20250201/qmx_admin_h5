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
          <FormItem label="产品名称" prop="name" required :show-message="false">
            <Input
              v-model="form.name"
              autocomplete="off"
              :maxlength="16"
              placeholder="请输入产品名称"
            />
          </FormItem>
          <FormItem label="产品类型" prop="type" required :show-message="false">
            <Select v-model="form.type" clearable placeholder="请选择">
              <Option
                  :value="Number(item.code)"
                  v-for="item in dataListType"
                  :key="item.code"
                  @click="typeChange(item.code)"
              >
                {{ item.label }}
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
          <FormItem
            label="权益权重"
            prop="equityWeight"
            required
            :show-message="false"
          >
            <Select v-model="form.equityWeight" clearable placeholder="请选择">
              <Option
                :value="Number(item.code)"
                v-for="item in dictUserStatus"
                :key="item.code"
              >
                {{ item.label }}
              </Option>
            </Select>
          </FormItem>
          <FormItem
            v-if="form.equityWeight == 2"
            label="最低参与会员等级"
            prop="equityWeightLevel"
            required
            :show-message="false"
          >
            <Select
              v-model="form.equityWeightLevel"
              placeholder="请输入最低参与会员等级"
            >
              <Option
                :key="item"
                :value="Number(index)"
                v-for="(item, index) in 10"
              >
                {{ index }}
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
            <Col span="24">
              <FormItem
                label="单用户每份投入研发金额"
                prop="rdAmount"
                required
                :show-message="false"
              >
                <InputNumber
                  :max="999999999999999"
                  :min="0"
                  v-model="form.rdAmount"
                  style="width: 100%"
                  placeholder="请输入单用户每份投入研发金额"
                />
              </FormItem>
            </Col>
            <Col :span="24">
              <FormItem label="研发总次数(自动计算)" prop="virtualTimesMax">
                <Input
                  disabled
                  v-model="virtualTimesMax"
                  autocomplete="off"
                  :maxlength="200"
                  placeholder="请输入研发总次数"
                />
                <span
                  v-if="
                    form.rdTotalAmount &&
                    form.rdAmount &&
                    !Number.isInteger(virtualTimesMax)
                  "
                  style="color: red"
                  >温馨提示：【 研发总额 / 单用户每份投入金额 】
                  不能整除，请重新输入</span
                >
              </FormItem>
            </Col>
            <Col
              :span="24"
            >
              <FormItem
                label="虚拟份数"
                prop="virtualTimes"
                style="position: relative; margin-bottom: 0px"
              >
                <Input
                  style="width: 100%"
                  v-model="form.virtualTimes"
                  placeholder="请填写虚拟份数"
                  :max="100"
                  :min="0"
                >
                  <template slot="append">
                    次
                  </template>
                </Input>
<!--                <div style="position: absolute; right: 20px; top: 0">%</div>-->
<!--                <div v-if="form.virtualTimes">-->
<!--                  <span-->
<!--                    v-if="Number.isInteger(virtualTimesBf)"-->
<!--                    style="color: blue"-->
<!--                  >-->
<!--                    温馨提示：{{ form.virtualTimes }} %，相当于虚拟-->
<!--                    {{ virtualTimesBf }}次-->
<!--                    <span v-if="type === '1'">-->
<!--                      <span-->
<!--                        style="color: red"-->
<!--                        v-if="virtualTimesBf + form.buyTimes > virtualTimesMax"-->
<!--                        >,已购买了 {{ form.buyTimes }}次，最多只能虚拟-->
<!--                        {{ virtualTimesMax - form.buyTimes }}次了</span-->
<!--                      >-->
<!--                    </span>-->
<!--                  </span>-->
<!--                  <span v-else style="color: red"-->
<!--                    >温馨提示：{{ form.virtualTimes }} %，相当于虚拟-->
<!--                    {{ virtualTimesBf }}次，不能整除，请重新输入</span-->
<!--                  >-->
<!--                </div>-->
              </FormItem>
            </Col>
            <Divider />
            <Col span="12">
              <FormItem
                label="单用户研发限制次数"
                prop="limitNum"
                required
                :show-message="false"
              >
                <InputNumber
                  :max="999999999999999"
                  :min="0"
                  v-model="form.limitNum"
                  style="width: 100%"
                  placeholder="请输入研发次数-0 不限制"
                />
              </FormItem>
            </Col>
            <Col :span="12">
              <FormItem
                label="研发周期"
                prop="rdCycle"
                required
                :show-message="false"
              >
                <Input
                  v-model.number="form.rdCycle"
                  placeholder="请输入研发周期-大于0正整数"
                >
                  <template #append>
                    天
                  </template>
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
          </Row>

          <FormItem
            label="研发公式描述"
            prop="rdFormula"
            required
            :show-message="false"
          >
            <Input
              disabled
              v-model="form.rdFormula"
              autocomplete="off"
              :maxlength="200"
              placeholder="请输入研发公式"
            />
          </FormItem>
          <FormItem
            label="产品描述"
            prop="remark"
            required
            :show-message="false"
          >
            <Input
              type="textarea"
              :rows="4"
              v-model="form.remark"
              autocomplete="off"
              :maxlength="200"
              show-word-limit
              placeholder="请输入产品描述"
            />
          </FormItem>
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
              <FormItem label="奖励卡片数量" prop="cardCount" :required="form.isCard">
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
              <FormItem label="奖励卡片（请选择）">
                <Select
                    v-model="form.cardId"
                    filterable
                    clearable
                    transfer
                    placeholder="请选择卡片"
                >
                  <Option :value="0" :key="0">无卡片,请选择卡片</Option>
                  <Option :value="item.id" :key="item.id" v-for="item in cardList">【{{ item.name }}】{{item.title}}</Option>
                </Select>
              </FormItem>
            </Col>
            <Col span="24">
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
            <Col span="24">
              <FormItem label="排序" prop="sort" >
                <Input
                    type="number"
                    v-model="form.sort"
                    style="width: 100%"
                    placeholder="请输入排序值"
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
  dictScaleEcologyProStatus,
  dictUserStatus,
  dictIsTrueStatus,
  getLabelObj,
} from "@/libs/dict";
import { scaleEcologyProAdd, scaleEcologyProEdit } from "@/api/products-api";
import { formatDate } from "@/libs/util";
import Decimal from "decimal.js";

export default {
  name: "ecological-products-manage-Add-modal",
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
    dictUserStatus() {
      return dictUserStatus;
    },
    dictScaleEcologyProStatus() {
      return dictScaleEcologyProStatus;
    },
    dictPropStatus() {
      return dictPropStatus;
    },
    // 能虚拟的总次数
    virtualTimesMax() {
      if (this.form.rdTotalAmount && this.form.rdAmount) {
        return new Decimal(this.form.rdTotalAmount)
          .dividedBy(this.form.rdAmount)
          .toNumber(); // 转换为普通数字
      }
      return 0;
    },
    // 计算 百分比
    virtualTimesBf() {
      const max = this.virtualTimesMax;
      if (max !== 0) {
        return new Decimal(this.form.virtualTimes)
          .dividedBy(100)
          .times(max) // 使用 times() 方法
          .toNumber(); // 转换为普通数字
      }
      return 0;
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
        equityWeight: null, // 权益权重枚举（1所有用户，2等级用户） (integer)
        equityWeightLevel: null, // 权益权重：最低参与会员等级 (integer)
        id: null, // id (integer)
        limitNum: null, // 限制单用户研发次数，0无限制 (integer)
        name: "", // 生态名称 (string)
        picture: "", // 图片 (string)
        rdAmount: null, // 研发金额（用户每份投入金额） (number)
        rdCycle: null, // 研发周期，根据生态类型设定（天、周、月、年） (integer)
        rdFormula: "", // 研发公式描述 (string) 研发金额*权益利率*周期
        rdRights: null, // 研发权益 100=100% (number)
        rdTime: null, // 研发次数（用户单次购买份数） (integer)
        rdTotalAmount: null, // 研发总额 (number)
        remark: "", // 产品描述 (string)
        rules: null, // 分红规则见 (integer)
        times: null, // 研发总次数 (integer)
        type: null, // 生态类型枚举（1基础层 2技术层 3应用层 4服务层） (integer)
        updatedTime: "", // 更新时间 (string)
        virtualTimes: 0, // 虚拟份数
        proState: null,
        startTime: null, // 开始时间
        isEnabled: true, //是否开启
        isCard: 1,
        cardCount: null,
        cardId: 0,
        sort: null,
      },
      formValidate: {},
      dictIsTrueStatus
    };
  },
  methods: {
    getLabelObj,
    typeChange(value) {
      console.log(value);
    },
    submit() {
      const errors = [];
      const fields = [
        { name: "name", label: "产品名称" },
        { name: "picture", label: "图片" },
        { name: "rdAmount", label: "研发金额", type: "number" },
        { name: "rdCycle", label: "研发周期", type: "number" },
        { name: "rdRights", label: "研发权益", type: "number" },
        { name: "rdTotalAmount", label: "研发总额", type: "number" },
        { name: "limitNum", label: "单用户启动限制次数", type: "number" },
        { name: "rules", label: "分红规则" },
        { name: "type", label: "产品类型" },
        { name: "equityWeight", label: "权益权重" },
        { name: "rdFormula", label: "研发公式描述" },
        // { name: "rdTime", label: "研发次数", type: "number" },
        // { name: "times", label: "研发总次数", type: "number" },
        // { name: "virtualTimes", label: "虚拟份数", type: "number" },
        { name: "remark", label: "产品描述" },
        { name: "startTime", label: "开始时间" },
        { name: "proState", label: "产品状态" },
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
      if (this.form.equityWeight === 2 && this.form.equityWeightLevel == null) {
        this.$Notice.error({
          title: "温馨提示",
          desc: "最低参与会员等级不嫩为空",
        });
        return;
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
        // virtualTimes: this.virtualTimesBf ? this.virtualTimesBf : 0,
      };
      console.log(params);
      delete params.createdTime;
      delete params.updatedTime;
      if (this.type === "1") {
        // 编辑
        scaleEcologyProEdit(params).then((res) => {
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
        scaleEcologyProAdd(params).then((res) => {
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
      console.log("this.typethis.type", this.type);
      if (this.type === "1") {
        this.form = this.data;
        this.virtualTimesRulesValue = this.data.virtualTimes;
        this.form.virtualTimes = this.form.virtualTimes ? this.form.virtualTimes : 0;
        // 计算百分比值
        // if (this.data.virtualTimes) {
        //   const max = this.virtualTimesMax;
        //   if (max !== 0) {
        //     this.form.virtualTimes = new Decimal(this.data.virtualTimes)
        //       .dividedBy(max) // 精确计算
        //       .times(100) // 计算百分比
        //       .toNumber(); // 转换为普通数字
        //   } else {
        //     this.form.virtualTimes = null; // 避免除零
        //   }
        // } else {
        //   this.form.virtualTimes = 0; // 如果没有数据
        // }
      } else {
        this.virtualTimesRulesValue = null;
        this.form.virtualTimes = 0;
        this.form = {
          buyTimes: null, // 已购买次数 (integer)
          createdTime: "", // 操作时间 (string)
          equityWeight: "", // 权益权重枚举（1所有用户，2等级用户） (integer)
          equityWeightLevel: null, // 权益权重：最低参与会员等级 (integer)
          id: null, // id (integer)
          limitNum: null, // 限制单用户研发次数，0无限制 (integer)
          name: "", // 产品名称 (string)
          picture: "", // 图片 (string)
          rdAmount: null, // 研发金额（用户每份投入金额） (number)
          rdCycle: null, // 研发周期，根据生态类型设定（天、周、月、年） (integer)
          rdFormula: "", // 研发公式描述 (string) 研发金额*权益利率*周期
          rdRights: "", // 研发权益 100=100% (number)
          rdTime: null, // 研发次数（用户单次购买份数） (integer)
          rdTotalAmount: null, // 研发总额 (number)
          remark:
            "平台使用领先的金融技术来保护研发者资金安全，参与研发将被视为重要合作伙伴，无需承担任何风险。周期届满系统将自动派发分红至钱包余额，研发进度达到100%完成项目，最终解释权归启明星平台。", // 产品描述 (string)
          rules: "", // 分红规则见 (integer)
          times: null, // 研发总次数 (integer)
          type: "", // 生态类型枚举（1基础层 2技术层 3应用层 4服务层） (integer)
          updatedTime: "", // 更新时间 (string)
          virtualTimes: 0, // 虚拟份数
          startTime: null, // 开始时间
          proState: null,
          isEnabled: true,
          isCard: 1,
          cardCount: null,
          sort: null,
        };
      }
      this.visible = value;
    },
    handleDateChange(field, value) {
      console.log(field);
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
    form: {
      handler(newValue, oldValue) {
        if (!newValue.type) {
          return;
        }
        this.form.rdFormula = this.getLabelObj(
          this.dictScaleEcologyProStatus,
          // newValue.type
          1
        ).desc;
      },
      deep: true,
      immediate: true,
    },
  },
};
</script>

<style lang="less">
@import "@/styles/drawer-common.less";
</style>
