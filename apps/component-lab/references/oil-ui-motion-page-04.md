# 列表到详情

被点的那一项自己放大成详情主角，其余项安静退让。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-page-04

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-page-04.html?effect=47

## 复现提示词

为【目标界面】实现「列表到详情」。被点的那一项自己放大成详情主角，其余项安静退让。

用户点哪一行，详情面板就从那一行的垂直位置（设好 transform-origin）展开到全幅，同一标题和编号保持连续。必须留好退路：连续快速点击或中途按返回时，直接取消未完成的过渡并落位。

动效节奏按以下参数控制。主角接力用 glide；详情正文晚 50ms 用 200ms --ease-out 淡入；返回收起用 220ms --ease-exit。
用户启用减少动态效果时，列表与详情在原位做 120ms 透明度替换。
