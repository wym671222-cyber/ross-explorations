# 拖拽吸附的底部面板

面板跟手上下滑动，松手时同时看当前位置和甩动速度，干脆吸附到「半屏预览」「全屏展开」或「收起」三档之一。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-gesture-04

项目说明　https://aiross.wang/projects/component-lab

类别　移动交互

场景　App

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-gesture-04.html?effect=96

## 复现提示词

为【目标界面】实现「拖拽吸附的底部面板」。面板跟手上下滑动，松手时同时看当前位置和甩动速度，干脆吸附到「半屏预览」「全屏展开」或「收起」三档之一。

设三档吸附位（全开 0px、半屏 56px、低位 104px）。松手时计算预测落点 projectedY = currentY + velocityY * 140（velocityY 单位 px/ms），找离 projectedY 最近的一档吸附过去——哪怕只往下拉了 18px，只要快速一甩（velocityY > 0.5）也直接落到下一档。

动效节奏按以下参数控制。跟手拖拽 transition: none；松手投射吸附用 glide。
用户启用减少动态效果时，面板直接跳到目标档位高度。
