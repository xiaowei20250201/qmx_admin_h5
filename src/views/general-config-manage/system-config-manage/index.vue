<template>
  <div class="search">
    <Card>
      <di>
        <Tabs type="card">
          <TabPane label="基础配置">
            <basic-config />
          </TabPane>
          <TabPane label="美洽配置">
            <mei-qia-config />
          </TabPane>
<!--          <TabPane label="七牛云配置">-->
<!--            <qiniu-config />-->
<!--          </TabPane>-->
          <TabPane label="AWS s3域名配置">
            <s3-config />
          </TabPane>
          <TabPane label="应用商店地址管理">
            <promotion-config />
          </TabPane>
          <TabPane label="累计收益子类型配置">
            <type-dict-config />
          </TabPane>
        </Tabs>
      </di>
    </Card>
  </div>
</template>

<script>
import basicConfig from "./basic-config/index.vue";
import typeDictConfig from "./type-dict-config/index.vue";
import PromotionConfig from "@views/general-config-manage/system-config-manage/promotion-config/index.vue";
import MeiQiaConfig from "@views/general-config-manage/system-config-manage/meiqia-config/index.vue";
// import QiniuConfig from "@views/general-config-manage/system-config-manage/qiniu-config/index.vue";
import s3Config from "@views/general-config-manage/system-config-manage/s3-config/index.vue";
export default {
  name: "system-config-manage",
  components: {
    s3Config,
    // QiniuConfig,
    PromotionConfig,
    basicConfig,
    MeiQiaConfig,
    typeDictConfig,
  },
  data() {
    return {};
  },
  methods: {},
  mounted() {},
};
</script>
