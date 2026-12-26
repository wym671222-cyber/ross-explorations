# 遮罩式转场

当前后两页结构完全不同时，用幕布一扫而过干净切场。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-page-03

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-page-03.html?effect=46

## 复现提示词

为【目标界面】实现「遮罩式转场」。当前后两页结构完全不同时，用幕布一扫而过干净切场。

用一层 scaleX(0 → 1) 的纯色遮罩从左向右合拢（transform-origin: left），刚盖满时立刻切换底下内容，紧接着把 transform-origin 换到 right 并缩回 scaleX(0) 揭开新页。普通高频后台切换不用遮罩转场，只留给品牌专题或大模式切换。

动效节奏按以下参数控制。遮罩扫入 220ms --ease-in-out；遮罩扫出 260ms --ease-out，总长不超过 480ms。
用户启用减少动态效果时，隐藏幕布层，点击后直接替换场景内容。
