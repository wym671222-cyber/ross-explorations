# 图标变形

让菜单横线与关闭叉号、播放与暂停通过笔画接力看得出是同一个按钮。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-transition-07

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-transition-07.html?effect=18

## 复现提示词

为【目标界面】实现「图标变形」。让菜单横线与关闭叉号、播放与暂停通过笔画接力看得出是同一个按钮。

同一个按钮里的两态如果能共用线条（如汉堡菜单变关闭叉），直接给线条做 translate 和 rotate；形状完全不同时（如播放变暂停、音量变静音），旧图标缩到 0.85 顺时针转 15deg 淡出，新图标从 0.85 逆时针 -15deg 转正并淡入。

动效节奏按以下参数控制。snap。
用户启用减少动态效果时，线条直接切换到目标角度，不播旋转过程。
