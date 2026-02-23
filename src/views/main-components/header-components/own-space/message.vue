<template>
  <div>
    <div class="item">
      <div>
        <div class="title">版本信息：{{ this.version }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  components: {},
  name: "message",
  data() {
    return {
      version: null,
    };
  },
  methods: {
    init() {
      let url = `//${
        window.location.host
      }/version.json?t=${new Date().getTime()}`;
      console.log("检测版本的 URL:", url);

      axios.get(url).then((res) => {
        if (res.data && res.data.version) {
          this.version = res.data.version;
        }
      });
    },
  },
  mounted() {
    this.init();
  },
};
</script>
