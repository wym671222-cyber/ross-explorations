# 成就解锁

未解锁的暗色浮雕徽章在达成条件时绕纵轴翻面点亮，金属表面同步掠过一道斜向高光，底部解锁铭文紧随浮现。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-game-02

项目说明　https://aiross.wang/projects/component-lab

类别　移动交互

场景　App

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-game-02.html?effect=118

## 复现提示词

为【目标界面】实现「成就解锁」。未解锁的暗色浮雕徽章在达成条件时绕纵轴翻面点亮，金属表面同步掠过一道斜向高光，底部解锁铭文紧随浮现。

徽章默认呈低饱和灰暗态（opacity: 0.55; filter: saturate(0)）。触发解锁时，徽章用 play() 从 rotateY(-90deg) scale(0.92) 翻转至 rotateY(0deg) scale(1)，切换为暖金青绿配色；同时表层 .badge-sheen 斜向高光带从 -130% 扫到 130%（只扫一次），说明文字晚 80ms 从下方 6px 浮出。

动效节奏按以下参数控制。徽章翻面与点亮用 glide；到位微弹用 pop；底部铭文跟进用 enter（out）。
用户启用减少动态效果时，徽章直接切换为点亮配色并更新解锁说明，不播 3D 翻面与扫光。
