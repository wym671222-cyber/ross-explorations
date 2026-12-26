# 侧栏收起展开

侧栏收成窄轨时，主内容区同步顺滑接管空间，菜单文字先淡出再收窄，不挤成竖排乱码。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-navigation-02

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　工作台

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-navigation-02.html?effect=85

## 复现提示词

为【目标界面】实现「侧栏收起展开」。侧栏收成窄轨时，主内容区同步顺滑接管空间，菜单文字先淡出再收窄，不挤成竖排乱码。

外层容器用 grid-template-columns: 168px 1fr 与 52px 1fr 切换（或移动端抽屉用 translate），菜单文字设 white-space: nowrap。收起时文字在 120ms 内先淡出，展开时晚 60ms 淡入，图标始终钉在左侧同一轴线上不晃动。

动效节奏按以下参数控制。展开用 glide；收起用 --ease-out 220ms；折叠箭头用 snap。
用户启用减少动态效果时，侧栏列宽与文字显隐直接到位。
