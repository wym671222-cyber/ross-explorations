# 为一个界面动作写动效分镜

把一次点击、拖拽或状态切换写成能由设计与开发共同验收的分镜。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=oil-ui-motion-storyboard

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、问清问题、审查与校验

## 原始出处

- oil-oil · 动效原则与状态连续性　https://github.com/oil-oil/oil-ui/blob/f0febcebb4cefc11069c53bc895c11cb75960f5d/skills/oil-motion-effect/references/principles.md

- oil-oil · 动效检查与逐帧验证　https://github.com/oil-oil/oil-ui/blob/f0febcebb4cefc11069c53bc895c11cb75960f5d/skills/oil-motion-effect/references/check.md

## 根据 Oil UI 开源文档整理

为【界面】中的【动作，例如把商品加入购物袋】写一份交互动效分镜。读者是要实现它的开发者和要验收它的设计师。现有页面、用户目标和约束是【材料】。

先描述动作发生前与完成后，用户分别看见什么。明确这次动作要传达的是操作反馈、对象去向、下一步引导，还是品牌特有的一个时刻。选出贯穿前后状态的主体，例如商品缩略图、按钮底板或列表行。

按“触发 → 起步 → 途中 → 落定”写成表格。每行注明用户操作、哪个元素发生什么变化、从哪里移向哪里、何时显示新内容，以及完成的可见信号。补上快速连点、操作中途取消和业务失败时的行为。

再写一版减少动态效果的反馈方式，保证即使没有位移或缩放，用户也能知道操作结果。最后列三项可以在真实页面动手验证的检查，分别覆盖首次操作、中途反向或重复操作、开启系统减少动态效果。

## 使用说明

适合在选择具体动画或开始写代码之前使用。有实机页面时，把用户操作和逐帧观察结果补到同一份分镜中。
