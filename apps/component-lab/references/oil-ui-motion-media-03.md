# 视频封面到播放

点下视频封面上的播放按钮时，封面容器本身直接扩展成播放器舞台，播放按钮顺势化开，控制栏从底边浮现，不弹新窗口、不闪黑屏。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-media-03

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-media-03.html?effect=112

## 复现提示词

为【目标界面】实现「视频封面到播放」。点下视频封面上的播放按钮时，封面容器本身直接扩展成播放器舞台，播放按钮顺势化开，控制栏从底边浮现，不弹新窗口、不闪黑屏。

列表态与播放态共用同一个舞台或用 flip(player, cover, { feel: 'glide' }) 从封面实测矩形插值到播放器矩形。点击时，中央圆形播放钮放大 1.08 倍并淡出，容器外框从紧凑封面撑开为 16:9 播放画幅，底部进度控制条晚 60ms 从下方 8px 滑入。收起时控制条先隐藏，播放器缩回封面原位。

动效节奏按以下参数控制。封面容器展开成播放器用 glide；顶部标题与底部控制栏晚 60ms 用 enter（out）浮现。
用户启用减少动态效果时，封面与播放器直接原位切换，不播外框撑开变形。
