# 空状态

当筛选无结果或列表清空时，温和托底并把视线引向破局按钮。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-entrance-05

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-entrance-05.html?effect=25

## 复现提示词

为【目标界面】实现「空状态」。当筛选无结果或列表清空时，温和托底并把视线引向破局按钮。

空状态不是庆祝时刻，动作要轻：图标或小插画从 scale: 0.96; translate: 0 6px; opacity: 0 落定，说明文字与「清空筛选 / 新建」按钮晚 50ms 跟上。绝不给空状态插画加永久上下漂浮的循环动画。

动效节奏按以下参数控制。插图与文案用 260ms --ease-out；破局按钮晚 50ms 用 snap。
用户启用减少动态效果时，直接显示图标、说明与操作钮。
