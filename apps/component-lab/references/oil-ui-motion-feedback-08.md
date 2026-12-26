# 拖拽拾起

把被拖项从平面抬高一层，和底下静止的列表拉开层次。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-feedback-08

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-feedback-08.html?effect=10

## 复现提示词

为【目标界面】实现「拖拽拾起」。把被拖项从平面抬高一层，和底下静止的列表拉开层次。

按住或开始拖拽时，卡片放大到 1.02、上浮 -2px、阴影加深；拖拽过程中位移直接跟手（transition: none），绝不给跟手坐标加缓动延迟；松手落位时用 --spring-snap 缩回 1 并收起阴影。

动效节奏按以下参数控制。拾起与放下都用 snap。
用户启用减少动态效果时，不做放大和上浮，只加深边框与阴影标明已被拾起。
