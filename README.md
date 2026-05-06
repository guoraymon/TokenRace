# TokenRace

Coding Plan 测速工具 — 多提供商并行，同提供商串行。

## 功能

- 多提供商并行测速，同一提供商内模型串行测试
- 实时输出：逐项展示结果，无需等待全部完成
- 流式 / 非流式响应自动识别，兼容推理模型（reasoning）
- 模型级勾选，按需测试
- 预设模板下拉菜单，支持单独添加或全部添加
- 结果排序、导出（JSON / CSV / Markdown）
- 数据持久化到 localStorage

## 指标说明

| 指标 | 说明 |
|------|------|
| TTFB | Time To First Byte，首字节响应时间（秒） |
| TPS | Tokens Per Second，每秒生成的 Token 数 |
| 总耗时 | 完整请求耗时（秒） |
| Tokens | 模型输出的 Token 总数 |

## 使用

直接打开 `index.html` 即可（需通过 HTTP 服务访问，或使用支持 file:// 的浏览器）。

```bash
# 本地起一个简单服务
python -m http.server 8080
# 或
npx serve .
```

然后在页面中：

1. 点击「预设模板」选择要测试的提供商，或手动「添加提供商」
2. 填写 API Key（代理地址可选）
3. 勾选要测试的模型
4. 点击「开始测速」

## 预设提供商

编辑 `presets.js` 即可增删预设配置：

```js
const PRESETS = [
  {
    name: "Provider Name",
    baseUrl: "https://api.example.com/v1",
    models: ["model-a", "model-b"]
  },
  // ...
];
```

当前预设：智谱、智谱 Coding、小米 MiMo、OpenRouter。

## 文件结构

```
├── index.html      # 单文件应用（HTML + CSS + JS）
├── presets.js      # 预设提供商配置
└── README.md
```

## 兼容性

- 支持标准 OpenAI 兼容 API（`/chat/completions`，SSE 流式）
- 自动降级处理非流式响应
- 兼容 `reasoning` 和 `reasoning_content` 两种推理字段
