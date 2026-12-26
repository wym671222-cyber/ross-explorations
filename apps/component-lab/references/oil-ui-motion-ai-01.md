# 流式回复逐字出现

让长回答像墨水落纸一样按语义词块顺滑浮现，视线不用追着闪烁光标乱跳。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-ai-01

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　工作台

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-ai-01.html?effect=77

## 复现提示词

为【目标界面】实现「流式回复逐字出现」。让长回答像墨水落纸一样按语义词块顺滑浮现，视线不用追着闪烁光标乱跳。

按每次流式到达的词块（3–8 个字一个 <span class="ai-chunk">）追加节点，而不是把每个字符拆成独立 DOM 或用闪烁竖线一个字一个字硬跳。每个词块从 opacity: 0; translate: 0 3px; filter: blur(2px) 在 180ms 内过渡到清晰原位；已经落定的前文不再重排或重播动画。

动效节奏按以下参数控制。每个词块用 --ease-out 180ms；外框随内容长高用 glide。
用户启用减少动态效果时，新词块直接设 opacity: 1 追加显示，不做模糊显影。
