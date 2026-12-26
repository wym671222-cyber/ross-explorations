# 权限请求

不冷不防直接弹浏览器/系统原生权限框，而是让被点击的「开启相机 / 陀螺仪」按钮自己展开成一张前置说明卡，交代清楚为什么需要这项权限，用户点「继续授权」后再调系统接口。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-form-03

项目说明　https://aiross.wang/projects/component-lab

类别　移动交互

场景　App

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-form-03.html?effect=115

## 复现提示词

为【目标界面】实现「权限请求」。不冷不防直接弹浏览器/系统原生权限框，而是让被点击的「开启相机 / 陀螺仪」按钮自己展开成一张前置说明卡，交代清楚为什么需要这项权限，用户点「继续授权」后再调系统接口。

点击触发按钮时，用 flip(card, btn, { feel: 'glide' }) 让说明卡从按钮的实测矩形长出来，内部说明与「继续授权」主按钮用 enter() 晚 50ms 浮现；取消时缩回原按钮。

动效节奏按以下参数控制。从按钮展开成说明卡用 glide；说明条目浮现用 out；收起用 exit。
用户启用减少动态效果时，按钮与说明卡直接原位淡入替换。
