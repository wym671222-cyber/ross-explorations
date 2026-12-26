# 固定分段

把一屏舞台粘在视口中央，随滚动进度依次完成「透视陈列归正 → 小窗扩展为主舞台 → 参数浮现」，让用户在一个连续镜头里看清产品全貌。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-scroll-story-01

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-scroll-story-01.html?effect=38

## 复现提示词

为【目标界面】实现「固定分段」。把一屏舞台粘在视口中央，随滚动进度依次完成「透视陈列归正 → 小窗扩展为主舞台 → 参数浮现」，让用户在一个连续镜头里看清产品全貌。

所有样式写成进度 p（0–1）的纯函数交给 scrub(section, render, { follow: 0.16, still: 0.85 })。同时提供章节快捷按钮方便键盘与点击直接跳到关键进度。

动效节奏按以下参数控制。外层行程 260vh（手机 180vh），内层 position: sticky; top: 0；scrub 惯性系数 follow: 0.16；第一段 p ∈ [0, 0.45] 容器从 rotateX(16deg) scale(0.86) 归正为 0deg 与 1，第二段 p ∈ [0.45, 0.85] 媒体窗从 clip-path: inset(14% 18% round 16px) 扩满舞台 inset(0% 0% round 12px)，文字在 p > 0.75 的静止段浮现。
用户启用减少动态效果时，scrub() 自动停在 still: 0.9 的归正展开帧，外层高度改回 auto，不锁视口。
