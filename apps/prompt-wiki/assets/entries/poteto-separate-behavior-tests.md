# 按可观察行为写回归测试

从输入、操作和结果写断言，保留实现可调整的空间。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-separate-behavior-tests

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、审查与校验、解决问题

## 原始出处

- Lauren Tan · yminsky 的代码库改造建议　https://x.com/poteto/status/2114626630429913383

- Lauren Tan · 两条核心原则：质疑前提、测行为不测实现　https://x.com/poteto/status/2097380152703615396

- Lauren Tan · pstack /principle-test-behavior-not-implementation　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/principle-test-behavior-not-implementation/SKILL.md

- Lauren Tan · pstack /tdd　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/tdd/SKILL.md

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

## 中文可填写模板 · 按来源整理

为【变更或已知问题】设计一个能保护实际行为的回归检查。从普通调用者能使用的入口构造输入和操作，断言输出、可观察状态或持久化结果。先证明当前问题能够让这个检查失败，再修改实现并重跑。

如果已有旧断言依赖内部调用顺序、类名或私有状态，说明它原来想保护哪项行为，改用稳定的外部结果表达。补一个关键边界输入。交付前给出失败记录、修复后通过记录和仍未覆盖的行为。

## 使用说明

适合回归、重构和接口改动。历史缺陷有共同规律时可结合「把历史 Bug 变成属性测试」。
