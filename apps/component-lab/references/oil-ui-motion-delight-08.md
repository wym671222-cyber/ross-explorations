# 太阳变月亮

物理感受：切到夜间时，太阳先把四周的光芒收回圆盘，同时右上角一颗隐形圆滑进来把太阳"咬"成一弯新月，顶栏边角亮起三颗小星，轻轻闪一下便静止。适合场景：日间/夜间模式切换、阅读器护眼夜读开关、睡眠模式。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-delight-08

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-delight-08.html?effect=74

## 复现提示词

为【目标界面】实现「太阳变月亮」。物理感受：切到夜间时，太阳先把四周的光芒收回圆盘，同时右上角一颗隐形圆滑进来把太阳"咬"成一弯新月，顶栏边角亮起三颗小星，轻轻闪一下便静止。适合场景：日间/夜间模式切换、阅读器护眼夜读开关、睡眠模式。

用 SVG <mask> 里的白色底加一颗黑色挖空圆 <circle class="bite"/> 罩住太阳圆盘。日间态下挖空圆停在右上角 (20, 3) 不碰圆盘，8 根光芒 scale: 1；切到夜间态时，光芒缩到 scale: 0.4; rotate: -45deg; opacity: 0，挖空圆用 --spring-snap 滑到 (14.5, 8.5) 把圆盘咬成弯月；旁边的三颗小星错开 40ms 从 scale: 0.5; opacity: 0 亮到 1.15 再停在 1。

动效节奏按以下参数控制。光芒收拢用 180ms --ease-exit；遮罩圆咬入成月用 snap；三颗小星点亮用 420ms --ease-out（只闪一次）。
用户启用减少动态效果时，直接切换弯月遮罩位置与深色底色，不播光芒旋转和小星弹出。
