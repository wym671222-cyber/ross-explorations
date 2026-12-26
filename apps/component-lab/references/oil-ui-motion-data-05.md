# 实时数据新增一行

在监控流或订单表里标出哪一行是刚进来的，同时不把用户正在读的列表顶乱。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-data-05

项目说明　https://aiross.wang/projects/component-lab

类别　数据可视化

场景　工作台

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-data-05.html?effect=53

## 复现提示词

为【目标界面】实现「实时数据新增一行」。在监控流或订单表里标出哪一行是刚进来的，同时不把用户正在读的列表顶乱。

用户在顶部（scrollTop === 0）时，已有行用 FLIP 往下顺移一格，新行从 opacity: 0; translate: 0 -8px 滑入并带一层浅高亮底色，随后淡回白底。若用户正往下滚着看旧记录，新数据只在顶部浮现「有 N 条新记录」胶囊，绝不强行推走当前视口里的行。

动效节奏按以下参数控制。旧行下移与新行浮现用 glide；底色高亮消退用 500ms --ease-out。
用户启用减少动态效果时，新行直接在顶部出现并保留浅色高亮提示，旧行直接就位不滑行。
