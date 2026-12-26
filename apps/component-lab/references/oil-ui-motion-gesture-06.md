# 边缘返回手势

从左边缘右滑时，当前详情页随手指往右推开，底下被遮住的上一页从左侧微偏处同步浮现，松手过半即完成返回。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-gesture-06

项目说明　https://aiross.wang/projects/component-lab

类别　移动交互

场景　App

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-gesture-06.html?effect=98

## 复现提示词

为【目标界面】实现「边缘返回手势」。从左边缘右滑时，当前详情页随手指往右推开，底下被遮住的上一页从左侧微偏处同步浮现，松手过半即完成返回。

前景页向右位移 dx 时，底层列表页从 translate: -24% 0; scale: 0.97; opacity: 0.75 同步按比例推向 0 0; scale: 1; opacity: 1（视差系数约 0.25），前景左缘带一道柔和阴影标明层级关系。

动效节奏按以下参数控制。松手完成返回或取消回弹均用 glide。
用户启用减少动态效果时，前后两页不做横向推拉，只做 150ms 原位淡入淡出切换。
