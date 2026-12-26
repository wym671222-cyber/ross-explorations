# 悬停链接浮动预览

在紧凑的作品目录或文章列表里，悬停或键盘聚焦某一行时，对应的缩略预览卡在行侧柔和浮出并随指针微移；移开后加速收起。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-scroll-12

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-scroll-12.html?effect=37

## 复现提示词

为【目标界面】实现「悬停链接浮动预览」。在紧凑的作品目录或文章列表里，悬停或键盘聚焦某一行时，对应的缩略预览卡在行侧柔和浮出并随指针微移；移开后加速收起。

所有行共用同一个预览浮层 .hlp-float；行之间快速划过时只平滑切换浮层位置与封面色块，不反复销毁重建节点。

动效节奏按以下参数控制。浮出用 enter(..., { from: "up", distance: 8, scale: 0.96, feel: "glide" })；指针在行内横向移动时，预览卡水平跟随偏移 (px - 0.5) * 24px（180ms --ease-out）；移开用 exit() 加速消失。
用户启用减少动态效果时，预览卡直接原位淡入淡出，取消跟随指针的横向偏移。
