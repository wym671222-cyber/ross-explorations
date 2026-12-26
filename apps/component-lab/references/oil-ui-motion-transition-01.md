# 展开收起

看清隐藏内容是从标题下方推开的，不是凭空闪出来的。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-transition-01

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-transition-01.html?effect=12

## 复现提示词

为【目标界面】实现「展开收起」。看清隐藏内容是从标题下方推开的，不是凭空闪出来的。

支持 interpolate-size: allow-keywords 的浏览器可直接过渡 height: 0 到 auto；通用退路用外层 display: grid 把 grid-template-rows 从 0fr 过渡到 1fr，内层 overflow: hidden。内容同时从 opacity: 0; translate: 0 -4px 过渡到位，右侧箭头旋转 180deg。收起比展开快。

动效节奏按以下参数控制。展开用 glide；收起用 --ease-exit 200ms。
用户启用减少动态效果时，直接展开与收起，不做高度与位移过渡。
