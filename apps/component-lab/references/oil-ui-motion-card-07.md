# 卡片悬停倾斜与光泽

指针掠过单张展品卡或纪念卡时，卡面迎着指针轻微侧倾，同时一束柔光沿倾角在表层游走。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-card-07

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-card-07.html?effect=60

## 复现提示词

为【目标界面】实现「卡片悬停倾斜与光泽」。指针掠过单张展品卡或纪念卡时，卡面迎着指针轻微侧倾，同时一束柔光沿倾角在表层游走。

把微倾与表层光泽合在一张实体卡上：perspective: 800px，最大倾角严格控制在 ±3.5deg 以内（悬停默认 --rx: 3deg; --ry: -3deg，随指针移动实时换算），同时用 --gx、--gy 控制表层径向柔光的位置。按下时缩到 0.985。多行正文卡片或密集列表不用；触屏设备（hover: none）自动关闭倾斜与光泽。

动效节奏按以下参数控制。悬停倾斜与光泽移动用 180ms --ease-out；移开回正用 glide；按下用 100ms --ease-out。
用户启用减少动态效果时，关闭 3D 透视旋转与径向光泽，悬停只保留边框提亮。
