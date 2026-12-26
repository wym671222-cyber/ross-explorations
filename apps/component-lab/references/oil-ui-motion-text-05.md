# 渐变流光扫过一次

在状态达成、勋章解锁或首屏核心短语落定那一刻，让一道高光贴着字面从左向右掠过一次，随即恢复扎实纯色。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-text-05

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-text-05.html?effect=104

## 复现提示词

为【目标界面】实现「渐变流光扫过一次」。在状态达成、勋章解锁或首屏核心短语落定那一刻，让一道高光贴着字面从左向右掠过一次，随即恢复扎实纯色。

用 background-clip: text; -webkit-background-clip: text; color: transparent 配一条含窄亮带的 linear-gradient(110deg, #18181b 38%, #71717a 46%, #d4af37 50%, #71717a 54%, #18181b 62%)，background-size: 240% 100%；触发时把 background-position-x 从 120% 推到 -20% 扫过一次即止。什么时候不该用：严禁挂上 infinite 当成霓虹灯一直闪；正文段落、表单标签、次级按钮、错误提示绝不用流光字；同一屏最多只给一处短词或徽章使用。

动效节奏按以下参数控制。单次扫光 650ms cubic-bezier(0.22, 1, 0.36, 1)，只播 1 次。
用户启用减少动态效果时，去掉渐变背景裁切，直接显示稳重的纯色文字。
