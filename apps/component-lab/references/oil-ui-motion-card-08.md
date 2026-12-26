# 手风琴横向展开卡

在单行画廊里同时保留 3–4 个选项的空间线索：点中哪张卡，哪张就横向舒展为主舞台露出详情，其余邻项顺势收窄成保留编号与标题的细条。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-card-08

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-card-08.html?effect=61

## 复现提示词

为【目标界面】实现「手风琴横向展开卡」。在单行画廊里同时保留 3–4 个选项的空间线索：点中哪张卡，哪张就横向舒展为主舞台露出详情，其余邻项顺势收窄成保留编号与标题的细条。

用 CSS Grid 的 grid-template-columns（如激活第 1 项为 2.6fr 0.8fr 0.8fr）切换比例，点击或键盘回车触发时先对各卡调 measure()，改完 data-active 后统一调 flip() 平滑插值位置与宽度。

动效节奏按以下参数控制。选中项与邻项的布局变形用 measure() + flip(..., { feel: "glide" })（或 grid-template-columns 配 glide），展开项内的说明文字晚 60ms 用 enter() 从下方 6px 淡入。
用户启用减少动态效果时，flip() 自动降级为原位透明度过渡，卡片宽度直接切换。
