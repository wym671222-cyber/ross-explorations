# 进度里程碑

进度条从左向右流过阶段节点时，不是所有节点同时亮，而是进度前锋抵达哪个节点，哪个节点才在那一刻轻弹点亮。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-game-03

项目说明　https://aiross.wang/projects/component-lab

类别　移动交互

场景　App

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-game-03.html?effect=119

## 复现提示词

为【目标界面】实现「进度里程碑」。进度条从左向右流过阶段节点时，不是所有节点同时亮，而是进度前锋抵达哪个节点，哪个节点才在那一刻轻弹点亮。

轨道底层铺 .ms-fill（transform-origin: left center，用 scale: var(--p) 1 过渡）。当进度从 25% 推向 100% 时，按进度前锋到达各节点的时间点（如 120ms 经过第 2 节点、280ms 抵达第 3 节点）依次设置节点的 data-hit="true" 并调用 play(node, [{ scale: '1' }, { scale: '1.22' }, { scale: '1' }], { feel: 'pop', delay })。

动效节奏按以下参数控制。进度条推进用 glide；节点被经过时轻弹用 pop。
用户启用减少动态效果时，进度条与节点亮起状态直接同步到位，不做节点回弹。
