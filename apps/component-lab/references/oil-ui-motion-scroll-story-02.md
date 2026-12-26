# 横向滚动

在纵向页面中辟出一段粘性画廊，把纵向滚动距离 1:1 映射为卡片轨道的水平推进，让三四张并列作品或流程步骤像胶片一样横向滑过。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-scroll-story-02

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-scroll-story-02.html?effect=39

## 复现提示词

为【目标界面】实现「横向滚动」。在纵向页面中辟出一段粘性画廊，把纵向滚动距离 1:1 映射为卡片轨道的水平推进，让三四张并列作品或流程步骤像胶片一样横向滑过。

用 scrub() 计算 0–1 进度 p，把 .hscroll-track 的 translate 设为 ${-maxShift * p}px 0；同时提供「下一幕」按钮供键盘与无滚轮环境切换。

动效节奏按以下参数控制。外层高 240vh，内层 sticky；轨道总位移 -(track.scrollWidth - viewport.clientWidth)，随 scrub（follow: 0.16）平滑插值，顶部进度指示同步从 0% 推到 100%。
用户启用减少动态效果时，外层高度恢复 auto，.hscroll-track 改为 flex-wrap: wrap 直接平铺展示全部卡片。
