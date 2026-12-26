# 长按进度

用走满一圈的进度挡住误触，同时告诉用户还要按多久。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-feedback-09

项目说明　https://aiross.wang/projects/component-lab

类别　移动交互

场景　App

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-feedback-09.html?effect=11

## 复现提示词

为【目标界面】实现「长按进度」。用走满一圈的进度挡住误触，同时告诉用户还要按多久。

用底部填充层或 SVG 环从左到右推进（scaleX 从 0 到 1，transform-origin: left），按钮整体微缩到 0.98。中途松手时进度条用 140ms 快速退回 0，让用户清楚知道操作已取消；走满后文案立刻切成「已删除」。

动效节奏按以下参数控制。按下填充用 450ms --ease-out；中途松手回退用 140ms --ease-exit；完成确认用 snap。
用户启用减少动态效果时，不做横向推进，按住时底色加深，满时直接切换完成态。
