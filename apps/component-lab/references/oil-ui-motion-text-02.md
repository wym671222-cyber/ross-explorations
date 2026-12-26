# 字符乱码换字

模拟终端解码或翻牌器，从简短的等宽候选字符里快速收敛成目标词。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-text-02

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-text-02.html?effect=101

## 复现提示词

为【目标界面】实现「字符乱码换字」。模拟终端解码或翻牌器，从简短的等宽候选字符里快速收敛成目标词。

用 font-variant-numeric: tabular-nums 或等宽字体锁死字宽；前 60% 时间随机替位，同时从左向右逐位锁定为真实目标字符。什么时候不该用：非技术、非实验室气质的品牌（如人文阅读、母婴、医疗、政务、金融账单）绝不用；报错提示、表单校验、价格与余额数字绝不用，不能让用户怀疑数字是不是算错了。

动效节奏按以下参数控制。总时长控制在 360–480ms 内，从左到右按位锁定。
用户启用减少动态效果时，直接替换为新文案，不播中间随机字符。
