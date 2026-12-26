# 星光一闪

物理感受：进度圆环走满后，圆环自己向内收拢并折成一枚对勾；对勾画完的那一刻，向四周轻轻迸出 6 颗极细的光点，短距离散开、闪一下便在半秒内消散。适合场景：上传文件完成、里程碑达成、导出或校验全部通过。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-delight-10

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-delight-10.html?effect=76

## 复现提示词

为【目标界面】实现「星光一闪」。物理感受：进度圆环走满后，圆环自己向内收拢并折成一枚对勾；对勾画完的那一刻，向四周轻轻迸出 6 颗极细的光点，短距离散开、闪一下便在半秒内消散。适合场景：上传文件完成、里程碑达成、导出或校验全部通过。

用同一个 SVG 承载圆环 <circle>（stroke-dasharray: 63）与对勾 <path>（stroke-dasharray: 18）。触发后圆环先从 stroke-dashoffset: 63 走满到 0 并微缩到 0.92，紧接着在 240ms 处画出中央对勾；对勾落笔同时，外围 6 颗按 60deg 排布的 4px 小光点从半径 8px 推到 21px、透明度由 1 归 0（只闪一次）。

动效节奏按以下参数控制。圆环走满 340ms --ease-out；对勾画出 220ms 240ms --ease-out；6 颗光点散开 460ms cubic-bezier(.2, .8, .3, 1)。
用户启用减少动态效果时，圆环与对勾直接显示为完成态，不播描边与星光散开。
