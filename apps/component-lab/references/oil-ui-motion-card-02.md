# 扇形展开

像手里捏着一叠相片，点一下沿圆弧依次摊开，再点选中间那张时它单独抬高到面前。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-card-02

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-card-02.html?effect=55

## 复现提示词

为【目标界面】实现「扇形展开」。像手里捏着一叠相片，点一下沿圆弧依次摊开，再点选中间那张时它单独抬高到面前。

5 张卡同位叠放，旋转支点定在卡底下方（transform-origin: 50% 125%）。展开时按序号 i（-2 到 2）旋转 i * 9deg（-18deg 到 18deg）、横向错开 i * 26px、两侧按 Math.abs(i) * 4px 压出弧线，每张卡错开 25ms。再点一次进入选定态：中间那张回正并上浮 -16px、放大到 1.04，其余 4 张收回背面（scale: 0.92; opacity: 0.45）。

动效节奏按以下参数控制。摊开与点选抬高用 glide；其余卡片收拢用 220ms --ease-exit。
用户启用减少动态效果时，直接切换到摊开或选中位置，不播扇形旋转过程。
