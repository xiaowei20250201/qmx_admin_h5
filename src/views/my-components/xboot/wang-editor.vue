<template>
  <div>
    <div ref="editorContainer"></div>
    <div v-if="uploading" class="progress-container">
      <div :style="{ width: progress + '%' }" class="progress-bar"></div>
      <div style="color: #fff">
        上传中，请勿中断 {{ progress.toFixed(2) }}%
      </div>
    </div>
  </div>
</template>

<script>
// 请确保在 public/index.html 或主入口文件里引入 AWS SDK
import WangEditor from 'wangeditor'
import { getProof } from '@/api'
import { getCurrentDate } from '@/libs/util'

export default {
  name: 'WangEditorS3',
  props: {
    value: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      editor: null,
      uploading: false,
      progress: 0
    }
  },
  watch: {
    value(val) {
      if (this.editor && val !== this.editor.txt.html()) {
        this.editor.txt.html(val)
      }
    }
  },
  mounted() {
    this.initEditor()
  },
  beforeDestroy() {
    if (this.uploading) {
      console.warn('上传未完成，阻止销毁 editor')
      return
    }
    this.editor && this.editor.destroy()
  },
  methods: {
    async initEditor() {
      this.editor = new WangEditor(this.$refs.editorContainer)

      // 根据文件类型生成不同目录的 Key
      const generateKey = (file) => {
        const prefix = file.type.startsWith('video/') ? 'qmx/videos/back' : 'qmx/images/back'
        return `${prefix}/${getCurrentDate()}/${Date.now()}_${file.name}`
      }

      // 统一上传函数（图片、视频共用）
      const uploadToS3 = async (file, key, onProgress) => {
        if (!window.AWS) {
          this.$Message.error('AWS SDK 未加载')
          throw new Error('AWS SDK 未加载')
        }

        // 调用后端接口拿上传凭证
        const res = await getProof({ key })
        const { accessKey, secretKey, region, bucket, domain } = res.result

        // 配置 AWS SDK
        window.AWS.config.update({
          accessKeyId: accessKey,
          secretAccessKey: secretKey,
          region,
          httpOptions: { timeout: 300000 } // 5分钟超时
        })
        window.AWS.config.logger = console // 开启日志，调试用

        const s3 = new window.AWS.S3({ params: { Bucket: bucket }, region })

        const contentType = file.type || 'application/octet-stream'

        const params = {
          Bucket: bucket,
          Key: key,
          Body: file,
          ContentType: contentType
          // 不设置 ACL，避免权限问题
        }

        return new Promise((resolve, reject) => {
          const uploader = s3.upload(params, {
            partSize: 5 * 1024 * 1024, // 5MB 分片大小
            queueSize: 2 // 并发上传分片数
          })

          uploader.on('httpUploadProgress', evt => {
            const pct = Math.min((evt.loaded / evt.total) * 100, 100)
            onProgress(pct)
          })

          uploader.send((err, data) => {
            if (err) {
              console.error('❌ 上传失败', err)
              reject(err)
            } else {
              console.log('✅ 上传成功:', data)
              resolve(`${domain}/${key}`)
            }
          })
        })
      }

      // 图片上传处理
      this.editor.config.customUploadImg = async (files, insert) => {
        const file = files[0]
        if (!file) return

        const key = generateKey(file)
        this.uploading = true
        this.progress = 0

        try {
          const url = await uploadToS3(file, key, pct => {
            this.progress = pct
          })
          insert(url)
        } catch (err) {
          console.error('图片上传失败', err)
          this.$Message.error('图片上传失败')
        } finally {
          this.uploading = false
        }
      }

      // 视频上传处理
      this.editor.config.customUploadVideo = async (files, insert) => {
        const file = files[0]
        if (!file) return

        const key = generateKey(file)  // 这里改成传 file 对象
        this.uploading = true
        this.progress = 0

        try {
          const url = await uploadToS3(file, key, pct => {
            this.progress = pct
          })
          insert(url)
        } catch (err) {
          console.error('视频上传失败', err)
          this.$Message.error('视频上传失败')
        } finally {
          this.uploading = false
        }
      }

      // 编辑器其他配置
      this.editor.config.placeholder = '请输入内容…'
      this.editor.config.uploadImgShowBase64 = false
      this.editor.config.uploadImgMaxSize = 5 * 1024 * 1024
      this.editor.config.uploadImgTimeout = 60000
      this.editor.config.uploadImgAccept = ['jpg', 'jpeg', 'png', 'gif', 'webp']
      this.editor.config.height = 400
      this.editor.config.onchange = () => {
        this.$emit('input', this.editor.txt.html())
      }

      this.editor.create()
      this.editor.txt.html(this.value)
    }
  }
}
</script>

<style scoped>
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
