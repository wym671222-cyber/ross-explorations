# 随陀螺仪轻微倾斜的视差

手机轻微侧倾（或桌面指针移动）时，卡片前景徽章与背景光影产生几像素的错位景深，像握着一张有厚度的实体藏品卡。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-ambient-04

项目说明　https://aiross.wang/projects/component-lab

类别　移动交互

场景　App

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-ambient-04.html?effect=109

## 复现提示词

为【目标界面】实现「随陀螺仪轻微倾斜的视差」。手机轻微侧倾（或桌面指针移动）时，卡片前景徽章与背景光影产生几像素的错位景深，像握着一张有厚度的实体藏品卡。

iOS 权限请求与桌面指针替代：iOS 13+ 必须在用户点击按钮的同步手势回调里调用 DeviceOrientationEvent.requestPermission()，获批后监听 deviceorientation（取 gamma 横倾与 beta 纵倾，夹在 ±20° 映射到 ±8px）；桌面端无陀螺仪或未授权时，自动用容器上的 pointermove 替代。
性能上限与减少动态效果：同屏最多一张陀螺仪视差卡；用 IntersectionObserver 在卡片滚出视口时立刻解绑或暂停更新；低端设备（hardwareConcurrency <= 4）直接降级为静态平面卡片；开启「减少动态效果」时锁定 0px / 0deg 完全静止。

动效节奏按以下参数控制。跟手或跟机身倾角时用指数阻尼（或 flow）平滑；复位用 glide。最大位移严格锁在 ±8px、倾角 ±3.5deg 以内。
用户启用减少动态效果时，不请求陀螺仪、不响应指针位移，前后景始终保持 0 0 静态对齐。
