# 标题按词浮现

把首屏主标题按语义词组依次托起，带领视线读完第一句话。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-text-01

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-text-01.html?effect=100

## 复现提示词

为【目标界面】实现「标题按词浮现」。把首屏主标题按语义词组依次托起，带领视线读完第一句话。

按词组（中文按 2–4 字语义词块，英文按单词）拆成 <span class="word-unit">，从 opacity: 0; translate: 0 8px; filter: blur(3px) 升到原位。什么时候不该用：长段落正文、文档说明、聊天回复、列表项标题以及任何需要用户快速扫读的文字，绝不拆词做浮现；同一屏最多只给一句主标题用。

动效节奏按以下参数控制。每个词用 --ease-out 360ms，词间错拍 45ms，整句总长控制在 600ms 以内。
用户启用减少动态效果时，所有词组直接清晰显示，不做位移与模糊过渡。
