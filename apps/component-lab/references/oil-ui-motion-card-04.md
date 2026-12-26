# 环形轮播

五张画册卡排在一圈看不见的圆环上，正面一张最大最亮，点右侧那张，整圈顺着圆弧转到面前。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-card-04

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-card-04.html?effect=57

## 复现提示词

为【目标界面】实现「环形轮播」。五张画册卡排在一圈看不见的圆环上，正面一张最大最亮，点右侧那张，整圈顺着圆弧转到面前。

按每张卡离当前主卡的环形步差 d（取 -2, -1, 0, 1, 2）赋位：正面（d = 0）translate: 0 0; scale: 1; rotateY(0deg); opacity: 1; z-index: 3；左右邻卡（d = ±1）translate: ±76px 4px; scale: 0.85; rotateY(∓16deg); opacity: 0.72; z-index: 2；后排（d = ±2）translate: ±120px 10px; scale: 0.72; rotateY(∓26deg); opacity: 0.34; z-index: 1。点侧卡或「转到下一张」时更新每张卡的 data-slot，整圈用 --spring-glide 同步换位。

动效节奏按以下参数控制。整圈转位与景深缩放用 glide。
用户启用减少动态效果时，去掉 rotateY 和平移过渡，点击后直接切换各槽位的卡片。
