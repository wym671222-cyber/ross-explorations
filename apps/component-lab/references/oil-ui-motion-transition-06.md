# 卡片展开成详情

让用户看清详情面板就是刚才那张卡片长出来的，不是另开一页。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-transition-06

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-transition-06.html?effect=17

## 复现提示词

为【目标界面】实现「卡片展开成详情」。让用户看清详情面板就是刚才那张卡片长出来的，不是另开一页。

只变形状时不做交叉淡化。外框直接用 FLIP 或 scale/translate 从摘要尺寸过渡到展开尺寸，标题和主图保持原节点直接跟着移动，展开后多出来的正文晚 50ms 淡入；收起时正文先在 100ms 内淡出，外框同步缩回。

动效节奏按以下参数控制。外框变形用 glide；补充文字晚 50ms 用 180ms --ease-out 淡入。
用户启用减少动态效果时，直接切换展开尺寸与补充段落，不做放大与位移。
