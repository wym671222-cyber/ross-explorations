# 重新生成时旧回答收起

交代旧回答被折起替换、新回答从同一位置重新长出，避免整屏突然闪白。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-ai-07

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　工作台

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-ai-07.html?effect=83

## 复现提示词

为【目标界面】实现「重新生成时旧回答收起」。交代旧回答被折起替换、新回答从同一位置重新长出，避免整屏突然闪白。

点击「重新生成」时，旧回答先在 160ms 内向顶部微收（opacity: 0; translate: 0 -6px; scale: 0.985），紧接着容器高度用 grid-template-rows 平滑接住新回答的首段词块，版本切换指示器（如 2 / 2）用 snap 翻页。

动效节奏按以下参数控制。旧回答收拢用 --ease-exit 160ms；新回答展开用 glide。
用户启用减少动态效果时，旧回答与新回答只做 120ms 透明度替换，不播上收位移。
