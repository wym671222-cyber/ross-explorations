# 吸附章节

在固定左文右图或全屏分步演示里，切换当前激活的步骤指示。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-scroll-03

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-scroll-03.html?effect=28

## 复现提示词

为【目标界面】实现「吸附章节」。在固定左文右图或全屏分步演示里，切换当前激活的步骤指示。

用原生 scroll-snap-type: y proximity（慎用强制锁死用户的 mandatory），只在实际切换章节时更新左侧指示条与右侧画面：旧画面往上微移 -8px 淡出，新画面从下 8px 升起淡入。长文阅读页和表单页不该用滚动吸附。

动效节奏按以下参数控制。步骤指示与配图切换用 glide。
用户启用减少动态效果时，章节画面只做原位淡入淡出，取消吸附位移。
