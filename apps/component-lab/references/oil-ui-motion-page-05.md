# 返回时恢复位置

从详情退回列表时直接回到刚才离开的那一行，并给一次柔和的高亮确认。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-page-05

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-page-05.html?effect=48

## 复现提示词

为【目标界面】实现「返回时恢复位置」。从详情退回列表时直接回到刚才离开的那一行，并给一次柔和的高亮确认。

进入详情前记下滚动偏移 scrollTop 与被点行 ID；返回时立刻恢复 scrollTop（不用慢速平滑滚动让用户看一整屏倒带），再把详情面板缩回该行位置，并让该行边框或浅底亮一下（450ms 内淡回常态），帮眼睛重新接上刚才读到的地方。

动效节奏按以下参数控制。详情退场 180ms --ease-exit；原行底色确认脉冲 450ms --ease-out。
用户启用减少动态效果时，滚动位置立刻到位，详情直接淡出，原行浅底高亮后淡回。
