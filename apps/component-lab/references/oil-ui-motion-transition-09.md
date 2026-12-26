# 搜索框展开

搜索图标原地拉长成输入框，视线顺着落到光标处。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-transition-09

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-transition-09.html?effect=20

## 复现提示词

为【目标界面】实现「搜索框展开」。搜索图标原地拉长成输入框，视线顺着落到光标处。

形状接力：搜索按钮就是输入框的外框，保持放大镜图标在左侧不动，容器从紧凑宽度展开，右侧输入框与清除按钮晚 40ms 淡入并自动 focus()。小指示块或单个搜索框可在固定顶栏槽位里用 scaleX 或受控宽度过渡，不挤跳旁边的导航链接。

动效节奏按以下参数控制。展开用 glide；收起用 180ms --ease-exit。
用户启用减少动态效果时，直接展开到目标宽度并聚焦输入框。
