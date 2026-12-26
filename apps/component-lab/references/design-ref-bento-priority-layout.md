# Bento 主卡切换

切换产品叙事重心，看主卡跨列、次卡让位，验证相同内容在不同推广目标下的阅读顺序。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#design-ref-bento-priority-layout

项目说明　https://aiross.wang/projects/component-lab

类别　网页风格

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/design-ref-bento-priority-layout.html

## 复用提示词

为【产品特性】设计一个可切换主角的 Bento 区块。把可选主题放在网格上方，用点按切换主卡。主卡在宽屏占两列，留给产品价值和演示，其余卡片对齐在相同网格线上。狭窄时将主卡移到首位，次卡可并排或堆叠。切换只改变内容优先级与排列，保留相同的数据和功能。用 aria-pressed 标出当前重心，确保键盘操作不会丢失焦点。
