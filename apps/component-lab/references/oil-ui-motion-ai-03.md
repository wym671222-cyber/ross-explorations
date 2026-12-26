# 工具调用卡片展开与收起

看清模型调用了哪个工具、参数与返回从标题行下方自然抽拉出来，不把下方对话生硬顶跳。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-ai-03

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　工作台

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-ai-03.html?effect=79

## 复现提示词

为【目标界面】实现「工具调用卡片展开与收起」。看清模型调用了哪个工具、参数与返回从标题行下方自然抽拉出来，不把下方对话生硬顶跳。

外层用 grid-template-rows: 0fr → 1fr 做高度过渡，内层 .tool-inner 设 overflow: hidden，参数区晚 40ms 从 opacity: 0; translate: 0 -4px 淡入。收起时内容在 120ms 内先淡出，外框在 180ms 内收拢。

动效节奏按以下参数控制。展开用 glide；收起用 --ease-exit 180ms；箭头旋转用 snap。
用户启用减少动态效果时，直接切换展开与收起，不做高度插值和箭头旋转。
