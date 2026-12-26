# 连续打卡

点下今日打卡时，火苗图标由灰暗点亮为暖橙并向上跃动一次，旁边连续天数用滚轮槽顺势加一，今日圆点打上对勾。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-game-01

项目说明　https://aiross.wang/projects/component-lab

类别　移动交互

场景　App

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-game-01.html?effect=117

## 复现提示词

为【目标界面】实现「连续打卡」。点下今日打卡时，火苗图标由灰暗点亮为暖橙并向上跃动一次，旁边连续天数用滚轮槽顺势加一，今日圆点打上对勾。

天数显示区锁死 font-variant-numeric: tabular-nums，旧数字向上滑出 -100%、新数字从下方 +100% 升入；火苗 SVG 从 scale(0.88) 弹至 scale(1.18, 0.92) 再到 scale(0.96, 1.06) 落回 1，只弹一次即静止，不挂无限跳动循环。

动效节奏按以下参数控制。火苗点亮跃动用 pop；天数滚轮翻页与今日勾选点亮用 snap。
用户启用减少动态效果时，火苗直接切为暖橙色、天数直接切到 15，不播弹性缩放与上下滚轮。
