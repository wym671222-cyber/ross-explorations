# 3D 倾斜卡片

给单张会员卡、徽章或硬件展示卡一点实体翻转的光泽。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-scroll-08

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-scroll-08.html?effect=33

## 复现提示词

为【目标界面】实现「3D 倾斜卡片」。给单张会员卡、徽章或硬件展示卡一点实体翻转的光泽。

perspective: 800px，最大旋转角度严格控制在 3–4deg 以内。什么时候不该用：里面有可点击按钮、输入框、多行小字的业务卡片绝不用 3D 倾斜，因为倾斜会让文字发虚、按钮热区偏移；同屏最多 1 张展示卡使用。触屏设备不绑陀螺仪也不做触摸倾斜，直接保持平面。

动效节奏按以下参数控制。倾斜角度用 180ms --ease-out；离开回正用 glide。
用户启用减少动态效果时，取消 3D 透视旋转，悬停只加深阴影。
