# tailwindcss-heti

为 [Tailwind CSS v4](https://tailwindcss.com/) 提供 [赫蹏（Heti）](https://github.com/sivan/heti) 中文排版样式的插件。赫蹏的 SCSS 样式被移植为 JS 样式树，因此可以通过 `@plugin` 一键接入、用 `@apply` 组合，并通过 `theme.heti` 覆盖或禁用任意选择器。

在线演示：[https://2017fighting.github.io/tailwindcss-heti/](https://2017fighting.github.io/tailwindcss-heti/)

## 特性

- Tailwind CSS v4 原生 `@plugin` 接入，无运行时样式依赖；
- 保留赫蹏的基础排版、修饰器、辅助类与 addon 样式；
- 支持 `@config` 的 `theme.heti` 定制与 `null` 禁用选择器；
- 暗色规则通过 `@variant dark` 书写，自动跟随 Tailwind 的暗色策略；
- 提供 `heti-h1:`、`heti-a:`、`heti-headings:` 等元素修饰器与 `not-heti` 豁免容器；
- 子路径 `tailwindcss-heti/addon` 提供中西医混排空格与标点挤压的增强脚本。

## 安装

```shell
npm install -D tailwindcss-heti
```

需要 Tailwind CSS v4。

## 快速开始

在 CSS 入口中加载插件：

```css
@import "tailwindcss";
@plugin "tailwindcss-heti";
```

在要应用排版的内容容器上添加 `heti` 类名：

```html
<article class="heti">
  <h1>我的世界观</h1>
  <p>有钱人的生活就是这么朴实无华，且枯燥。</p>
</article>
```

### `@apply`

```css
.article-copy {
  @apply heti heti-classic;
}
```

### 插件选项

```css
@plugin "tailwindcss-heti" {
  className: article;
  fonts: false;
}
```

- `className`：根类名，默认 `heti`。元素修饰器、修饰器与 `not-*` 类名都会随之变化（例如 `article-sans`、`not-article`）。
- `fonts`：是否输出赫蹏的本地 `@font-face` 声明，默认 `true`。

## 配置与覆盖

通过 `@config` 加载 JS 配置（这是 Tailwind CSS v4 支持的兼容方式），在 `theme.heti` 中按选择器覆盖样式。将选择器设为 `null` 可禁用该选择器的默认样式：

```css
@import "tailwindcss";
@plugin "tailwindcss-heti";
@config "./tailwind.config.js";
```

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      heti: {
        DEFAULT: {
          css: {
            h1: { fontSize: '2.25rem' },
            pre: null,
            p: { color: '#333' },
          },
        },
        sans: {
          css: {
            fontFamily: '"Noto Sans SC", sans-serif',
          },
        },
      },
    },
  },
}
```

自定义值会与默认样式深度合并，选择器内的 CSS-in-JS 写法与赫蹏默认样式一致。

## 暗色模式

插件中的暗色声明包在 `@variant dark` 中：

- 未配置自定义暗色变体时，跟随 Tailwind v4 默认的 `prefers-color-scheme: dark`；
- 配置了 `@custom-variant dark` 时，自动使用你的暗色选择器：

```css
@import "tailwindcss";
@plugin "tailwindcss-heti";
@custom-variant dark (&:where(.dark, .dark *));
```

## 修饰器

为与 Tailwind 习惯一致，所有含 `--` 的类名均改为单横线（见 [ADR 0001](./docs/adr/0001-single-dash-class-names.md)）。

| 类名 | 说明 |
| --- | --- |
| `heti-sans` / `heti-hei` | 无衬线字体（黑体） |
| `heti-serif` / `heti-song` | 衬线字体（宋体） |
| `heti-kai` | 楷体 |
| `heti-classic` | 传统字体：正文宋体、标题楷体、引用楷体、表头黑体 |
| `heti-vertical` | 竖排 |
| `heti-columns-1` `heti-columns-2` `heti-columns-3` `heti-columns-4` | 固定栏数分栏 |
| `heti-columns-16em` … `heti-columns-48em` | 指定栏宽分栏（步长 4em） |
| `heti-ancient` | 古文排版 |
| `heti-poetry` | 诗词排版 |
| `heti-annotation` | 行间注排版 |

例如：

```html
<article class="heti heti-classic">...</article>
<article class="heti heti-vertical">...</article>
```

## 辅助类

在 `heti` 容器内可用：

- 块级：`heti-meta`、`heti-verse`、`heti-large`、`heti-x-large`、`heti-small`、`heti-x-small`、`heti-list-latin`、`heti-list-han`、`heti-fn`
- 行内：`heti-hang`、`heti-em`、`heti-ruby-inline`
- 增强脚本输出：`heti-spacing-start`、`heti-spacing-end`、`heti-adjacent-half`、`heti-adjacent-quarter`，以及自定义元素 `heti-spacing`、`heti-adjacent`

## 元素修饰器与 `not-heti`

参考 Tailwind CSS Typography 的 `prose-*` 元素修饰器，可为容器内指定标签追加工具类：

```html
<article class="heti heti-h1:underline heti-a:text-blue-600 heti-headings:tracking-tight">
  <h1>标题</h1>
  <p>正文 <a href="#">链接</a></p>
</article>
```

可用修饰器包括 `heti-headings`、`heti-h1` … `heti-h6`、`heti-p`、`heti-a`、`heti-abbr`、`heti-address`、`heti-b`、`heti-blockquote`、`heti-caption`、`heti-cite`、`heti-code`、`heti-dd`、`heti-del`、`heti-dfn`、`heti-dl`、`heti-dt`、`heti-em`、`heti-figcaption`、`heti-figure`、`heti-hr`、`heti-i`、`heti-img`、`heti-ins`、`heti-li`、`heti-mark`、`heti-ol`、`heti-pre`、`heti-q`、`heti-rt`、`heti-ruby`、`heti-s`、`heti-small`、`heti-strong`、`heti-sub`、`heti-summary`、`heti-sup`、`heti-table`、`heti-tbody`、`heti-td`、`heti-th`、`heti-thead`、`heti-tr`、`heti-u`、`heti-ul`。

在容器内需要跳过赫蹏样式时，使用 `not-heti`：

```html
<article class="heti">
  <p>套用赫蹏样式的正文</p>
  <div class="not-heti">
    <p>这里的正文不会套用赫蹏样式</p>
  </div>
</article>
```

## 增强脚本（中西文混排与标点挤压）

插件包导出一个可选的浏览器增强脚本，来自赫蹏的 `heti-addon`：

```js
import { autoSpacing } from 'tailwindcss-heti/addon'

autoSpacing() // 默认查找 .heti
```

也可以使用 `Heti` 类：

```js
import { Heti } from 'tailwindcss-heti/addon'

new Heti('.heti').autoSpacing()
```

该脚本只负责 DOM 增强（添加 `heti-spacing` / `heti-adjacent` 等标记），对应样式已包含在插件中。

## 演示

```shell
npm install
npm run build:demo
```

然后打开 `demo/index.html` 查看效果。

## 与赫蹏上游的差异

- 仅支持 Tailwind CSS v4，手工维护 JS 样式树（见 [ADR 0002](./docs/adr/0002-tailwind-v4-and-manual-style-tree.md)）；
- 修饰器与辅助类改单横线命名；
- 暗色样式使用 `@variant dark` 而非固定媒体查询/属性选择器；
- 字体 `@font-face` 可通过 `fonts: false` 关闭。

术语表见 [GLOSSARY.md](./GLOSSARY.md)。

## License

MIT。赫蹏样式与 addon 代码来自 [sivan/heti](https://github.com/sivan/heti)（MIT License）。
