# DMP 首页

饥荒管理平台（DMP）的官网首页。React + Vite + Tailwind CSS 构建，Paper Shaders 作为版面的一部分，而不是只在 Hero 里做一张背景图。

## 开发

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # 类型检查 + 产物输出到 dist/
pnpm preview    # 本地预览构建产物
```

`dist/` 是纯静态文件，可直接部署到任意静态托管或 Nginx 根目录。

## 技术栈

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4（`@tailwindcss/vite`）
- `@paper-design/shaders-react`
- Lucide 图标

## 页面结构

1. **固定导航**：透明浮在 Hero 上，滚动后变成玻璃条，并用 IntersectionObserver 高亮当前区块；移动端全屏抽屉
2. **Hero**：全屏 `MeshGradient` + 右侧会浮动的手绘 SVG（浮空小岛、服务器、树与营火）
3. **能力场景**：桌面端粘性滚动，滚动切换 6 个能力；背景 `MeshGradient` 随手势缩放旋转，右侧样本卡使用随明暗主题切换的 SVG 界面示意，每一步对应一个功能场景
4. **云账号**：全宽 `SmokeRing` 光环背景 + 随主题切换的同步状态卡
5. **开源**：随主题切换的面板 + 大面积 `Dithering`，MIT 与三个仓库列表
6. **在线预览**：`Swirl` 背景 + 浏览器窗口，直接打开 demo
7. **收尾 CTA**：`GrainGradient` 背景 + 文档入口
8. **页脚**：导航、赞助商、版权

## Paper Shaders 使用位置

| 组件 | 位置 | 桌面 | 移动端 |
| --- | --- | --- | --- |
| `MeshGradient` | Hero | ✓ | ✓ |
| `MeshGradient` | 能力场景背景 | ✓ | ✓ |
| `SmokeRing` | 云账号 | ✓ | CSS 光环兜底 |
| `Dithering` | 开源面板 | ✓ | ✓ |
| `Swirl` | 在线预览 | ✓ | CSS 渐变兜底 |
| `GrainGradient` | 收尾 CTA | ✓ | ✓ |

桌面端 6 个画布，移动端 3 个。所有 shader 都有 CSS 渐变兜底，WebGL2 不可用时自动不挂载。

## 主题

- 明亮 / 黑暗 / 跟随系统三态
- 默认跟随系统；选择写入 `localStorage` 的 `dmp-theme-mode`
- `index.html` 内联脚本在首帧前解析主题，避免闪烁
- 每个 shader 都有独立的明暗配色
- 云账号同步卡、开源面板会跟随主题：明亮模式白底，黑暗模式深色底
- Hero 的浮空 SVG 也使用同一套主题变量，岛屿、卡片、树木、火光都有明暗两套颜色

## 性能与可访问性

- shader 统一限制 `maxPixelCount`，移动端更低
- `prefers-reduced-motion` 下 shader 速度归零，滚动与入场动画停止
- WebGL2 检测通过后才挂载 shader
- 键盘可操作：主题切换、移动端菜单、复制安装命令都有可读标签
- 粘性能力场景在移动端退化为普通纵向列表
- 对比度：正文、次要文字、按钮均按 WCAG AA 调整

## 素材与链接

- Logo、控制面板插画：`dst-management-platform-docs` 公开资源
- 赞助商 Logo：`dst-management-platform-dmp` 原有素材
- 所有外链集中在 `src/content.ts`

常用地址：

- 文档：https://docs.miraclesses.top
- 云账号：https://dmp-cloud.miraclesses.top
- 在线演示：https://demo.miraclesses.top:4433
- Releases：https://github.com/miracleEverywhere/dst-management-platform-api/releases
