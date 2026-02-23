<template>
  <div class="upload-thumb">
    <vuedraggable
      :list="uploadList"
      :disabled="!draggable || !multiple"
      :animation="200"
      class="list-group"
      ghost-class="thumb-ghost"
      @end="onEnd"
    >
      <div
        class="upload-list"
        :style="{
          width: `calc(${width} + 2px)`,
          height: `calc(${height} + 2px)`,
          lineHeight: height,
        }"
        v-for="(item, index) in uploadList"
        :key="index"
      >
        <div v-if="item.status === 'finished'">
          <img :src="item.url" :style="{ height: height }" />
          <div class="upload-list-cover">
            <Icon
              type="ios-eye-outline"
              @click="handleView(item.url, index)"
            ></Icon>
            <Icon
              type="ios-trash-outline"
              @click="handleRemove(item)"
              v-show="!preview"
            ></Icon>
          </div>
        </div>
        <div v-else>
          <Progress
            v-if="item.showProgress"
            :percent="item.percentage"
            hide-info
          ></Progress>
        </div>
      </div>
    </vuedraggable>
    <Upload
      ref="upload"
      :multiple="multiple"
      :show-upload-list="false"
      :before-upload="handleBeforeUpload"
      :accept="accept"
      :max-size="maxSize * 1024"
      :on-format-error="handleFormatError"
      :on-exceeded-size="handleMaxSize"
      :action="dummyActionUrl"
      type="drag"
      class="upload-btn"
      :style="{ width: width }"
      v-show="!preview"
    >
      <div
        class="upload-camera"
        :style="{ width: width, height: height, lineHeight: height }"
      >
        <Icon type="md-camera" size="20"></Icon>
      </div>
    </Upload>
  </div>
</template>

<script>
import vuedraggable from "vuedraggable";
import { getProof } from "@/api";
import {getCurrentDate, viewImage} from "@/libs/util";

