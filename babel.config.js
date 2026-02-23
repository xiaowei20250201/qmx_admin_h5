module.exports = {
  presets: [
    [
      "@babel/preset-env",
      {
        useBuiltIns: "entry", // 或 'usage'，根据需求选择
        corejs: 3, // 使用 core-js@3
      },
    ],
  ],
  plugins: [
    // 你的 Babel 插件
  ],
};
