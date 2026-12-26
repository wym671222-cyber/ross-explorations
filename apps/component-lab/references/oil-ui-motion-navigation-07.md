# 分页切换

往后翻页时新内容从右侧滑入、旧内容朝左侧退去；往前翻页时方向反转，让用户清楚自己在列表的第几段。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-navigation-07

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　工作台

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-navigation-07.html?effect=90

## 复现提示词

为【目标界面】实现「分页切换」。往后翻页时新内容从右侧滑入、旧内容朝左侧退去；往前翻页时方向反转，让用户清楚自己在列表的第几段。

记录上一次页码 prev 与新页码 next，根据 dir = next > prev ? 1 : -1 决定新内容从 translate: calc(dir * 14px) 0; opacity: 0 滑入 0 0，同时底部分页器的选中滑块滑向对应页码。

动效节奏按以下参数控制。页码滑块与内容横移均用 snap（小卡片）或 glide（整块列表）。
用户启用减少动态效果时，页码滑块直接到位，内容原地切换。
