# 图片序列

把滚动进度映射到多张关键状态帧或 Canvas 矢量/位图序列上，让用户在滚动中连续拆解硬件结构或观察参数变化，停在任意一帧都清晰不糊。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-scroll-story-03

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-scroll-story-03.html?effect=40

## 复现提示词

为【目标界面】实现「图片序列」。把滚动进度映射到多张关键状态帧或 Canvas 矢量/位图序列上，让用户在滚动中连续拆解硬件结构或观察参数变化，停在任意一帧都清晰不糊。

预先准备好每一帧的状态数据（或 await img.decode() 解码完位图序列），在 scrub 回调里按 p 绘制当前帧并同步更新左侧阶段标签。

动效节奏按以下参数控制。scrub 连续擦洗（follow: 0.2），帧索引 frameIndex = Math.round(p * (totalFrames - 1))；在单个 <canvas>（或单张精灵图 background-position）上原地重绘，绝不叠放几十张 <img> 交叉淡化。
用户启用减少动态效果时，scrub() 自动渲染 still: 0.65（结构拆开、信息最清楚的那一帧），不随滚动频繁重绘。