export default {
  name: "uploadPicThumb",
  components: {
    vuedraggable,
  },
  props: {
    value: {
      type: null,
    },
    preview: {
      type: Boolean,
      default: false,
    },
    draggable: {
      type: Boolean,
      default: true,
    },
    multiple: {
      type: Boolean,
      default: false,
    },
    maxSize: {
      type: Number,
      default: 5,
    },
    limit: {
      type: Number,
      default: 10,
    },
    width: {
      type: String,
      default: "60px",
    },
    height: {
      type: String,
      default: "60px",
    },
    accept: {
      type: String,
      default: ".jpg, .jpeg, .png, .gif, .webp",
    },
    uploadFileUrl: {
      type: String,
      default: "", // Ensure this is set correctly
    },
  },
  computed: {
    format() {
      if (this.accept) {
        let format = [];
        this.accept.split(",").forEach((e) => {
          format.push(e.replace(".", "").replace(" ", ""));
        });
        return format;
      } else {
        return [];
      }
    },
    dummyActionUrl() {
      return "about:blank"; // Dummy URL to satisfy the required prop
    },
  },
  data() {
    return {
      uploadToken: "",
      domain: "",
      uploading: false,
      progress: 0,
      accessToken: {},
      uploadList: [],
    };
  },
  methods: {
    onEnd() {
      this.returnValue();
    },
    init() {
      this.setData(this.value);
      this.accessToken = {
        accessToken: this.getStore("accessToken"),
      };
    },
    handleView(v, i) {
      viewImage(v)
    },
    handleRemove(file) {
      const uploadList = this.uploadList;
      this.uploadList.splice(uploadList.indexOf(file), 1);
      this.returnValue();
    },
    handleBeforeUpload(file) {
      if (this.multiple && this.uploadList.length >= this.limit) {
        this.$Message.warning("最多只能上传" + this.limit + "张图片");
        return false;
      }
      if (file.size / 1024 / 1024 > this.maxSize) {
        this.handleMaxSize(file);
        return false;
      }
      if (!this.format.includes(file.type.split("/")[1])) {
        this.handleFormatError(file);
        return false;
      }

      // Start custom upload process
      this.uploadFile(file);
      return false; // Prevent default upload behavior
    },
    async uploadFile(file) {
      const timestamp = Date.now();
      const generateKey = (fileName) => {
        return `qmx/images/back/${getCurrentDate()}/${timestamp}_${fileName}`;
      };

      // 先创建一个占位项（显示进度条）
      const placeholder = {
        file,
        url: "",
        status: "uploading",
        showProgress: true,
        percentage: 0,
      };
      if (!this.multiple) this.uploadList = [];
      this.uploadList.push(placeholder);

      try {
        const key = generateKey(file.name)
        const response = await getProof({ key: key });
        const result = response.result;
        const { accessKey, secretKey, region, bucket, domain } = result;

        // 配置 AWS SDK
        AWS.config.update({
          accessKeyId: accessKey,
          secretAccessKey: secretKey,
          region: region,
        });

        const s3 = new AWS.S3({ params: { Bucket: bucket }, region });

        const params = {
          Bucket: bucket,        // 桶名，大小写敏感，确认和 S3 控制台完全一致
          Key: key,              // 文件路径和文件名，建议不含空格或特殊字符
          Body: file,            // 上传文件的二进制或 Blob
          ContentType: file.type,// 文件的 mime 类型，确保正确，比如 'image/jpeg'
          // ACL: 'public-read',    // 权限，公开读，允许访问
        };

        const upload = s3.upload(params);

        upload.on("httpUploadProgress", (evt) => {
          const percent = Math.min((evt.loaded / evt.total) * 100, 100);
          placeholder.percentage = percent;
        });

        upload.send((err, data) => {
          if (err) {
            console.error("上传失败:", err);
            this.$Message.error("上传失败: " + err.message);
            placeholder.status = "error";
            placeholder.showProgress = false;
            return;
          }

          // 成功后更新占位图
          placeholder.status = "finished";
          placeholder.url = `${domain}/${key}`;
          placeholder.showProgress = false;

          this.returnValue();
        });
      } catch (error) {
        console.error("获取上传配置失败:", error);
        this.$Message.error("上传失败: " + error.message);
        placeholder.status = "error";
        placeholder.showProgress = false;
      }
    },
    handleFormatError(file) {
      this.$Notice.warning({
        title: "不支持的文件格式",
        desc:
          "所选文件‘ " +
          file.name +
          " ’格式不正确, 请选择 " +
          this.accept +
          " 图片格式文件",
      });
    },
    handleMaxSize(file) {
      this.$Notice.warning({
        title: "文件大小过大",
        desc:
          "所选文件‘ " +
          file.name +
          " ’大小过大, 不得超过 " +
          this.maxSize +
          "M.",
      });
    },
    returnValue() {
      if (!this.uploadList || this.uploadList.length < 1) {
        if (!this.multiple) {
          this.$emit("input", "");
          this.$emit("on-change", "");
        } else {
          this.$emit("input", []);
          this.$emit("on-change", []);
        }
        return;
      }
      if (!this.multiple) {
        // Single image
        let v = this.uploadList[0].url;
        this.$emit("input", v);
        this.$emit("on-change", v);
      } else {
        let v = [];
        this.uploadList.forEach((e) => {
          v.push(e.url);
        });
        this.$emit("input", v);
        this.$emit("on-change", v);
      }
    },
    setData(v) {
      if (typeof v == "string") {
        // Single image
        if (this.multiple) {
          this.$Message.warning("多张上传仅支持传入数组数据类型");
          return;
        }
        if (!v) {
          return;
        }
        this.uploadList = [];
        let item = {
          url: v,
          status: "finished",
        };
        this.uploadList.push(item);
        this.$emit("on-change", v);
      } else if (typeof v == "object") {
        // Multiple images
        if (!this.multiple) {
          this.$Message.warning("单张上传仅支持传入字符串数据类型");
          return;
        }
        this.uploadList = [];
        if (v.length > this.limit) {
          for (let i = 0; i < this.limit; i++) {
            this.uploadList.push({
              url: v[i],
              status: "finished",
            });
          }
          this.$emit("on-change", v);
        }
      }
    },
    getStore(key) {
      // Dummy method to get store value
      // Implement this based on your actual store logic
      return localStorage.getItem(key);
    },
  },
  watch: {
    value(val) {
      this.setData(val);
    },
  },
  mounted() {
    this.init();
  },
};
</script>

<style lang="less">
.upload-thumb {
  display: flex;
  align-items: center;
  flex-wrap: wrap;

  .upload-list {
    display: inline-block;
    text-align: center;
    border: 1px solid transparent;
    border-radius: 4px;
    overflow: hidden;
    background: #fff;
    position: relative;
    box-shadow: 0 1px 1px rgba(0, 0, 0, 0.2);
    margin-right: 8px;
  }

  .upload-list img {
    object-fit: cover;
  }

  .upload-btn {
    display: inline-block;
  }

  .upload-list-cover {
    display: none;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.6);
  }

  .upload-list:hover .upload-list-cover {
    display: block;
  }

  .upload-list-cover i {
    color: #fff;
    font-size: 20px;
    cursor: pointer;
    margin: 0 2px;
  }

  .list-group {
    display: flex;
  }

  .thumb-ghost {
    opacity: 0.5;
    background: #c8ebfb;
  }
}

.progress-container {
  width: 100%;
  background-color: #2e2b2b;
  border-top: 1px solid #ddd;
  padding: 5px;
  box-shadow: 0 -2px 4px rgba(239, 208, 208, 0.1);
}

.progress-bar {
  height: 6px;
  background-color: #66ea6b;
  width: 0;
  transition: width 0.4s ease;
  border-radius: 5px;
}
</style>
