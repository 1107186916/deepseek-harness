---
description: "为 Web 客户端的助手 Markdown 提供按语义区分的强调色。"
kind: "package-bundle"
---

# @deepseek-ai/dsh-client-ui-markdown-tone

[English](README.md) | 中文

## 概述

按信息角色为助手 Markdown 上色：标题、列表标记、链接和行内代码使用强调色；强调文本、引用和表头使用次级文本色；正文保持主文本色。本包只增加一份样式表，不注册槽位、服务、设置或模型输入，移除后立即恢复原有渲染。

## 目录

- [使用本包](#use-this-package)
- [理解实现](#understand-the-implementation)
- [进一步探索](#further-exploration)
- [模型体验](#model-experience)
- [已知限制与延期工作](#known-limitations-and-deferred-work)
- [开发备注](#dev-note)

-----

<a id="use-this-package"></a>
## 使用本包

挂到已经包含 `@deepseek-ai/dsh-client-ui-chat` 的 Web 客户端组合里。它没有配置字段，也不需要注入服务。

本包同时也是可安装组合包：`dsh plugin --profile <name> add @deepseek-ai/dsh-client-ui-markdown-tone` 会在该 profile 中挂载下面的行，插件市场索引也可以列出同一个包以引导安装。

### 何时选择它

需要让长回答在结构与正文之间形成清晰的视觉层次时选它。现有 Web 客户端已经给链接、代码块和 diff 上色，本插件补齐其余 Markdown 角色。希望对话保持单色，或要求思考内容维持自身弱化配色时不要使用：插件刻意不修改思考内容、工具行和其他 Markdown 表面。

### 最小配置

```yaml
- id: markdown-tone
  name: '@deepseek-ai/dsh-client-ui-markdown-tone'
```

-----

<a id="understand-the-implementation"></a>
## 理解实现

`AssistantMarkdown` 把每个助手文本块包在 `data-markdown-surface="assistant"` 中。本包的样式表以该属性为作用域，所有颜色值都是 `--dsw-alias-*` 主题 token，因此浅色、深色和第三方主题无需额外覆盖即可生效。

| 文件 | 职责 |
| --- | --- |
| `src/client/index.ts` | 浏览器入口：导入样式表，不注册其他内容 |
| `src/client/markdown-tone.css` | 限定在助手表面钩子上的语义配色规则 |

选择器经过 `> div` 提高优先级，因此无论模块加载器先安装哪份样式表，都能压过 Markdown 原语自身的规则。紧凑排版的思考内容不在该表面钩子内，弱化配色保持不变。

-----

<a id="further-exploration"></a>
## 进一步探索

- [`@deepseek-ai/dsh-client-ui-primitives`](../../client/ui-primitives/README.zh.md) — Markdown 渲染器及其结构样式。
- [`@deepseek-ai/dsh-client-ui-theme`](../../client/ui-theme/README.zh.md) — `--dsw-alias-*` token 目录。
- [`@deepseek-ai/dsh-client-ui-chat`](../../client/ui-chat/README.zh.md) — 发出表面钩子的助手流程。

-----

<a id="model-experience"></a>
## 模型体验

无，本包只给已渲染的助手 Markdown 上色，不注册工具、提示词段落、Session 事件或模型输入。

#### KV Cache 影响

没有影响。

## 已知限制与延期工作

<a id="known-limitations-and-deferred-work"></a>

- **默认产品不挂载。** Web 包按规则拒绝引用 experimental 包；在 profile 或 bundle 中加入上面的行即可启用。
- **配色固定。** 没有按主题调参或用户设置；移除该行即关闭。
- **只作用于助手正文。** 思考内容、工具输出、系统提示词预览和插件详情文档保持各自的表现。
- **样式作用域依赖属性约定。** 若 `ui-chat` 重命名 `data-markdown-surface`，配色会静默失效；组件测试固定了该钩子。

<a id="dev-note"></a>
### 开发备注

<details>
<summary>供维护者参考的上下文，点击展开</summary>

表面属性挂在外层 `div` 而不是 `MarkdownText` 的根节点，这样插件无需改动原语的 props 就能区分助手正文与紧凑排版的思考内容。样式表同样经过 `> div` 提升优先级：无论模块加载器以何种顺序安装样式表，规则都要压过原语自身的规则。

</details>
