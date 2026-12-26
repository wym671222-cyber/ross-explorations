# 液态玻璃按钮

悬停时按钮鼓起，按下时回弹，玻璃边缘折射身后的纹理。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#liquid-glass-ui-button

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/liquid-glass-ui.html?effect=1

对照演示　https://liquidglass.onemorethink.dev/docs/button

## 复用提示词

用 GlassButton 为【主操作】做一个带折射边缘的按键，保留悬停、按压和键盘焦点。用 clear 和 tinted 对比同一操作的材质，确认在有纹理的背景上仍能读清标签。

沿用 bilalgursen 的 MIT 开源实现，通过文档中的 props 与样式定制。原作者文档：https://liquidglass.onemorethink.dev/docs/button
