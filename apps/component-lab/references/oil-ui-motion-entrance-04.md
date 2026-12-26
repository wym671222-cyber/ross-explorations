# 骨架屏换成内容

把等待占位平滑交接给真实数据，不闪屏、不跳高。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-entrance-04

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-entrance-04.html?effect=24

## 复现提示词

为【目标界面】实现「骨架屏换成内容」。把等待占位平滑交接给真实数据，不闪屏、不跳高。

骨架块与真实卡片在同一网格格子里叠放（grid-area: 1 / 1），尺寸与行高对齐。数据到达前骨架只做柔和明暗呼吸；数据到达后骨架立即停止呼吸并淡出，真实内容在原位直接淡入（位移不超过 4px 或纯淡入），不再做花哨飞入。

动效节奏按以下参数控制。骨架淡出 140ms --ease-exit；真实内容淡入 220ms --ease-out。
用户启用减少动态效果时，骨架静态占位，数据就绪后只做透明度替换。
