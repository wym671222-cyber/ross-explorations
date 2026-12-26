# 步骤条推进

连接线从当前步顺着流向下一步填满，已完成节点打上勾号，下一步圆环轻弹点亮。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-navigation-06

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-navigation-06.html?effect=89

## 复现提示词

为【目标界面】实现「步骤条推进」。连接线从当前步顺着流向下一步填满，已完成节点打上勾号，下一步圆环轻弹点亮。

两步之间的轨道里放一层 .step-fill，推进时用 scale: 0 1 → 1 1（不用 width 过渡）；线走到的同时目标步圆点从 scale: 0.94 升到 1 并切换深色边框。

动效节奏按以下参数控制。连接线推进用 glide（transform-origin: left center 缩放）；节点点亮与勾号用 snap。
用户启用减少动态效果时，进度条与节点颜色直接切换。
