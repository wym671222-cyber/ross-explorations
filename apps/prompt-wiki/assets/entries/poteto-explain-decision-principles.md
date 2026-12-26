# 让 Agent 说明哪条工程原则改变了决策

从具体选择回看所用原则，核对它改变了哪项做法和对应证据。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-explain-decision-principles

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、审查与校验、分析与决策

## 原始出处

- Lauren Tan · 让 agent 报出它用了哪条原则　https://x.com/poteto/status/2110496830429839869

- Lauren Tan · pstack 指南 · 工程原则　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/08-principles.md

- Poteto.fyi · 24 条工程原则　https://poteto.fyi/pstack/#principles

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

- pstack · Lauren Tan · MIT 许可与版权声明　https://aiross.wang/apps/prompt-wiki/assets/pstack-LICENSE.txt

## 中文可填写模板 · 按来源整理

审阅【方案或已完成的改动】。请列出真正在本次起作用的工程原则。每项都给对应决定、原可选做法、最终选择、可指向的证据和剩余代价。设计文档、代码或验收记录能查到时附具体位置。

从下列参考原则按需选用，遇到多条原则同时适用时说明如何取舍。没有影响本次决定的原则可以略过。

- Laziness Protocol — 先找删减或简化的办法，给出能够完整解决问题的最小设计。
- Foundational Thinking — 先明确核心数据形态、归属与约束，再写逻辑。
- Redesign from First Principles — 把新约束当作设计自始就有的条件，重新推导结构。
- Attack the Premise — 提取几次失败修法共享的前提，并直接做一项能证伪它的检查。
- Subtract Before You Add — 先识别可以退役的重复入口和适配层，再决定剩余设计。
- Minimize Reader Load — 减少中间层和隐藏状态，让接手者能沿一条明确的路径理解行为。
- Outcome-Oriented Execution — 明确目标结构，移除确认已弃用的迁移过渡层。
- Experience First — 以使用者是否顺利达成目的来验证设计选择。
- Exhaust the Design Space — 难以判断的设计做两三个能运行的候选，拿结果对照。
- Build the Lever — 把反复手做的验证或处理写成别人能重跑的工具。
- Model the Domain — 把散落的同类规则归到能表示业务含义的结构。
- Boundary Discipline — 在输入跨边界处验证，内部沿用已经约束好的数据。
- Type System Discipline — 调整类型，使不应出现的业务状态不能被正常表示。
- Make Operations Idempotent — 模拟消息重试，确认重复执行会收敛到同一状态。
- Migrate Callers Then Delete Legacy APIs — 先迁移并验收调用方，再移除停止支持的旧入口。
- Separate Before Serializing Shared State — 并行工作先减少共享写入，确需共享时再设计协调。
- Prove It Works — 通过真实入口运行产物，交付可复看的证据。
- Fix Root Causes — 用可重复的现象对照原因，保护修复后行为。
- Sequence Work into Verifiable Units — 每一小步都有独立检查和完成信号。
- Test Behavior, Not Implementation — 断言外部可观察的行为，避免内部细节耦合。
- Explain the Number — 说清量了什么、受什么限制，以及独立复跑的办法。
- Guard the Context Window — 把大量材料的检索和核对分工，保留有出处的结论。
- Never Block on the Human — 推进已授权的可逆工作，把真正需要决定的事项清楚列出。
- Encode Lessons in Structure — 把典型重复错误变成可执行的检查或结构约束。

## pstack 官方英文用例

apply prove it works. run the real import flow and show me the written records.

## pstack 英文原文 · 汇报决策依据

In your reply, name each principle that shaped a decision and the specific choice it changed.

## 使用说明

包含 pstack 的 24 条原则及按用途整理的中文用法。也可以复制官方英文例句，直接指出某处做法。
