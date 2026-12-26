# 用实际用例审架构，再拆成可验证的步骤

先写调用者怎样使用，再用证据清掉架构假设，并为每一步标出验收条件。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-design-verifiable-plan

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、分析与决策、解决问题

## 原始出处

- Lauren Tan · The Complete Guide to pstack Pt. 2　https://x.com/poteto/status/2097732320606507506

- Lauren Tan · pstack /architect　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/architect/SKILL.md

- Lauren Tan · pstack /principle-attack-the-premise　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/principle-attack-the-premise/SKILL.md

- Lauren Tan · pstack 指南 · 设计与计划　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/04-design.md

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

- pstack · Lauren Tan · MIT 许可与版权声明　https://aiross.wang/apps/prompt-wiki/assets/pstack-LICENSE.txt

## 中文可填写模板 · 按来源整理

为【设计目标】提出一份可评审方案。先读当前架构、最接近的用例和限制，写一段调用者从入口取得结果的示例。指出现有方案共享的假设，用代码证据或小型原型验证会改变选择的那几项。

说明状态和校验放在哪里、失败怎么交接、原有调用者受何影响。把方案按依赖拆为能单独验证的小步，写出每步的交付物、检查和回退点。把实验无法判定的产品选择列在最后，交付方案后再进入实现。

## pstack 官方英文用例

/poteto-mode turn this design into a plan. small verifiable PRs, each with its own verification steps.

## 使用说明

适用于新接口、替换旧框架或需要多步实施的设计。
