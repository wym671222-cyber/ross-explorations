# 底部面板与抽屉

明确抽屉贴着哪条屏幕边缘进出，保持空间方向感。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-transition-03

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-transition-03.html?effect=14

## 复现提示词

为【目标界面】实现「底部面板与抽屉」。明确抽屉贴着哪条屏幕边缘进出，保持空间方向感。

从哪边出就往哪边回：底部面板从 translate: 0 100% 滑到 0 0，右侧抽屉从 100% 0 滑到 0 0。用 glide（无过冲阻尼弹簧，前 250ms 走完绝大部分行程），不露底边缝隙；收起时用加速曲线快速退场。

动效节奏按以下参数控制。滑入用 glide；滑出用 200ms --ease-exit。
用户启用减少动态效果时，面板固定在底部原位，只做透明度淡入淡出。
