# 滚动进度

在长文或长流程里标明当前读到哪、还剩多少。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-scroll-01

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-scroll-01.html?effect=26

## 复现提示词

为【目标界面】实现「滚动进度」。在长文或长流程里标明当前读到哪、还剩多少。

用 2–3px 高的顶栏细线，通过 scaleX(var(--p, 0))（transform-origin: left）推进。支持 CSS Scroll-Driven Animations 的浏览器直接用 animation-timeline: scroll(root)；不支持时在 scroll 事件里用 requestAnimationFrame 更新 --p。短页面（不足两屏）和后台工作台不加。

动效节奏按以下参数控制。进度跟手直连，不额外叠加慢缓动。
用户启用减少动态效果时，保留进度条直接指示位置（因为它是信息指示，不是装饰位移），去掉过渡延迟。
