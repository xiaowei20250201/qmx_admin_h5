const CompressionPlugin = require("compression-webpack-plugin");
const path = require("path"); // 引入 path 模块以便使用 path.resolve

module.exports = {
  devServer: {
    host: "0.0.0.0",
    port: 9983,
    proxy: {
      "/xboot": {
        target: "https://manage.dev-qmx.com", // 请求本地 需要xboot后端项目
        ws: true,
      },
      "/foo": {
        target: "<other_url>",
      },
    },
  },
  // 打包时不生成.map文件 避免看到源码
  productionSourceMap: false,
  // 部署优化
  configureWebpack: {
    // GZIP压缩
    plugins: [
      new CompressionPlugin({
        test: /\.js$|\.html$|\.css/, // 匹配文件
        threshold: 10240, // 对超过10k文件压缩
      }),
    ],
    // 配置别名
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
        "@components": path.resolve(__dirname, "src/components"),
        "@views": path.resolve(__dirname, "src/views"),
        "@assets": path.resolve(__dirname, "src/assets"),
        "@store": path.resolve(__dirname, "src/store"),
        "@libs": path.resolve(__dirname, "src/libs"),
        // 你可以在这里添加更多的别名
      },
      extensions: [".js", ".vue", ".json"],
    },
  },
};
