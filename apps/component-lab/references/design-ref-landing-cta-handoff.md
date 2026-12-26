# 滚动接力行动栏

首屏按钮离开后，页面下方接力显示行动栏；抵达结尾时让位给正文按钮。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#design-ref-landing-cta-handoff

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/design-ref-landing-cta-handoff.html

## 复用提示词

为【单页落地页】实现首屏、阅读途中和结尾共享的主行动。首屏主按钮在视口内时不显示浮动栏；阅读中段将同一动作放到页底；结尾主按钮进入视口后收起浮动栏。用可见性观察来处理双向滚动、窗口变化和短页面，给正文留出操作高度，保留键盘聚焦，不强制动画。
