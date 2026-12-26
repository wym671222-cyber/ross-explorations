# 翻转卡片（带扫光）

把会员卡或藏品凭证翻到背面查看卡号与核验码，翻面途中一道高光掠过卡面，做出硬质卡片迎光翻转的实体感。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-card-03

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-card-03.html?effect=56

## 复现提示词

为【目标界面】实现「翻转卡片（带扫光）」。把会员卡或藏品凭证翻到背面查看卡号与核验码，翻面途中一道高光掠过卡面，做出硬质卡片迎光翻转的实体感。

外层设 perspective: 900px，内层 .flip-inner 设 transform-style: preserve-3d，正反两面均设 backface-visibility: hidden，背面预置 rotateY(180deg)。点击翻面时内层绕纵轴转到 180deg（--spring-glide）；正反两面各铺一层 115deg 斜向白色光泽带，随翻面从 translate: -130% 0 扫到 130% 0，在卡面转过中线时正好反光。

动效节奏按以下参数控制。翻转用 glide；扫光带与翻转同步滑过。
用户启用减少动态效果时，不做 3D 翻转和扫光，正反两面在原位做 150ms 透明度切换。
