# 纸飞机飞出

物理感受：点下发送按钮时，按钮里的折纸箭头先向后下方蓄力一压，松手瞬间像纸飞机一样向右上方飞出按钮、留下一道淡淡的尾迹后消散，随后新箭头从下方升起归位。适合场景：聊天发送按钮、评论发布、邮件或工单投递。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-delight-06

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-delight-06.html?effect=72

## 复现提示词

为【目标界面】实现「纸飞机飞出」。物理感受：点下发送按钮时，按钮里的折纸箭头先向后下方蓄力一压，松手瞬间像纸飞机一样向右上方飞出按钮、留下一道淡淡的尾迹后消散，随后新箭头从下方升起归位。适合场景：聊天发送按钮、评论发布、邮件或工单投递。

发送按钮内放一个箭头 SVG 和一条斜向尾迹线。点击时箭头先压到 translate(-2px, 2px) scale(0.88)（offset: 0.2），接着朝右上方飞向 translate(22px, -22px) scale(0.72) 并降下透明度（offset: 0.65），尾迹线同步闪现一次；最后在 offset: 0.68 → 1 从左下方 translate(-10px, 10px) 升回 0 0 原位。

动效节奏按以下参数控制。蓄力下压 90ms --ease-out；破框飞出 380ms cubic-bezier(.22, .8, .36, 1)；新箭头升起归位用 snap。
用户启用减少动态效果时，图标留在原位不动，只更新文案确认已发送。
