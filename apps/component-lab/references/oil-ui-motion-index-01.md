# 分段控件与标签的滑块

看得出选中项从哪里移到了哪里。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-index-01

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-index-01.html?effect=1

## 复现提示词

为【目标界面】实现「分段控件与标签的滑块」。看得出选中项从哪里移到了哪里。

选中背景是一块独立的滑块，切换时滑到新选项下面，宽度一起变；不是旧的熄灭、新的点亮。文字颜色跟着瞬间切换，不另做淡入。首次显示、窗口缩放、字体加载完成时直接放到位，不从 0 宽度长出来。

动效节奏按以下参数控制。snap。
用户启用减少动态效果时，滑块直接到位。
