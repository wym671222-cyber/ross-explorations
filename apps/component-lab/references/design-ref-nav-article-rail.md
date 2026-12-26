# 侧栏定位与阅读进度

在一篇横跨多个章节的页面里，侧栏随内容滚动标出当前章节，并提供跳转和阅读进度。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#design-ref-nav-article-rail

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/design-ref-nav-article-rail.html

## 复用提示词

为【专题文章或文档】做一个带阅读定位的侧栏导航。正文和目录同屏，按下一个目录项时在正文容器内跳到章节。用户直接滚动正文时根据可见章节更新当前项，目录用 aria-current 标注。侧栏显示累计阅读进度，确保最后一节可激活；小屏仍保留短标签。减少动效偏好下禁用平滑滚动。
