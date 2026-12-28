'use strict';

const anchor = require('markdown-it-anchor');

const defaultSlugify = (s) =>
  String(s)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-\u4e00-\u9fa5]/g, '');

const cfg = hexo.config.markdown_it_anchor_cjk || {};

hexo.extend.filter.register('markdown-it:renderer', (md) => {
  md.use(anchor, {
    level: cfg.level !== undefined ? cfg.level : 2,
    slugify: defaultSlugify,
    uniqueSlugStartIndex:
      cfg.uniqueSlugStartIndex !== undefined ? cfg.uniqueSlugStartIndex : 1,
  });
});