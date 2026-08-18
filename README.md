# Responsive Staggered Video Services Grid

一个使用 **HTML + CSS + 原生 JavaScript** 实现的响应式错位双列视频服务展示页面。

项目重点不是复杂动画，而是通过 **CSS Grid、错位布局、16:9 视频媒体、Hover 播放、`:has()` 联动状态和响应式断点**，实现一种简洁、现代、适合企业官网与作品展示页面的视觉结构。

桌面端采用左右双列错位排列，形成明显但克制的视觉节奏；平板与手机端自动恢复为单列布局，避免在窄屏设备上继续保留不必要的错位结构。

---

## 项目特点

- **响应式错位双列布局**：桌面端两列排列，偶数卡片整体向下错位。
- **移动端单列布局**：1024px 以下自动取消错位，保证阅读顺序自然。
- **统一 16:9 媒体比例**：电脑端、平板端和手机端均使用同一比例，方便长期维护素材。
- **5 个独立 MP4 视频**：`web01.mp4` ～ `web05.mp4`，每张卡片对应一个视频。
- **视频首帧作为封面**：不额外维护 `poster` 图片，视频第 0 帧即静态封面。
- **Hover 自动播放**：鼠标进入视频区域时播放，离开后暂停并回到第 0 秒。
- **无原生视频控制条**：不显示播放、音量、进度等控件，更适合作为视觉展示模块。
- **标题与媒体联动 Hover**：Hover 标题时媒体轻微浮起，Hover 媒体时标题同步变化。
- **轻量动效**：使用 `scale(1.015)`、阴影和自定义缓动曲线，避免过度动画。
- **无第三方依赖**：不使用 Swiper、GSAP、Lenis、jQuery 或构建工具。
- **兼顾可访问性**：包含语义化结构、`aria-label`、键盘焦点样式和 `prefers-reduced-motion`。

---

## 页面布局原理

这个效果看起来有些类似瀑布流，但本质并不是 Masonry。

桌面端使用标准 CSS Grid：

```css
grid-template-columns: repeat(2, minmax(0, 1fr));
```

然后让偶数卡片产生统一的纵向错位：

```css
.service-card:nth-child(even) {
  transform: translateY(var(--stagger-offset));
}
```

因此形成如下视觉节奏：

```text
左列                      右列

品牌与视觉
                          网站设计

UI / UX 设计
                          开发实现

设计系统
```

当屏幕宽度小于等于 `1024px` 时，Grid 自动切换为单列，同时取消偶数卡片的位移。

这种方案比 JavaScript 瀑布流更简单，也更适合内容数量相对稳定的企业服务、项目案例、能力介绍和作品集页面。

---

## 项目目录

```text
staggered-services-grid/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── images/
    ├── web01.mp4
    ├── web02.mp4
    ├── web03.mp4
    ├── web04.mp4
    └── web05.mp4
```

> 视频文件需要自行放入 `images/` 目录中。

---

## 视频素材建议

所有视频统一使用 **16:9** 比例。

推荐尺寸：

```text
1600 × 900
1280 × 720
1200 × 675
```

建议视频本身满足以下条件：

- MP4 格式；
- 建议使用浏览器兼容性较好的 H.264 编码；
- 视频尽量简短、循环自然；
- 第 0 帧直接设计成完整、可独立展示的静态画面；
- 不要让视频第一帧是黑屏、纯色过渡或尚未完成的动画状态；
- 页面已强制静音展示，因此不需要依赖声音表达核心内容；
- 在保证清晰度的前提下尽量压缩体积，避免 5 个视频同时加载造成明显带宽压力。

当前 HTML 使用：

```html
<video
  muted
  playsinline
  loop
  preload="auto"
  src="images/web01.mp4"
></video>
```

这里没有使用 `poster`。

视频加载完成后显示首帧，鼠标 Hover 时通过 JavaScript 调用 `video.play()`；鼠标离开后执行 `pause()` 并将 `currentTime` 重置为 `0`。

---

## 视频交互逻辑

`js/app.js` 只负责视频播放状态，不参与页面布局。

核心流程：

```text
页面加载
  ↓
读取视频
  ↓
loadeddata
  ↓
显示视频首帧
  ↓
鼠标进入媒体区域
  ↓
video.play()
  ↓
鼠标离开
  ↓
video.pause()
  ↓
currentTime = 0
```

