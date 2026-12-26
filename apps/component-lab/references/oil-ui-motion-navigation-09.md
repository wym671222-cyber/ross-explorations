# 磁性图标坞

指针掠过底部工具栏（Dock）时，当前指向的图标与左右相邻图标按高斯距离平滑放大托起，离开后干脆归位。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-navigation-09

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　工作台

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-navigation-09.html?effect=92

## 复现提示词

为【目标界面】实现「磁性图标坞」。指针掠过底部工具栏（Dock）时，当前指向的图标与左右相邻图标按高斯距离平滑放大托起，离开后干脆归位。

用 translate 与 scale 做视觉放大，不改图标容器的实际 width（避免整排工具栏在鼠标移动时左右剧烈抖动挤压）。

动效节奏按以下参数控制。距离中心 d 像素的图标缩放 scale = 1 + 0.24 * Math.exp(-(d * d) / 2600)（最大放大不超过 1.24 倍，上浮不超过 -5px）；移入与移出用 snap（229ms），点击按下缩到 0.94。
用户启用减少动态效果时，锁定 scale: 1; translate: 0 0，悬停只改变背景与图标颜色对比。
