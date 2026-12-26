# 下拉选择

浮层从触发器下沿展开，箭头同步翻转，选定后浮层快速收起并更新当前值。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-navigation-04

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-navigation-04.html?effect=87

## 复现提示词

为【目标界面】实现「下拉选择」。浮层从触发器下沿展开，箭头同步翻转，选定后浮层快速收起并更新当前值。

下拉列表 transform-origin: top center，从 scale: 0.96; translate: 0 -4px; opacity: 0 展开；菜单项整体同时出现，选中项左侧勾号用 snap 显出，选完后 120ms 内收起浮层。

动效节奏按以下参数控制。打开用 --ease-out 180ms；关闭用 --ease-exit 120ms；箭头旋转用 snap。
用户启用减少动态效果时，下拉浮层直接显隐，箭头不旋转。
