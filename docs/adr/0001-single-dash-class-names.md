# 修饰器类名改用单横线

赫蹏上游以双横线命名修饰器（如 `.heti--sans`、`.heti--columns-2`）。本项目决定把所有含双横线的类改为单横线（`.heti-sans`、`.heti-columns-2`、`.heti-ruby-inline` 等），使修饰器与 Tailwind 的 `class-modifier` 习惯以及 Tailwind CSS Typography 的 `prose-*` 命名保持一致。代价是已有直接引用赫蹏 CSS 类名的 HTML 不能原样替换，必须同步改名。

## Considered Options

- 沿用双横线：可直接替换上游样式，但与 Tailwind 类名习惯不一致。
- 可配置分隔符：两种都能用，但增加 API 面积和文档负担。
