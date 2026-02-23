<template>
  <div class="search">
    <Card>
      <Form
        ref="form"
        :model="form"
        label-colon
        label-position="right"
        :label-width="200"
      >
        <FormItem
          label="获取次数"
          prop="getCount"
          required
          :show-message="false"
        >
          <InputNumber
            :max="999999999"
            :min="0"
            v-model="form.getCount"
            placeholder="获取次数"
            style="width: 100%"
          />
        </FormItem>
        <FormItem
          label="每日最高获取次数"
          prop="dayTotalCount"
          required
          :show-message="false"
        >
          <InputNumber
            :max="999999999"
            :min="0"
            v-model="form.dayTotalCount"
            placeholder="获取次数"
            style="width: 100%"
          />
        </FormItem>
        <FormItem
          label="获取次数金额"
          prop="amount"
          required
          :show-message="false"
        >
          <InputNumber
            :max="999999999"
            :min="0"
            v-model="form.amount"
            placeholder="获取次数金额"
            style="width: 100%"
          />
        </FormItem>
        <FormItem
          label="发放奖励比例-最低千分位"
          prop="awardMinRate"
          required
          :show-message="false"
        >
          <InputNumber
            :max="999999999"
            :min="0"
            v-model="form.awardMinRate"
            placeholder="发放奖励比例-最低千分位"
            style="width: 100%"
          />
        </FormItem>
        <FormItem
          label="发放奖励比例-最高千分位"
          prop="awardMaxRate"
          required
          :show-message="false"
        >
          <InputNumber
            :max="999999999"
            :min="0"
            v-model="form.awardMaxRate"
            placeholder="发放奖励比例-最高千分位"
            style="width: 100%"
          />
        </FormItem>
        <FormItem>
          <Button
            type="primary"
            :loading="loading"
            @click="submit"
            v-has="'edit'"
            >确认</Button
          >
          <Button style="margin-left: 20px" @click="rest" v-has="'edit'"
            >重置</Button
          >
          <Button
            style="margin-left: 20px"
            @click="getActivityEggConfigFn"
            v-has="'edit'"
            >还原</Button
          >
        </FormItem>
      </Form>
    </Card>
  </div>
</template>

<script>
import mixins from "@views/mixins";
import permissionsMins from "@views/permissionsMins";
import { getActivityEggConfig, updateActivityEggConfig } from "@/api/app-api";
export default {
  name: "egg-config",
  mixins: [mixins, permissionsMins],
  data() {
    return {
      loading: false,
      form: {
        amount: null,
        awardMinRate: null,
        awardMaxRate: null,
        dayTotalCount: null,
        getCount: null,
        id: null,
      },
    };
  },
  methods: {
    submit() {
      if (this.form.amount == null) {
        this.$Message.error("金额不能为空");
        return;
      }
      if (this.form.awardMinRate == null) {
        this.$Message.error("发放奖励比例最低千分位不能为空");
        return;
      }
      if (this.form.awardMaxRate == null) {
        this.$Message.error("发放奖励比例最高千分位不能为空");
        return;
      }
      if (this.form.dayTotalCount == null) {
        this.$Message.error("每日最高获取次数");
        return;
      }
      if (!this.form.getCount == null) {
        this.$Message.error("获取次数不能为空");
        return;
      }
      this.$Modal.confirm({
        title: `温馨提示`,
        content: `确认更新彩蛋配置吗？`,
        loading: true,
        onOk: () => {
          this.loading = true;
          updateActivityEggConfig(this.form)
            .then((res) => {
              this.$Modal.remove();
              this.loading = false;
              if (res.success) {
                this.$Message.success("调整成功");
                this.getActivityEggConfigFn();
              }
            })
            .catch(() => {
              this.loading = false;
            })
            .finally(() => {
              this.loading = false;
            });
        },
      });
    },
    rest() {
      // 清空数据
      this.$refs.form.resetFields();
    },
    // 获取彩蛋配置
    getActivityEggConfigFn() {
      getActivityEggConfig().then((res) => {
        if (res.success) {
          this.form = res.result;
        }
      });
    },
  },
  mounted() {
    this.getActivityEggConfigFn();
  },
};
</script>