页面切换到浏览器后台时，也会统一暂停所有视频。

对于不支持 Hover 的触摸设备，页面不会强制执行 Hover 播放逻辑，因此手机端会保持稳定的静态首帧展示。

---

## 核心 CSS 知识点

### 1. CSS Grid

桌面端使用双列 Grid：

```css
.services-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
```

### 2. 错位布局

```css
.service-card:nth-child(even) {
  transform: translateY(var(--stagger-offset));
}
```

`--stagger-offset` 统一控制右侧列下移距离，后期不需要逐个修改卡片。

### 3. 条件式底部补偿

如果最后一张卡片刚好位于右侧列，会因为错位而占用更多视觉高度。

项目使用 `:has()` 自动判断最后一项是否为偶数项：

```css
.services-grid:has(> .service-card:nth-child(even):last-child) {
  padding-bottom: calc(var(--stagger-offset) + 8px);
}
```

这样：

- 5、7、9 张卡片时，不增加多余底部空间；
- 6、8、10 张卡片时，自动给右侧最后一项预留空间。

### 4. 统一媒体比例

```css
.service-card__media {
  aspect-ratio: 16 / 9;
  overflow: hidden;
}
```

```css
.service-card__media video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

因此后期更换素材时，只需要保持 16:9 即可。

### 5. Hover 联动

项目使用现代 CSS `:has()`，让标题与视频区域形成一个完整交互组件：

```text
Hover 标题
→ 标题状态变化
→ 视频区域轻微浮起

Hover 视频
→ 视频区域轻微浮起
→ 对应标题同步变化
```

### 6. 设备能力判断

Hover 动效只在真正具备鼠标 Hover 能力的设备上启用：

```css
@media (hover: hover) and (pointer: fine) {
  /* hover effects */
}
```

这样可以避免手机和平板触摸操作出现错误 Hover 状态。

### 7. Reduced Motion

项目支持：

```css
@media (prefers-reduced-motion: reduce)
```

JavaScript 也会检测该设置，在用户希望减少动画时停止 Hover 视频自动播放。

---

## 主要 CSS 变量

常用参数集中在 `css/style.css` 顶部：

```css
:root {
  --page-max: 1320px;
  --page-pad: 64px;
  --grid-gap: 68px;
  --row-gap: 96px;
  --stagger-offset: 250px;
}
```

如果以后需要快速修改整体布局，优先调整这些变量。

| 变量 | 作用 |
|---|---|
| `--page-max` | 页面主体最大宽度 |
| `--page-pad` | 桌面端左右安全间距 |
| `--grid-gap` | 两列之间的横向距离 |
| `--row-gap` | Grid 行之间的纵向距离 |
| `--stagger-offset` | 右侧列向下错位距离 |

这种集中式参数设计比在多个选择器里反复修改固定数值更容易长期维护。

---

## 如何修改内容

### 修改标题和说明

直接编辑 `index.html`：

```html
<h2 class="service-card__title">
  <a href="#">网站设计</a>
</h2>

<p class="service-card__desc">
  这里填写服务说明。
</p>
```

### 修改链接

标题和视频区域都已经预留链接，只需要把：

```html
href="#"
```

替换成真实页面地址即可。

### 修改标签

```html
<ul class="tag-list">
  <li>企业官网</li>
  <li>落地页</li>
  <li>产品网站</li>
</ul>
```

可以自由增加或删除标签，无需修改 JavaScript。

### 更换视频

只需要替换：

```text
images/web01.mp4
```

等对应文件即可。

如果文件名保持不变，HTML、CSS 和 JavaScript 都无需修改。

---

## 如何增加新的服务卡片

复制一个完整的：

```html
<article class="service-card service-card--linked">
  ...
