# 列表行左滑露出操作

行内容随手指向左推开，底下藏着的归档与删除按钮顺势露出来并跟上轻微缩放。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-gesture-02

项目说明　https://aiross.wang/projects/component-lab

类别　移动交互

场景　App

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-gesture-02.html?effect=94

## 复现提示词

为【目标界面】实现「列表行左滑露出操作」。行内容随手指向左推开，底下藏着的归档与删除按钮顺势露出来并跟上轻微缩放。

操作区固定钉在行底右侧，前景行 .swipe-front 只做 translate: var(--x, 0) 0；当左滑距离超过一半或水平速度 vx < -0.35px/ms 时吸附到 -116px，后层操作按钮从 scale: 0.92; opacity: 0.6 升到 1。

动效节奏按以下参数控制。松手吸附到展开位（-116px）或收起位（0px）用 snap。
用户启用减少动态效果时，前景层直接跳到 -116px 露出操作按钮，或直接在行右侧常驻显示操作图标。
