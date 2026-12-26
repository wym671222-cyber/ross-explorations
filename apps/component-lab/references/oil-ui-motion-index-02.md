# 弹出菜单与气泡

菜单从按钮那里长出来，关上时收回按钮。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-index-02

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-index-02.html?effect=2

## 复现提示词

为【目标界面】实现「弹出菜单与气泡」。菜单从按钮那里长出来，关上时收回按钮。

transform-origin 设在靠近按钮的一侧（菜单在按钮下方就是 top）。打开时从 0.96 倍、向按钮方向偏 4px、完全透明，到 1 倍、到位、不透明。菜单项一起出现，不逐项飞入，菜单是高频操作。关闭比打开快。

动效节奏按以下参数控制。打开用 --ease-out 200ms；关闭用 --ease-exit 130ms。
用户启用减少动态效果时，只保留透明度变化。
