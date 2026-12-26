# 开关

圆点从一端滑到另一端，标明状态切换方向。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-feedback-02

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-feedback-02.html?effect=4

## 复现提示词

为【目标界面】实现「开关」。圆点从一端滑到另一端，标明状态切换方向。

用过渡（transition）不用关键帧，快速连点时圆点从半路直接折返。按下时圆点先横向拉宽一点（scaleX(1.08)），松开滑过 20px 到另一端。

动效节奏按以下参数控制。圆点位移用 snap；底色用 --ease-out 180ms。
用户启用减少动态效果时，圆点直接跳到新位置，只留底色过渡。
