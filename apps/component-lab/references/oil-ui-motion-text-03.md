# 无缝跑马灯

展示连续的合作伙伴标识或灵感贴片流；鼠标移上去看细节时平滑减速到慢速巡航，而不是猛地急刹卡死。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-text-03

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-text-03.html?effect=102

## 复现提示词

为【目标界面】实现「无缝跑马灯」。展示连续的合作伙伴标识或灵感贴片流；鼠标移上去看细节时平滑减速到慢速巡航，而不是猛地急刹卡死。

内容复制一份拼成两段完全相同的轨道，位移满一段宽度 halfWidth 时无缝折返（x %= halfWidth）；用 requestAnimationFrame（或 Web Animations playbackRate）插值当前速度 v += (targetV - v) * 0.12。什么时候不该用：警告通知、用户必须读完的操作说明、后台工作台与表单页绝不用跑马灯；同一页面严禁出现两条以上同时滚动的跑马灯。

动效节奏按以下参数控制。常态匀速推进，悬停时用指数阻尼在 280ms 内把速度倍率平滑降到 0.25，移开后平滑恢复到 1。
用户启用减少动态效果时，停止自动滚动，允许横向静态浏览。
