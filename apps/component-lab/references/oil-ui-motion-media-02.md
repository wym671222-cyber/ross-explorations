# 图片查看器

双击哪处就以哪处为焦点放大细看；往下拖拽关闭时背景遮罩随下滑距离同步退淡，松手后图片原路缩回原位缩略图槽位，不是原地淡出消失。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-media-02

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-media-02.html?effect=111

## 复现提示词

为【目标界面】实现「图片查看器」。双击哪处就以哪处为焦点放大细看；往下拖拽关闭时背景遮罩随下滑距离同步退淡，松手后图片原路缩回原位缩略图槽位，不是原地淡出消失。

记录双击或点击坐标 (ox, oy)，换算为相对于图片的焦点位移并放大到 1.85x（--spring-glide）。下滑关闭时，图片随手指位移 translate(dx, dy) 并按 1 - Math.min(0.35, dy / 420) 缩小，遮罩透明度按 1 - dy / 260 同步变淡；松手过阈值（dy > 64px）时调用 flip(viewerImg, thumb, { feel: 'glide' }) 直接把大图缩回列表原缩略图的位置。

动效节奏按以下参数控制。双击焦点放大与松手缩回原位均用 glide；跟手下拉阶段 transition: none。
用户启用减少动态效果时，放大倍率与关闭返回直接切换，不播缩放与飞行轨迹。
