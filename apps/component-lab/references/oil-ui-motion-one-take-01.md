# 搜索：按钮长成输入框再长成结果面板

从点下搜索按钮到挑中结果更新主图，始终是右上角那块表面在长宽、长高、收拢，选中的缩略图直接飞向主图槽位长成大图。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-one-take-01

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-one-take-01.html?effect=62

## 复现提示词

为【目标界面】实现「搜索：按钮长成输入框再长成结果面板」。从点下搜索按钮到挑中结果更新主图，始终是右上角那块表面在长宽、长高、收拢，选中的缩略图直接飞向主图槽位长成大图。

右上角 .surface 锚定 right: 18px; top: 47px，初始是 36×36、圆角 18px 的圆形按钮。第一步点开输入框（data-field="true"）：同一个 .surface 向左拉宽到 300px，放大镜 .lens 滑到左侧，输入区晚 120ms 淡入；尺寸变化直接过渡宽高与圆角（收拢成圆或展开面板要用宽高或 clip-path，用 scale 会把圆角拉方）。第二步出结果（data-open="true"）：同一个 .surface 向下长高到 228px、圆角变为 14px、背景变白并浮现阴影，分隔线 .rule 从中心向两侧画出，结果行从输入框下沿以 35ms 间隔逐行落位，底层页面铺一层 #faf8f1 纸色遮罩 .dim（opacity: 0.55）整体退后，当前项底色是一块独立的滑块 .hl。第三步选中结果：缩略图用 flip() 飞到页面 .hero 位置长成主图，同时面板设 data-closing="true" 按逆序先收矮再收窄回圆形按钮。

动效节奏按以下参数控制。表面宽高与圆角展开、放大镜滑移、结果行浮现用 glide；高亮滑块换位用 snap；缩略图飞向主图用 flow；收起先收矮（200ms --ease-exit）再延迟 90ms 收窄（240ms --ease-exit）。
用户启用减少动态效果时，表面尺寸直接切到位，只保留透明度与背景色变化；选中结果直接替换主图。
