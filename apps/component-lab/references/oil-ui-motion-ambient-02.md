# 颗粒质感

给暗色画布或纸质背景覆一层极淡的胶片/纸张颗粒，消除数码渐变的塑料色带（banding）。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-ambient-02

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-ambient-02.html?effect=107

## 复现提示词

为【目标界面】实现「颗粒质感」。给暗色画布或纸质背景覆一层极淡的胶片/纸张颗粒，消除数码渐变的塑料色带（banding）。

用内联 SVG <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2"/> 渲染成固定的背景图案，opacity 严格压在 0.04–0.07 之间，pointer-events: none。性能上限：同屏最多一个颗粒覆层；绝不用每帧重算 <feTurbulence> 的 seed 属性（那是 CPU 杀手），若需胶片呼吸感只对预渲染好的大图层做步进 steps(2) 微平移，且离开视口时立刻由 IntersectionObserver 暂停、低端设备直接保持静态纹理。

动效节奏按以下参数控制。默认静态或随交互切换做单次 180ms 微相移，不做高频雪花闪烁。
用户启用减少动态效果时，颗粒层保持固定位置静态呈现，不做任何相位偏移。
