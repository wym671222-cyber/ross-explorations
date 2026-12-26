# 引用来源浮出

回答写完后，底部参考来源标签按紧凑错拍依次浮出；悬停或点角标时，摘要卡从角标处展开。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-ai-05

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　工作台

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-ai-05.html?effect=81

## 复现提示词

为【目标界面】实现「引用来源浮出」。回答写完后，底部参考来源标签按紧凑错拍依次浮出；悬停或点角标时，摘要卡从角标处展开。

回答正文落定后，3 个来源胶囊从 opacity: 0; translate: 0 4px 依次浮出，总时长控制在 300ms 内。点击正文里的 [1] 角标时，来源预览卡以 transform-origin: bottom left 从 scale: 0.96; translate: 0 4px; opacity: 0 浮出。

动效节奏按以下参数控制。来源胶囊错拍浮出用 --ease-out 200ms（错开 45ms）；预览气泡展开用 glide。
用户启用减少动态效果时，来源胶囊和预览卡只保留透明度变化，不做位移与缩放。
