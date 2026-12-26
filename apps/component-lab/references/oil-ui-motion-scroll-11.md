# 分步滚轮切换

把同一次滚轮或触控板惯性序列合并为「一步一格」的章节切换（One-Gesture-One-Step），支持中途反向重定向与首尾越界 12px 顶头回弹。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-scroll-11

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-scroll-11.html?effect=36

## 复现提示词

为【目标界面】实现「分步滚轮切换」。把同一次滚轮或触控板惯性序列合并为「一步一格」的章节切换（One-Gesture-One-Step），支持中途反向重定向与首尾越界 12px 顶头回弹。

监听 wheel 与上/下按钮点击；切换中途若收到反向指令，由 play() 直接从当前计算位置平滑折返（retarget）；已到第 1 步再往上或最后一步再往下时，触发 12px 阻尼顶头反馈。

动效节奏按以下参数控制。章节舞台位移用 glide（约 497ms 无过冲）；越界回弹往返 12px（去程 90ms --ease-out，回程 snap）；惯性冷却锁 420ms，确保一次触控板轻扫只前进一格。
用户启用减少动态效果时，play() 自动剥离 translate 垂直滚动动画，直接切换章节文字。
