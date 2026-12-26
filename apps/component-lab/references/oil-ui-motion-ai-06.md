# 停止生成

用户点下「停止」的那一帧立刻截断输出并收住界面，绝不让文字继续往外冒半秒。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-ai-06

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　工作台

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-ai-06.html?effect=82

## 复现提示词

为【目标界面】实现「停止生成」。用户点下「停止」的那一帧立刻截断输出并收住界面，绝不让文字继续往外冒半秒。

点击瞬间立刻取消流式定时器或请求，尾部半截词块直接定格（不倒退删除），紧跟一枚静态的「已停止」浅灰标记，按钮内的方形图标原位缩隐、发送箭头用 --spring-snap 浮出归位。

动效节奏按以下参数控制。按钮按下用 --ease-out 100ms；图标由方形停止块切回发送箭头用 snap。
用户启用减少动态效果时，按钮状态与「已停止」标记直接切换。
