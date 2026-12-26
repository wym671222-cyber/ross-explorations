# 输入出错

明确拒绝无效输入，并把视线带到错误说明。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-feedback-07

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-feedback-07.html?effect=9

## 复现提示词

为【目标界面】实现「输入出错」。明确拒绝无效输入，并把视线带到错误说明。

输入框左右轻晃 2 个来回，最大幅度 6px 并逐次衰减（-6px → 5px → -3px → 0），边框同时变红；下方错误文字晚 40ms 从 -4px 处淡入。再次触发时先复位再摇，且在用户输入第一个字符时立刻收起红框。

动效节奏按以下参数控制。输入框水平摇晃用 260ms --ease-out；错误提示滑出用 snap。
用户启用减少动态效果时，不摇晃，只变红框并淡入错误原因。
