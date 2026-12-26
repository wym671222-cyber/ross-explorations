# 点击驱动的列表到详情再到全屏

点击列表项进入详情，再点主图铺满成全屏细看，每一步都由同一块主视觉容器连续接力，点后退原路退回上一级。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-one-take-04

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-one-take-04.html?effect=65

## 复现提示词

为【目标界面】实现「点击驱动的列表到详情再到全屏」。点击列表项进入详情，再点主图铺满成全屏细看，每一步都由同一块主视觉容器连续接力，点后退原路退回上一级。

舞台分三级状态 data-stage="list | detail | full"。预先量好主图在列表缩略槽 S0、详情左侧主图槽 S1、全屏画幅槽 S2 的坐标与宽高，用同一个 .ct-float 节点按当前 data-stage 插值过渡 translate、scale（或未缩放矩形）与圆角（8px → 10px → 0px）。从列表到详情时，其余列表项向下退去，详情栏从右侧滑入；从详情到全屏时，纸色遮罩盖住详情文字，顶部浮现「退出全屏」与局部釉色批注。

动效节奏按以下参数控制。主图变形与背景退后用 glide；说明文字晚 50ms 用 200ms --ease-out 淡入；后退收拢用 220ms --ease-exit。
用户启用减少动态效果时，点击推进或倒回时，主图和各阶段说明直接切到位，不播连续缩放过渡。
