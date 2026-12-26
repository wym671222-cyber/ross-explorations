# 引导页

翻页时主插画与说明文字同向移动，但插画先走且幅度稍大、标题与副文晚 45ms 以更小幅度跟上，形成柔和的前后景视差。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-form-02

项目说明　https://aiross.wang/projects/component-lab

类别　移动交互

场景　App

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-form-02.html?effect=114

## 复现提示词

为【目标界面】实现「引导页」。翻页时主插画与说明文字同向移动，但插画先走且幅度稍大、标题与副文晚 45ms 以更小幅度跟上，形成柔和的前后景视差。

用 stagger([art, title, desc], { gap: 45, from: dir > 0 ? 'left' : 'right', distance: 18, feel: 'glide' }) 驱动当前屏的三个层级按序滑入；底部进度圆点做成独立滑块或通过宽度过渡标明当前页。引导总屏数不超过 3 屏，且右上角始终留「跳过」。

动效节奏按以下参数控制。插画位移用 flow；标题与说明跟进用 glide（错峰 45ms）；底部页码滑块用 snap。
用户启用减少动态效果时，插画与文字只做原位透明度替换，圆点直接切换。
