# Bento 断点重排

一键缩小布局容器，在同一画幅比较电脑与手机编排，比较主卡、操作卡和旁证在窄屏时的顺序。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#design-ref-bento-mobile-reflow

项目说明　https://aiross.wang/projects/component-lab

类别　网页风格

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/design-ref-bento-mobile-reflow.html

## 复用提示词

把【活动简介、行动入口、时间、地点】做成四张 Bento 卡片。用容器查询响应可用宽度。宽时主卡与行动卡占不同跨度，信息卡分列，窄时让主卡和行动卡依次完整出现，再并排放时间与地点。做一个能缩小演示容器的视口控件，核对布局的阅读顺序、文字换行和留白，不需调整浏览器窗口。使用相同的 DOM 顺序呈现手机布局和键盘阅读顺序。
