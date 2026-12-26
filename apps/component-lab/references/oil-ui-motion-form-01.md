# 多步表单

点「下一步」时新步骤从右侧滑入、旧步骤向左退去（点「上一步」方向反转），同时卡片外框高度平滑过渡到新步骤所需的高度，不把底部按钮生硬顶跳。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-form-01

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-form-01.html?effect=113

## 复现提示词

为【目标界面】实现「多步表单」。点「下一步」时新步骤从右侧滑入、旧步骤向左退去（点「上一步」方向反转），同时卡片外框高度平滑过渡到新步骤所需的高度，不把底部按钮生硬顶跳。

切换步骤前先用 measure(card) 记录当前卡片尺寸，更新步骤 DOM 后调用 flip(card, first, { feel: 'glide' })（或过渡容器高度）让外框平滑伸缩；新步骤面板根据前进/后退方向调用 enter(pane, { from: dir > 0 ? 'left' : 'right', distance: 16, feel: 'glide' })。

动效节奏按以下参数控制。外框高度变化与步骤内容滑动均用 glide。
用户启用减少动态效果时，外框直接切到新高度，步骤内容只做原位淡入。
