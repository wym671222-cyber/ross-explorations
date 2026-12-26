# 下拉刷新

手指越往下拉阻力越大，越过阈值时指示器咔嗒锁定，松手后回弹停在刷新槽位，完成后收拢归零。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-gesture-01

项目说明　https://aiross.wang/projects/component-lab

类别　移动交互

场景　App

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-gesture-01.html?effect=93

## 复现提示词

为【目标界面】实现「下拉刷新」。手指越往下拉阻力越大，越过阈值时指示器咔嗒锁定，松手后回弹停在刷新槽位，完成后收拢归零。

拖拽位移 dy 换算成橡胶阻尼 offset = Math.min(84, dy * 0.45)；拉过阈值 52px 时刷新箭头翻转 180deg；松手后列表用 --spring-glide 回弹停在 translate: 0 44px，刷新完再滑回 0 0。

动效节奏按以下参数控制。跟手拖拽时 transition: none 并乘阻尼系数 0.45；松手回弹到刷新位与收起均用 glide。
用户启用减少动态效果时，不播列表下移拉伸，直接显示顶部「正在同步…」状态文字并在完成后隐藏。
