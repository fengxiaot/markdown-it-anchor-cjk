'use strict';

const anchor = require('markdown-it-anchor');

const defaultSlugify = (s) =>
  String(s)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-\u4e00-\u9fa5]/g, '');

module.exports = function markdownItAnchorCjk(md, opts = {}) {
  const options = {
    level: opts.level !== undefined ? opts.level : 2,
    slugify: typeof opts.slugify === 'function' ? opts.slugify : defaultSlugify,
    uniqueSlugStartIndex:
      opts.uniqueSlugStartIndex !== undefined ? opts.uniqueSlugStartIndex : 1,
  };

  md.use(anchor, options);
};