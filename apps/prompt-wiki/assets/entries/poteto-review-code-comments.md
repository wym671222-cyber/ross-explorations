# 找出源代码注释掩盖的临时方案

逐条确认注释在解释有效约束、重复描述代码，还是在维护已经过期的例外。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-review-code-comments

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、审查与校验、解决问题

## 原始出处

- Lauren Tan · 禁掉注释，用 /no-comments 除草　https://x.com/poteto/status/2110149626133438732

- Lauren Tan · pstack /no-comments　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/no-comments/SKILL.md

- Lauren Tan · pstack 指南 · 代码与注释治理　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/05-build-and-clean.md

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

## 中文可填写模板 · 按来源整理

只读审查【目录或改动】里的注释。对每条值得处理的内容，标出位置、代码当前行为和它声称解释的原因。区分仍然有效的外部约束、纯粹重复代码的描述，以及临时绕过的缺陷。

列出各自适合的后续动作。例如保留并校对外部限制的证据，建议更清楚的命名，或先用测试重现绕行层隐藏的问题，再规划根因修复。写明影响的调用者和回归检查，先提交可审阅的清单。

## 使用说明

这张卡面向源码注释。AGENTS.md 和技能文档的对照试验有独立条目。
