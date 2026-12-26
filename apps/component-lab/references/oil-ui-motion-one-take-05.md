# 跨页的视图过渡一镜到底

在跨路由或跨页面的切换中，让被点的那件封面与标题直接飞向新页面的主视觉槽位，消除页面刷新或路由硬切的割裂感。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-one-take-05

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-one-take-05.html?effect=66

## 复现提示词

为【目标界面】实现「跨页的视图过渡一镜到底」。在跨路由或跨页面的切换中，让被点的那件封面与标题直接飞向新页面的主视觉槽位，消除页面刷新或路由硬切的割裂感。

给前后两屏代表同一物件的封面图和标题赋予同一对 view-transition-name（如 vt-vessel-cover、vt-vessel-title），持久顶栏固定为 vt-header。同页路由切换调用 document.startViewTransition(() => updateDOM())，多页同源跳转在 CSS 声明 @view-transition { navigation: auto; }。不支持时的退路：先检查 'startViewTransition' in document && !matchMedia('(prefers-reduced-motion: reduce)').matches；不支持时，同页直接走共享容器类名过渡（主角位移缩放 + 其余内容淡入淡出），跨页直接放行浏览器原生跳转，绝不拦截链接做慢速白屏等待。

动效节奏按以下参数控制。共享主图变形用 flow（或 380ms --ease-out）；旧页非共享背景 180ms --ease-exit 退去，新页正文晚 60ms 滑入。
用户启用减少动态效果时，关闭 @view-transition 与 startViewTransition，直接切换目标路由内容。
