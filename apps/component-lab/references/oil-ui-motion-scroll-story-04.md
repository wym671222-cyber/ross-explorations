# 文字按滚动揭示

在品牌宣言或核心结论段落，让句子随滚动进度按语义词块由暗（opacity: 0.22）依次点亮到实色（opacity: 1），视线跟着高亮走到句尾。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-scroll-story-04

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-scroll-story-04.html?effect=41

## 复现提示词

为【目标界面】实现「文字按滚动揭示」。在品牌宣言或核心结论段落，让句子随滚动进度按语义词块由暗（opacity: 0.22）依次点亮到实色（opacity: 1），视线跟着高亮走到句尾。

把宣言按语义词组包成 <span class="sr-word">，外层保留完整文本可读性；用 scrub() 和 segment() 按词索引分配进度区间。

动效节奏按以下参数控制。未读词保持 opacity: 0.22（不设为 0，确保用户一眼知道这里有整段话），当前词在局部区间 [i / N, (i + 1.5) / N] 内从 0.22 插值到 1 并伴随 translate: 0 3px → 0 0。
用户启用减少动态效果时，scrub() 定格在 still: 1，所有词直接以 opacity: 1 完整显示。
