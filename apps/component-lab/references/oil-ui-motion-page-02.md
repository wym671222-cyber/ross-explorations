# 跨页视图过渡

在多页应用（MPA）跳转时保留顶栏与主角元素的空间连续性。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-page-02

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-page-02.html?effect=45

## 复现提示词

为【目标界面】实现「跨页视图过渡」。在多页应用（MPA）跳转时保留顶栏与主角元素的空间连续性。

在同源两个页面的样式表里声明 @view-transition { navigation: auto; }，给持久顶栏和被点击的封面图设相同的 view-transition-name。不支持跨页 View Transitions 的浏览器以及外部链接，不拦截点击、不用 JS 伪造慢速白屏渐隐，直接走浏览器原生最快导航。

动效节奏按以下参数控制。整页推进 360ms --ease-out，旧页退出 220ms --ease-exit。
用户启用减少动态效果时，关闭 @view-transition，页面直接切换。
