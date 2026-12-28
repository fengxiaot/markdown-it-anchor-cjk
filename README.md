# markdown-it-anchor-cjk

A lightweight Hexo plugin that registers `markdown-it-anchor` with a CJK-friendly `slugify` function via `hexo-renderer-markdown-it`.

## Why?

When using `hexo-renderer-markdown-it` with themes that generate sidebar TOC links directly from raw heading text (e.g., `#中文`), the default `slugify` behavior in `markdown-it-anchor` may escape or alter CJK characters, causing anchor jumps to fail for non-ASCII headings.

Because `_config.yml` cannot pass JavaScript functions to plugins, this package registers `markdown-it-anchor` programmatically with a unified `slugify` rule that preserves CJK characters (`\u4e00-\u9fa5`), letters, numbers, underscores, and hyphens.

## Installation

Install directly from GitHub:

```bash
npm install github:fengxiaot/markdown-it-anchor-cjk
```