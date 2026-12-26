# 磁吸按钮

在指针靠近主行动点时轻轻迎上去，增强触感。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-scroll-06

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-scroll-06.html?effect=31

## 复现提示词

为【目标界面】实现「磁吸按钮」。在指针靠近主行动点时轻轻迎上去，增强触感。

按钮最大偏移严格限制在 3–4px 以内（文字可同向多走 1px）。什么时候不该用：并排的工具栏图标、密集表格操作、弹窗里的「取消/删除」绝不用磁吸，否则容易误点旁边的按钮；一页最多给 1 个独立的主 CTA 使用。触屏设备（@media (hover: none)）没有悬停指针，直接不启用，只保留 :active 按压缩放。

动效节奏按以下参数控制。靠近时用 180ms --ease-out；离开复位用 snap。
用户启用减少动态效果时，锁定 translate: 0 0，只保留点击时的明度变化。
