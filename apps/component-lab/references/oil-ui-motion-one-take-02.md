# 上传：文件块落成一行，进度条收成对勾

拖入的文件块自己变形落入列表新腾出的一行，行的底色就是进度条，走满后同一块底色向右收拢成圆并画出对勾。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-one-take-02

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　工作台

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-one-take-02.html?effect=63

## 复现提示词

为【目标界面】实现「上传：文件块落成一行，进度条收成对勾」。拖入的文件块自己变形落入列表新腾出的一行，行的底色就是进度条，走满后同一块底色向右收拢成圆并画出对勾。

文件拖入时列表边缘亮起虚线框（data-over="true"）；松手后（data-landed="true"）顶部 .slot 先用 grid-template-rows: 0fr → 1fr 让下方文件顺势让出位置，被拖的文件块 .chip 从带 -3deg 倾角的悬浮卡片直接插值宽高、圆角与坐标落进新行。新行的浅绿底色 .fill 就是进度条（scale: 0 1 → 1 1 非匀速推进）。走满 100% 时，收拢成圆要用 clip-path: inset(上 右 下 左 round 半径)，用 scale 会把圆角拉方：先把 .fill 定在满格 scale: 1 1，再用 clip-path 从整行一路裁到右端状态圆的位置并加深为 #3e5a4b，紧接着圆内画出对勾、百分比向上退场、「2.4 MB · 刚刚」从下方补位。

动效节奏按以下参数控制。列表腾出空行、文件块变形落位、满格底色收拢成圆均用 glide；完成圆环轻弹用 pop；百分比与完成信息上下接力用 out / exit。
用户启用减少动态效果时，列表直接展开新行并显示完成圆标与「2.4 MB · 刚刚」，不播拖拽落位与裁切收拢。
