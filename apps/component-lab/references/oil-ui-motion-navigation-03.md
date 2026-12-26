# ⌘K 命令面板

按下快捷键或搜索栏时，面板从视口中上方的锚点迅速浮出并聚焦输入框，选中高亮条随上下键紧贴移动。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-navigation-03

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　工作台

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-navigation-03.html?effect=86

## 复现提示词

为【目标界面】实现「⌘K 命令面板」。按下快捷键或搜索栏时，面板从视口中上方的锚点迅速浮出并聚焦输入框，选中高亮条随上下键紧贴移动。

面板定在偏上方（距离顶沿约 18%），打开时从 scale: 0.96; translate: 0 -6px; opacity: 0 到 1，不从 scale(0) 放大；列表选中背景做成一块独立 .cmd-active-bg，随选中项索引 translate: 0 calc(var(--row) * 32px) 滑动。

动效节奏按以下参数控制。打开用 glide（或 --ease-out 200ms），关闭用 --ease-exit 130ms；高亮条换位用 snap。
用户启用减少动态效果时，面板只做透明度显隐，高亮条直接跳到选中行。
