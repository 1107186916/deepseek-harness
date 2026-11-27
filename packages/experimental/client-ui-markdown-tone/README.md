---
description: "Semantic accent colors for assistant Markdown in the Web client."
kind: "package-bundle"
---

# @deepseek-ai/dsh-client-ui-markdown-tone

English | [中文](README.zh.md)

## Summary

Colors assistant Markdown by information role. Headings, list markers, links, and inline code carry the accent; emphasis, block quotes, and table headers use secondary text; body text keeps the primary label. The plugin adds one stylesheet and registers no slot, service, setting, or model input, so removing it restores the stock rendering exactly.

## Table of Contents

- [Use this package](#use-this-package)
- [Understand the implementation](#understand-the-implementation)
- [Further Exploration](#further-exploration)
- [Model Experience](#model-experience)
- [Known Limitations and Deferred Work](#known-limitations-and-deferred-work)
- [Dev Note](#dev-note)

-----

<a id="use-this-package"></a>
## Use this package

Mount it in a Web client composition that already includes `@deepseek-ai/dsh-client-ui-chat`. It has no configuration fields and needs no service injection.

This package is also an installable bundle: `dsh plugin --profile <name> add @deepseek-ai/dsh-client-ui-markdown-tone` mounts the row below in that profile, and a plugin market index can list the same package for guided installation.

### When to choose it

Choose it when long answers need a readable visual hierarchy between structure and prose. The stock Web client already colors links, code blocks, and diffs; this plugin adds the remaining Markdown roles. Do not add it when a transcript should stay monochrome or when reasoning text must keep its own muted palette: the plugin deliberately leaves reasoning, tool rows, and other Markdown surfaces untouched.

### Minimal configuration

```yaml
- id: markdown-tone
  name: '@deepseek-ai/dsh-client-ui-markdown-tone'
```

-----

<a id="understand-the-implementation"></a>
## Understand the implementation

`AssistantMarkdown` wraps each assistant text block in `data-markdown-surface="assistant"`. The package's stylesheet targets that attribute and every value is a `--dsw-alias-*` theme token, so light, dark, and third-party themes follow without extra overrides.

| File | Responsibility |
| --- | --- |
| `src/client/index.ts` | Browser entry that imports the stylesheet and registers nothing else |
| `src/client/markdown-tone.css` | Semantic color rules scoped to the assistant surface hook |

The selectors step through `> div` to outrank the Markdown primitive's own rules regardless of which stylesheet the module loader installs first. Compact reasoning Markdown sits outside the surface hook, so its muted typography is unchanged.

-----

<a id="further-exploration"></a>
## Further Exploration

- [`@deepseek-ai/dsh-client-ui-primitives`](../../client/ui-primitives/README.md) — the Markdown renderer and its structural CSS.
- [`@deepseek-ai/dsh-client-ui-theme`](../../client/ui-theme/README.md) — the `--dsw-alias-*` token directory.
- [`@deepseek-ai/dsh-client-ui-chat`](../../client/ui-chat/README.md) — the assistant flow that emits the surface hook.

-----

<a id="model-experience"></a>
## Model Experience

None, as the stylesheet only colors rendered assistant Markdown and registers no tool, prompt section, Session event, or model input.

#### KV Cache effect

No effect.

## Known Limitations and Deferred Work

<a id="known-limitations-and-deferred-work"></a>

- **Not mounted by the default product.** The Web bundle refuses experimental packages by rule; add the row above to a profile or bundle to enable it.
- **One fixed palette.** There is no per-theme tuning or user setting; disable the plugin by removing its row.
- **Assistant text only.** Reasoning, tool output, system-prompt previews, and plugin detail documents keep their own presentation.
- **Stylesheet scope is an attribute contract.** Renaming `data-markdown-surface` in `ui-chat` silently disables the colors; the component test pins the hook.

<a id="dev-note"></a>
### Dev Note

<details>
<summary>Working context for maintainers — click to expand</summary>

The surface attribute sits on a wrapper `div` instead of `MarkdownText`'s root so the plugin can separate assistant prose from compact reasoning Markdown without changing the primitive's props. The stylesheet steps through `> div` for the same reason: its rules must outrank the primitive's own rules whatever order the module loader installs the sheets in.

</details>
