# 长按出现上下文菜单

长按蓄力阶段目标卡片微微内缩并压暗背景，满 380ms 触发一刻卡片轻弹浮起、菜单紧贴卡片边缘展开。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-gesture-05

项目说明　https://aiross.wang/projects/component-lab

类别　移动交互

场景　App

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-gesture-05.html?effect=97

## 复现提示词

为【目标界面】实现「长按出现上下文菜单」。长按蓄力阶段目标卡片微微内缩并压暗背景，满 380ms 触发一刻卡片轻弹浮起、菜单紧贴卡片边缘展开。

按下期间目标卡片从 scale: 1 缓缩到 0.96 提示正在识别长按；达到阈值那一下卡片弹到 1.02 并加上投影，上下文菜单以 transform-origin: top left 从 scale: 0.95; opacity: 0; translate: 0 -4px 展开。

动效节奏按以下参数控制。蓄力内缩用 380ms --ease-out；触发弹出菜单用 glide；取消收起用 --ease-exit 130ms。
用户启用减少动态效果时，卡片不做缩放蓄力，菜单直接淡入显示。
