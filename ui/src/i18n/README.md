# 简体中文与英文

首次访问默认显示简体中文。侧栏版本号下方及登录页提供语言按钮，显示的是可切换到的语言。浏览器按站点在 localStorage 保存 `argo-workflows.ui.language`。切换时会重载当前 URL，编辑中的内容请先保存。

- 在展示位置调用 `tr('Workflows')`，英文原文同时用作回退值。中文词条集中在 `zh-CN.ts`。
- 动态参数用 `{}` 占位，按原顺序传入。保留资源名、YAML、日志、命令和后端错误原文。只翻译状态的显示文字，API 枚举和筛选值使用原值。
- `shared-labels-loader.js` 在 Webpack 构建阶段处理上游 argo-ui 固定版本的少量弹窗和空状态文案。更新公共组件依赖后请检查确认框、下拉框及错误提示。
- 在 ui 目录使用 `yarn install`、`yarn test --runInBand`、`yarn build`。原有界面测试使用英文偏好，独立的国际化测试检查默认值、回退和占位符。Playwright 的 language.spec.ts 检查中英文切换和刷新后的状态。
