# 文字逐行出现

让大标题按阅读节奏一行行浮现，不拆碎字词。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-entrance-02

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-entrance-02.html?effect=22

## 复现提示词

为【目标界面】实现「文字逐行出现」。让大标题按阅读节奏一行行浮现，不拆碎字词。

按“行”或“意群块”包裹，不按单字拆 <span>。每行外层套一个 overflow: hidden 的行槽，内层从 translate: 0 14px; opacity: 0 升到原位，可配 blur(3px) → blur(0) 增加柔和感。保持完整句子可被读屏软件连读、可被鼠标整句拖选复制。

动效节奏按以下参数控制。每行 380ms --ease-out，行间错开 60ms。
用户启用减少动态效果时，去掉位移与模糊，整段文字直接显示。
