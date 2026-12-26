# 把隐式状态机画出来并验证不变量

把事件、状态转换和边界条件列清，验证模型是否对应真实产品行为。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-model-state-machines

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、审查与校验、分析与决策

## 原始出处

- Lauren Tan · /statechart 稳定版　https://x.com/poteto/status/2115880102601101414

- Lauren Tan · 状态机建模 + 流程图提示词　https://x.com/poteto/status/2119521036660314339

- Lauren Tan · 形式方法的能力边界与分层　https://x.com/poteto/status/2118416074601545968

- Lauren Tan · pstack /create-formal-verification-skill　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/create-formal-verification-skill/SKILL.md

- Lauren Tan · pstack /statechart　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/statechart/SKILL.md

- Lauren Tan · pstack 指南 · 验证与交付　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/06-verify-and-ship.md

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

## 中文可填写模板 · 按来源整理

对【子系统】建模。使用真实入口、代码和用户流程确认初始状态、事件、守卫条件、转换后的可见结果，以及错误、重试、并发和回收路径。给关键路径画状态图，并标注每条转换对应的实现位置。

列出模型假设和最重要的不变量。适合时用项目已有的模型检查器验证；能穷举的就给输入域和结果。出现反例时，记录从起点到违反性质的事件序列，再用真实测试或运行证据核对。最后列出模型能证明的条件，以及需要产品判断或现实验证的边界。

## Lauren Tan · X 原帖英文用例

use /create-formal-verification-skill to model these state machines, one skill per subsystem. and use /statechart to visualize my most important user flows

## 使用说明

适合状态同步、任务队列、缓存生命周期等出错后代价较高的模块。
