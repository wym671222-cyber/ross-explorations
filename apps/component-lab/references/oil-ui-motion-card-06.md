# 卡片展开成整页

点列表里的一张文章卡，它的外框直接扩展成占满容器的阅读页，配图长成页首主图，不跳页也不闪白；点返回原路缩回列表。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-card-06

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-card-06.html?effect=59

## 复现提示词

为【目标界面】实现「卡片展开成整页」。点列表里的一张文章卡，它的外框直接扩展成占满容器的阅读页，配图长成页首主图，不跳页也不闪白；点返回原路缩回列表。

被点的卡片保持同一个视觉容器（或同位共享层），外框从卡片槽位扩展到全幅，圆角与阴影同步过渡，没被点中的兄弟卡片往下偏移 12px 并淡出；展开到位时页首返回按钮与正文段落浮现。点返回时正文先收起，外框顺滑缩回原位。

动效节奏按以下参数控制。展开用 glide；文章正文晚 60ms 用 200ms --ease-out 淡入；收起返回用 220ms --ease-exit。
用户启用减少动态效果时，去掉放大与位移，列表与整页阅读层直接做 120ms 透明度替换。
