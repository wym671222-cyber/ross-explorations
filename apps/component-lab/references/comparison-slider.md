# 可拖动的前后对比

拖动分割线，在一个画面里比较暖色与冷色。可以复用到修图、界面改版与前后对照。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#comparison-slider

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/comparison-slider.html

## 提示词

给我写一个可嵌入网页的前后对比组件，素材是【两张同构图图片或两种视觉状态】。让第二层覆盖第一层，用一个 CSS 自定义属性同步改变裁剪位置和竖线位置。初始分割线位于画面略偏右的位置，横向拖动时底下的两套画面保持固定。

使用原生 range 输入处理鼠标、触摸和方向键操作。让输入有可理解的名称、当前百分比和可见焦点反馈。画面两侧显示简明状态名，控件在窄屏可用。核对分割线走到 0% 与 100% 时的边界显示。

如果暂时没有素材，用代码绘制同一片沙丘的暖色和冷色版本。交付无需外部依赖的 HTML 文件。
