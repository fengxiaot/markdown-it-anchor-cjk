# markdown-it-anchor-cjk

A standard `markdown-it` plugin that wraps `markdown-it-anchor` with a CJK-preserving `slugify` function.

## Why?

When using `hexo-renderer-markdown-it` (or other `markdown-it` setups) with themes that generate TOC links directly from raw heading text (e.g. `#中文`), default `slugify` rules may escape or strip CJK characters, breaking anchor jumps for non-ASCII headings.

This plugin exports a standard `(md, opts)` function so it can be added directly to `markdown.plugins` in Hexo's `_config.yml` (or used anywhere with `md.use(...)`) while preserving CJK characters (`\u4e00-\u9fa5`), letters, numbers, underscores, and hyphens.

## Installation

Install directly from GitHub:

```bash
npm install github:fengxiaot/markdown-it-anchor-cjk