# 叠卡滑走

往哪边甩，顶卡就带着倾角往哪边飞出，底下那张顺势升上顶层接替。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-card-01

项目说明　https://aiross.wang/projects/component-lab

类别　移动交互

场景　App

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-card-01.html?effect=54

## 复现提示词

为【目标界面】实现「叠卡滑走」。往哪边甩，顶卡就带着倾角往哪边飞出，底下那张顺势升上顶层接替。

三张卡叠放，第 2、3 张分别设 scale: 0.95; translate: 0 10px 与 scale: 0.90; translate: 0 20px。按住顶卡横向拖动时位移直连指针，旋转角按 dx * 0.06deg 计算（上限 ±12deg）；位移超过 80px 或点击切换按钮时，顶卡朝该侧飞出（translate: 240px -14px; rotate: 11deg; opacity: 0），结束后移到队尾复位，底下两张用 --spring-glide 放大并上移 10px 补到前面。

动效节奏按以下参数控制。跟手拖拽 0ms；脱手飞出 240ms --ease-exit；底卡递进升起用 glide。
用户启用减少动态效果时，不播放甩出弧线和旋转，直接切换三张卡的前后层级。
