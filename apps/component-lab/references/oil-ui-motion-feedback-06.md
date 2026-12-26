# 提交中按钮

在原地把操作钮接力成等待态，锁住重复提交。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-feedback-06

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-feedback-06.html?effect=8

## 复现提示词

为【目标界面】实现「提交中按钮」。在原地把操作钮接力成等待态，锁住重复提交。

按钮保持原宽度（用 inline-grid 叠放各状态，不塌缩），点下后原文字往上偏移 6px 并淡出（130ms --ease-exit），加载指示器从下往上移入（--spring-snap）。完成时直接切到成功态。平时绝不在后台跑隐藏的无限旋转动画。

动效节奏按以下参数控制。文案与指示器切换用 snap；加载圈旋转仅在等待期间开启。
用户启用减少动态效果时，三层文字只做原位淡入淡出，加载圈静止不转。
