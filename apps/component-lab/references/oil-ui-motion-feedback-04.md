# 复制成功

把看不见的剪贴板写入变成肉眼可见的确认。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-feedback-04

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-feedback-04.html?effect=6

## 复现提示词

为【目标界面】实现「复制成功」。把看不见的剪贴板写入变成肉眼可见的确认。

复制图标与勾号叠在同一位置。点下后复制图标缩到 0.85 并淡出（120ms --ease-exit），勾号与「已复制」从 0.88 放大到 1 并淡入（--spring-snap）。1500ms 后自动换回原图标；期间再次点击不重播。

动效节奏按以下参数控制。图标切换用 snap；按压用 --ease-out 100ms。
用户启用减少动态效果时，只保留两层文案的透明度交叉切换，去掉缩放和模糊。
