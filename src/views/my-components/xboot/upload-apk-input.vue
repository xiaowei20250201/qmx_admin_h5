<template>
  <div>
    <div style="display: flex">
      <div style="width: 100%; margin-right: 10px">
        <Input
          v-model="currentValue"
          @on-change="handleChange"
          :placeholder="placeholder"
          :size="size"
          :disabled="disabled"
          :readonly="readonly"
          :maxlength="maxlength"
        />
      </div>
      <div style="width: 100%; margin-left: 10px">
        <Upload
          :action="placeholderActionUrl"
          :before-upload="beforeUpload"
          :accept="accept"
          :show-upload-list="false"
          v-show="showUpload"
        >
          <Button
            :loading="loading"
            :size="size"
            :disabled="disabled"
            :icon="icon"
            :type="type"
            :shape="shape"
            :ghost="ghost"
            >{{ text }}</Button
          >
        </Upload>
      </div>
    </div>
  </div>
</template>

<script>
import { getProof } from "@/api/index";
import { getCurrentDate } from "@/libs/util";

export default {
  name: "uploadPicInput",
  props: {
    value: String,
    size: String,
    placeholder: {
      type: String,
      default: "可输入APK下载地址",
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    readonly: {
      type: Boolean,
      default: false,
    },
    maxlength: Number,
    icon: {
      type: String,
      default: "ios-cloud-upload-outline",
    },
    text: {
      type: String,
      default: "上传APK",
    },
    type: String,
    shape: String,
    ghost: {
      type: Boolean,
      default: false,
    },
    maxSize: {
      type: Number,
      default: 5,
    },
    accept: {
      type: String,
      default: ".apk",
    },
    showUpload: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      accessToken: {},
      currentValue: this.value,
      loading: false,
      uploading: false,
      uploadToken: "",
      domain: "",
    };
  },
  computed: {
    placeholderActionUrl() {
      return "javascript:void(0)"; // Dummy URL to avoid actual requests
    },
  },
  methods: {
    init() {
      this.accessToken = {
        accessToken: this.getStore("accessToken"),
      };
    },
    async beforeUpload(file) {
      if (!this.validateFile(file)) {
        return false; // Prevent upload
      }
      const generateKey = (fileName) => {
        return `qmx/apk/back/${getCurrentDate()}${fileName}`;
      };
      const fileKey = generateKey(file.name);
      this.loading = true;
      this.uploading = true;

      try {
        const response = await getProof({ key: fileKey });
        this.uploadToken = response.result.uploadToken;
        this.domain = response.result.domain;

        this.uploadFile(file, fileKey);
      } catch (error) {
        this.loading = false;
        this.uploading = false;
        this.$Message.error("获取上传凭证失败: " + error.message);
      }

      return false; // Prevent default upload behavior
    },
    uploadFile(file, fileKey) {
      const observable = window.qiniu.upload(
        file,
        fileKey,
        this.uploadToken,
        {},
        { useCdnDomain: true }
      );

      observable.subscribe({
        next: (res) => {
          // Progress handling is removed
        },
        error: (err) => {
          this.loading = false;
          this.uploading = false;
          this.$Message.error("上传失败: " + err.message);
        },
        complete: (res) => {
          this.loading = false;
          this.uploading = false;
          const fileUrl = `${this.domain}/${res.key}`;
          this.currentValue = fileUrl;
          this.$emit("input", fileUrl);
          this.$emit("on-change", fileUrl);
        },
      });
    },
    validateFile(file) {
      console.log("File type:", file.type);
      console.log("File name:", file.name);

      // Validate file format
      const validFormats = this.accept
        .split(",")
        .map((format) => format.trim().replace(".", ""));
      const fileFormat = file.type.split("/")[1];
      const isFormatValid =
        validFormats.includes(fileFormat) ||
        validFormats.includes(fileFormat.replace(/;.*$/, ""));
      if (
        !isFormatValid &&
        file.type !== "application/vnd.android.package-archive"
      ) {
        this.handleFormatError(file);
        return false;
      }

      // Validate file size
      if (file.size / 1024 / 1024 > this.maxSize) {
        this.handleMaxSize(file);
        return false;
      }

      return true;
    },
    handleFormatError(file) {
      this.$Notice.warning({
        title: "不支持的文件格式",
        desc: `所选文件‘ ${file.name} ’格式不正确, 请选择 ${this.accept} 格式文件`,
      });
    },
    handleMaxSize(file) {
      this.$Notice.warning({
        title: "文件大小过大",
        desc: `所选文件‘ ${file.name} ’大小过大, 不得超过 ${this.maxSize}M.`,
      });
    },
    handleChange(v) {
      this.$emit("input", this.currentValue);
      this.$emit("on-change", this.currentValue);
    },
    getStore(key) {
      return localStorage.getItem(key);
    },
  },
  watch: {
    value(val) {
      this.currentValue = val;
    },
  },
  mounted() {
    this.init();
  },
};
</script>

<style scoped>
.upload-container {
  position: relative;
}

.upload-button {
  width: 100%;
}
</style>
