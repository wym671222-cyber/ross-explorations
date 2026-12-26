# 点赞收藏

给情感表达一次轻盈的回弹。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-feedback-05

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-feedback-05.html?effect=7

## 复现提示词

为【目标界面】实现「点赞收藏」。给情感表达一次轻盈的回弹。

这是少数允许明显过冲的小物件。点亮时图标从 0.85 用 --spring-pop 弹到 1（过冲约 5%），数字往上滚入新值；取消点亮时不弹，直接 140ms 收回原色。只在未选中变选中时播放弹出，连点不叠烟花。

动效节奏按以下参数控制。选中用 pop；取消选中用 --ease-exit 140ms。
用户启用减少动态效果时，颜色和数字立刻切换，不做弹性缩放。
