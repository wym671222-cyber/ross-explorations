# 网格展开

从 2×2 紧凑画廊网格切到单张主舞台特写时，被选中的格子用 measure() + flip()（或 morphClip）一路放大占满舞台，其余格子原地淡出退让；收起时准确缩回原网格槽位。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-scroll-story-06

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-scroll-story-06.html?effect=43

## 复现提示词

为【目标界面】实现「网格展开」。从 2×2 紧凑画廊网格切到单张主舞台特写时，被选中的格子用 measure() + flip()（或 morphClip）一路放大占满舞台，其余格子原地淡出退让；收起时准确缩回原网格槽位。

展开前先对当前格子调 const first = measure(tile)，切换容器 data-expanded="true" 让选中格占满网格区，再调 flip(tile, first, { feel: "glide" })。

动效节奏按以下参数控制。选中格展开为主舞台用 glide（约 497ms 无过冲），说明文字晚 60ms 用 enter() 上浮 8px 淡入；收起回网格用 glide 并同步恢复其余格子的透明度。
用户启用减少动态效果时，flip() 自动退化为 200ms 原位淡入，不做跨槽位缩放位移。
