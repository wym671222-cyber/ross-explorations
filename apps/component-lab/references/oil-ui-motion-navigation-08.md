# 状态胶囊展开

顶部紧凑的后台任务/通话/播放状态胶囊（Dynamic Pill）被点击或状态变更时，由同一个胶囊表面直接用 morphClip()（或宽高与圆角插值）展开成带操作按钮的即时卡片；收起时更快缩回胶囊。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-navigation-08

项目说明　https://aiross.wang/projects/component-lab

类别　移动交互

场景　App

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-navigation-08.html?effect=91

## 复现提示词

为【目标界面】实现「状态胶囊展开」。顶部紧凑的后台任务/通话/播放状态胶囊（Dynamic Pill）被点击或状态变更时，由同一个胶囊表面直接用 morphClip()（或宽高与圆角插值）展开成带操作按钮的即时卡片；收起时更快缩回胶囊。

胶囊按钮与展开面板对齐同一顶部锚点；打开时显示面板并调 morphClip(panel, pillBtn, { feel: "glide", radius: 16, fromRadius: 999 })，关闭时反向裁切回胶囊尺寸再设 hidden。

动效节奏按以下参数控制。展开用 glide（约 497ms 无过冲），胶囊圆角从 999px 过渡到面板圆角 16px，内部操作区晚 50ms 淡入；收起用 morphClip(..., { reverse: true })（feel.exit，时长减半约 248ms）。
用户启用减少动态效果时，morphClip() 自动降级为 200ms 原位透明度淡入与淡出。
