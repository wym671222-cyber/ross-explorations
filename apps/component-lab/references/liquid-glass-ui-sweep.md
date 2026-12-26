# 液态彩波转场

触发后彩色波面掠过页面，波面离开时内容切换到下一状态。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#liquid-glass-ui-sweep

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/liquid-glass-ui.html?effect=21

对照演示　https://liquidglass.onemorethink.dev/docs/sweep

## 复用提示词

用 sweepPage 做【两个界面状态】之间的转场。设置波面起点和配色，在转场过程的指定时点更新内容；验证可以返回，并适配减少动态效果。

沿用 bilalgursen 的 MIT 开源实现，通过文档中的 props 与样式定制。原作者文档：https://liquidglass.onemorethink.dev/docs/sweep
