# 玻璃滑动确认

把玻璃滑块拉到末端才触发确认，提前松开会弹回起点。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#liquid-glass-ui-slide-to-confirm

项目说明　https://aiross.wang/projects/component-lab

类别　移动交互

场景　App

可运行演示　https://aiross.wang/apps/component-lab/demos/liquid-glass-ui.html?effect=5

对照演示　https://liquidglass.onemorethink.dev/docs/slide-to-confirm

## 复用提示词

用 GlassSlideToConfirm 演示【需要明确确认的操作】。把拖到终点设为确认条件，拖到一半松手应复位，完成后给出明确状态。用模拟操作验收触控与键盘。

沿用 bilalgursen 的 MIT 开源实现，通过文档中的 props 与样式定制。原作者文档：https://liquidglass.onemorethink.dev/docs/slide-to-confirm
