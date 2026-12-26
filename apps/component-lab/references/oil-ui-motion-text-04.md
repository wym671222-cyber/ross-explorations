# 数字计数

金额、指标或点赞数更新时，体现数值的增减方向与幅度。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-text-04

项目说明　https://aiross.wang/projects/component-lab

类别　数据可视化

场景　工作台

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-text-04.html?effect=103

## 复现提示词

为【目标界面】实现「数字计数」。金额、指标或点赞数更新时，体现数值的增减方向与幅度。

全程锁定 font-variant-numeric: tabular-nums 防止千分位与小数点左右抖动；不从 0 开始漫长地往上跑，而是从旧值（或目标值的 82%）起跳，在 480ms 内干净收尾。什么时候不该用：页码、版本号、日期年份、手机号、订单号这类非度量标识绝不做数字递增动画；高频每秒刷新多次的表格只在变动的单元格闪一下底色，不做连续滚字。

动效节奏按以下参数控制。小步长（+1 / -1）用单列上下翻滚 snap；大跨度数值变更用 480ms cubic-bezier(0.22, 1, 0.36, 1) 插值。
用户启用减少动态效果时，直接显示更新后的最终数值。
