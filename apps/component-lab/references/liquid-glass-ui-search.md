# 水滴分层搜索

空搜索框可以长出多个搜索层，输入后汇合成同一组结果。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#liquid-glass-ui-search

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/liquid-glass-ui.html?effect=15

对照演示　https://liquidglass.onemorethink.dev/docs/search

## 复用提示词

用 GlassSearch 查询【两类内容】。在空输入时显示可操作的搜索层，键入后给出实际匹配结果；分别验证空结果、清空和键盘选中。

沿用 bilalgursen 的 MIT 开源实现，通过文档中的 props 与样式定制。原作者文档：https://liquidglass.onemorethink.dev/docs/search
