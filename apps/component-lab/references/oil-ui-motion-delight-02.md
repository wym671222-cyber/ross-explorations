# 水面涟漪（戳破）

物理感受：心形在手指处像水泡一样鼓起，停顿一瞬后被戳破化开，同一刻把底下的照片像水面一样荡开两圈折射涟漪与波峰反光，再慢慢平复。适合场景：摄影、画作与设计社区的双击点赞，地图落针，灵感画布点亮高光。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-delight-02

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-delight-02.html?effect=68

## 复现提示词

为【目标界面】实现「水面涟漪（戳破）」。物理感受：心形在手指处像水泡一样鼓起，停顿一瞬后被戳破化开，同一刻把底下的照片像水面一样荡开两圈折射涟漪与波峰反光，再慢慢平复。适合场景：摄影、画作与设计社区的双击点赞，地图落针，灵感画布点亮高光。

把图片交给 createWater(canvas, imageUrl, { posX: .5, posY: .55 }) 绘制。双击或点击时，大心形在触点 (x, y) 处从 scale(0.35) 鼓到 scale(1.16, 1.07)（offset: 0.26），回收到 scale(0.97, 1.02)（offset: 0.38）停一瞬，再在 offset: 0.46 → 1 胀大到 scale(1.8) 并加 blur(8px) 化开；在 250ms（戳破那一刻）和 400ms 连续调两次 water.poke(x, y, ...)（主波 amp: 15, wavelength: 30, speed: 0.22，次波 amp: 7, wavelength: 22, speed: 0.18），让波前折射图像并在波峰朝光一侧提亮。

动效节奏按以下参数控制。水泡鼓起用 cubic-bezier(.3, .7, .3, 1)，戳破散开用 cubic-bezier(.45, 0, .9, .55)，总长 560ms；水面折射由 ../assets/water.js 逐帧驱动。
用户启用减少动态效果时，water.js 内置判断 prefers-reduced-motion: reduce，开启时不画水波、不播大心形爆开，只直接切换下方点赞状态。
