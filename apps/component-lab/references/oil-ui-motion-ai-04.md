# 代码块出现

流式输出遇到代码块时，代码容器先稳稳撑开落定，右上角复制按钮给出干脆的按压与勾号切换。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-ai-04

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　工作台

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-ai-04.html?effect=80

## 复现提示词

为【目标界面】实现「代码块出现」。流式输出遇到代码块时，代码容器先稳稳撑开落定，右上角复制按钮给出干脆的按压与勾号切换。

检测到围栏代码块时，先把深色或浅灰代码容器以 transform-origin: top center 从 opacity: 0; translate: 0 6px; scale: 0.985 展开到位（不从 scale(0) 放大），内部代码行按块淡入，避免每多一行整页边框闪一次。

动效节奏按以下参数控制。代码块容器浮现用 glide；复制按钮状态切换用 snap。
用户启用减少动态效果时，代码块只做 120ms 透明度显现，复制文案直接切换。
