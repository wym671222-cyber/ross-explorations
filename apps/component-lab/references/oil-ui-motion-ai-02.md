# 思考中

表明模型正在推理，界面没有卡死，同时不抢正文的注意力。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-ai-02

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　工作台

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-ai-02.html?effect=78

## 复现提示词

为【目标界面】实现「思考中」。表明模型正在推理，界面没有卡死，同时不抢正文的注意力。

整个会话区最多只留这一处循环动画。用三颗 5px 圆点做 opacity: 0.3 → 1 与 translate: 0 0 → 0 -2px 的轻微相位传递，或用摘要行左侧一枚慢速呼吸点；一旦首段文字开始流式输出，立刻停止循环并把思考耗时收成静态灰字。

动效节奏按以下参数控制。三点呼吸相位差 140ms，单周期 1100ms；完成收起用 glide。
用户启用减少动态效果时，圆点不做上下位移，只切换静态「正在推理…」与「已思考 2.4 秒」文案。
