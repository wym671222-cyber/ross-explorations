# 二维画布拖拽与缩放

在无限白板、灵感画廊或节点关系图里，按住画布可任意二维平移，松手后按脱手速度带阻尼滑行停稳，点击缩放或「重置视图」用 glide 顺滑回到中心。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-gesture-07

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　工作台

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-gesture-07.html?effect=99

## 复现提示词

为【目标界面】实现「二维画布拖拽与缩放」。在无限白板、灵感画廊或节点关系图里，按住画布可任意二维平移，松手后按脱手速度带阻尼滑行停稳，点击缩放或「重置视图」用 glide 顺滑回到中心。

外层视口设 overflow: hidden; touch-action: none，内层画布平面 .pan-plane 只动 translate 与 scale；提供「漫游到节点 B」与「归位」按钮，兼顾键盘和无拖拽测试。

动效节奏按以下参数控制。拖拽期间 1:1 直连指针；松手惯性在软边界 [-90px, 90px] 内收敛，或调用 play(plane, ..., { feel: "glide" }) 归位；缩放档位 1 ↔ 1.22 用 glide（497ms 无过冲）。
用户启用减少动态效果时，点击聚焦或归位时，play() 自动剥离平移与缩放动画，直接切换视角位置。
