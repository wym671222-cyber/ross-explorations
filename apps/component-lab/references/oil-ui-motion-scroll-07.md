# 光标高光

用柔和的局部反光勾勒深色或细边框卡片的材质边界。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-scroll-07

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-scroll-07.html?effect=32

## 复现提示词

为【目标界面】实现「光标高光」。用柔和的局部反光勾勒深色或细边框卡片的材质边界。

用卡片上的 CSS 变量 --gx、--gy 控制一层 radial-gradient 伪元素，opacity 在悬停时从 0 升到 1，绝不用一个全屏跟着鼠标跑的大圆球挡视线。什么时候不该用：长篇阅读区、表单输入区、高对比浅底表格不用光标高光，会变成视觉噪点。触屏设备（hover: none）默认隐藏光斑，保持静态边框。

动效节奏按以下参数控制。光斑坐标直连指针；光斑显隐用 180ms --ease-out。
用户启用减少动态效果时，隐藏径向光斑层，悬停只保留边框变亮。
