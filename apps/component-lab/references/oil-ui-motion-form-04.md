# 提交成功

点击提交后，同一个表面先从宽按钮收拢成正中一枚圆标并画出对勾，停顿一瞬后再从这枚圆标展开成完整的预约回执卡，全程不换节点。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-form-04

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-form-04.html?effect=116

## 复现提示词

为【目标界面】实现「提交成功」。点击提交后，同一个表面先从宽按钮收拢成正中一枚圆标并画出对勾，停顿一瞬后再从这枚圆标展开成完整的预约回执卡，全程不换节点。

遵循「组件内的一镜到底」规则，按钮、对勾圆标、结果回执卡共用同一个 .sub-surface 容器。点击后先把按钮收拢成 40×40 圆标（收拢成圆要用 clip-path: inset(... round 20px) 或直接过渡宽高与圆角，用 scale 会把圆角拉方），画出白色对勾；360ms 后同一个表面再度打开裁切并长高为 108px 的回执卡片，回执明细从下方 6px 淡入。

动效节奏按以下参数控制。按钮收拢成圆与展开成回执卡均用 glide；对勾圆标轻弹用 pop。
用户启用减少动态效果时，跳过中间收圆状态，按钮直接展开为预约确认回执卡。