</article>
```

然后修改：

- 标题；
- 标题链接；
- 简介；
- 视频文件；
- 视频链接；
- 标签。

CSS 会自动完成左右排列与错位处理。

如果新增第 6 张卡片，由于第 6 项位于右列，`:has()` 会自动增加必要的底部空间，不需要再单独调整 CTA 的位置。

---

## 响应式策略

### 大于 1024px

- 双列布局；
- 右侧列错位；
- Hover 视频播放；
- 标题与媒体联动；
- CTA 位于右侧列下方。

### 768px ～ 1024px

- 单列布局；
- 取消错位；
- 内容宽度收窄；
- CTA 改为整行宽度。

### 小于 768px

- 单列布局；
- 缩小标题、标签和间距；
- 保留 16:9 视频比例；
- 不依赖 Hover 交互；
- 页面保持独立的移动端留白与阅读节奏。

---

## 浏览器兼容性

项目面向现代浏览器，主要使用：

- CSS Grid；
- `aspect-ratio`；
- `object-fit`；
- `:has()`；
- `matchMedia()`；
- HTML5 Video API。

推荐在近期版本的 Chrome、Edge、Firefox 和 Safari 中使用。

如果项目必须兼容非常旧的浏览器，需要额外为 `:has()` 和部分现代 CSS 能力准备降级方案。

---

## 性能注意事项

当前 5 个视频均使用：

```html
preload="auto"
```

这样做的优势是首帧可以较快出现，Hover 播放也更加及时；代价是页面首次访问可能需要加载较多视频数据。

因此实际项目中建议优先优化视频，而不是继续增加 JavaScript：

- 缩短视频时长；
- 控制码率；
- 删除无意义的音轨；
- 合理压缩分辨率；
- 避免把几十 MB 的原始视频直接上传到网页。

如果未来页面视频数量明显增加，可以进一步研究 `IntersectionObserver + preload="metadata"` 或按需加载方案，但当前 5 个视频的场景没有必要过早增加复杂度。

---

## 适用场景

这个布局适合用于：

- 企业官网服务展示；
- 设计公司 / 建站公司官网；
- Digital Agency 官网；
- 品牌能力介绍；
- 项目案例展示；
- 产品能力矩阵；
- 个人作品集；
- 创意工作室官网；
- 技术服务与解决方案页面。

---

## 后期扩展方向

在保持当前架构简单的前提下，可以继续扩展：

1. 将标题和视频链接接入真实详情页；
2. 使用真实项目短视频替换演示素材；
3. 增加视频 WebM 版本，进一步研究不同浏览器的视频加载策略；
4. 增加 Intersection Observer，实现进入视口后再加载视频；
5. 将卡片数据接入 CMS、WordPress 或静态数据源；
6. 把当前模块封装为可复用的 WordPress 区块或主题组件；
7. 增加不同错位距离、列宽比例或媒体比例的独立实验版本。

不建议为了增加功能而直接引入大型动画库。当前项目最大的价值就在于：**使用少量、清晰、可维护的原生代码完成具有明显设计感的响应式页面。**

---

## 项目维护原则

这个项目建议长期保持以下维护方式：

- **HTML 管内容**：标题、描述、链接、标签、视频路径；
- **CSS 管布局与视觉**：响应式、错位距离、间距、Hover 效果；
- **JavaScript 只管视频行为**：播放、暂停、复位；
- 尽量不要把内容数据写进 JavaScript；
- 不需要 npm；
- 不需要构建工具；
- 不需要第三方 UI 框架；
- 不需要为了简单页面引入复杂依赖。

这种职责划分可以让后期修改时快速判断“应该改哪个文件”，降低维护成本。

---

## 本地预览

直接双击：

```text
index.html
```

即可在浏览器中查看页面。

如果浏览器或本地环境对视频加载存在限制，也可以通过任意本地 HTTP Server 预览，例如 VS Code Live Server。

---

## GitHub Pages

该项目是纯静态前端项目，可以直接部署到 GitHub Pages。

上传仓库后，在 GitHub Pages 中选择仓库默认分支作为发布源即可。

需要注意：5 个 MP4 文件也会进入仓库，因此正式发布前建议先压缩视频体积，避免仓库和页面资源过大。

---

## 学习价值

这个项目虽然代码量不大，但集中覆盖了多个非常实用的现代前端知识点：

```text
CSS Grid
+ Responsive Layout
+ Staggered Layout
+ :has()
+ nth-child()
+ aspect-ratio
+ object-fit
+ Hover Capability Query
+ prefers-reduced-motion
+ HTML5 Video API
+ matchMedia()
+ Semantic HTML
+ Accessible Focus State
```

它非常适合作为一个独立的前端布局实验保存，后续也可以直接抽取到其他企业网站或作品展示项目中复用。

---

## License

本项目建议用于前端布局研究、学习和二次开发。

如果用于正式网站，请确保所使用的视频、字体、图片、品牌内容和其他素材拥有合法授权。