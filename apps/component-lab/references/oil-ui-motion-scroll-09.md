# 拖拽惯性

松手后顺着脱手速度滑向最近的停靠点，到头有阻尼回弹。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-scroll-09

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-scroll-09.html?effect=34

## 复现提示词

为【目标界面】实现「拖拽惯性」。松手后顺着脱手速度滑向最近的停靠点，到头有阻尼回弹。

拖拽中直接更新 translate，不加过渡；松手时按位移和速度决定落入上一档还是下一档，若已经处于第一档或最后一档（越界拉拽），拉拽幅度按 0.3 阻尼折算（到头最多 12px），松手立即用 --spring-glide 弹回边界。

动效节奏按以下参数控制。跟手阶段 0ms；松手归位用 glide。
用户启用减少动态效果时，直接切换到目标停靠档位，不做惯性滑行与越界回弹。
