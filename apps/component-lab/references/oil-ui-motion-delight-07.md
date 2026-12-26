# 吞入（购物袋）

物理感受：商品缩成一颗有速度的小圆，沿向上拱起的抛物线投进右上角购物袋，途中顺着速度方向微拉长；落入袋口那一刹那，购物袋像吞了一口东西似的先向下一沉并横向鼓开，再弹回原位，角标数字从上方落下轻弹。适合场景：电商加入购物袋、素材收入收藏夹、文件归档入盒。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-delight-07

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　电商

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-delight-07.html?effect=73

## 复现提示词

为【目标界面】实现「吞入（购物袋）」。物理感受：商品缩成一颗有速度的小圆，沿向上拱起的抛物线投进右上角购物袋，途中顺着速度方向微拉长；落入袋口那一刹那，购物袋像吞了一口东西似的先向下一沉并横向鼓开，再弹回原位，角标数字从上方落下轻弹。适合场景：电商加入购物袋、素材收入收藏夹、文件归档入盒。

用两层嵌套节点合成弧线：外层 .gulp-fly 走水平位移 dx，内层 i 走垂直位移 dy 并从 scale(1) 缩到 scale(0.34)，中途加一点拉伸 scale(1.14, 0.88)。在飞行抵达袋口的 540ms 处，让购物袋 SVG 做一次吞入形变：translateY(0) scale(1) → translateY(3px) scale(1.18, 0.86) → translateY(-1px) scale(0.95, 1.05) → translateY(0) scale(1)，角标数字由 1 滚成 2。

动效节奏按以下参数控制。抛物线飞行 580ms（横向减速 cubic-bezier(.25, .8, .35, 1)，纵向先上抛再加速下落 cubic-bezier(.6, -0.35, .8, .6)）；袋子吞入回弹 380ms；角标与按钮文字切换用 snap。
用户启用减少动态效果时，不播小圆飞行与袋子形变，点击后直接切换「已加入」与角标 2。
