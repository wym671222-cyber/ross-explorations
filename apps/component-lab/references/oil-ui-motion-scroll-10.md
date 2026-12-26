# 横向卡片

让同一层级的画廊或推荐卡横向顺滑切换，并给桌面与触屏一致的入口。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-scroll-10

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-scroll-10.html?effect=35

## 复现提示词

为【目标界面】实现「横向卡片」。让同一层级的画廊或推荐卡横向顺滑切换，并给桌面与触屏一致的入口。

触屏用原生横向滚动加 scroll-snap-type: x mandatory；桌面补齐左右切换按钮（触屏没有悬停，翻页入口不能只靠 :hover 才显示）。单张卡片悬停上浮不超过 3px。切页时整轨朝同一方向推进，到达首尾时轻轻顶一下（10–12px）再回弹。

动效节奏按以下参数控制。卡片位移用 glide；悬停上浮用 180ms --ease-out。
用户启用减少动态效果时，点击翻页直接切到下一张位置，卡片悬停不上浮。
