# 列表增删与重排

分清哪一项走了、哪一项来了、哪些项只是顺移补位。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-transition-05

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-transition-05.html?effect=16

## 复现提示词

为【目标界面】实现「列表增删与重排」。分清哪一项走了、哪一项来了、哪些项只是顺移补位。

离开、加入、留下三者分开：被删项朝操作方向偏 12px、缩到 0.96 并淡出；留下的项用 FLIP（记录旧坐标 top，算出差值赋给 translate，下一帧过渡回 0）滑向新位置；新增项从 0.96 淡入。

动效节奏按以下参数控制。被删项退场用 160ms --ease-exit；其余项补位与新增项进场用 glide。
用户启用减少动态效果时，被删项淡出后其余项直接落位，不做补位滑动。
