# 吸顶栏收缩

向下滚动进入阅读态时收紧顶栏，把屏幕空间让给正文。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-scroll-05

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-scroll-05.html?effect=30

## 复现提示词

为【目标界面】实现「吸顶栏收缩」。向下滚动进入阅读态时收紧顶栏，把屏幕空间让给正文。

不用 height 和 padding 逐帧重排。给顶栏固定高度，向下滚过阈值（如 32px）时只切一次 data-compact="true"：顶栏背景浮现边框与阴影，内部行或副标题用 scale / translate 收紧；必须留出至少 12px 的回滞区间（hysteresis），防止在临界点上下抖动。

动效节奏按以下参数控制。glide（或 220ms --ease-out）。
用户启用减少动态效果时，直接切换顶栏底边线与紧凑样式，不做缩放过渡。
