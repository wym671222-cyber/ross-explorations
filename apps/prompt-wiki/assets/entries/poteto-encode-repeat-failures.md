# 把反复出现的错误变成自动检查

为已经重复发生的错误挑选合适的类型、静态检查或脚本，并用样本验证。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-encode-repeat-failures

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、流程自动化、审查与校验

## 原始出处

- 梭哈.AI (@SUOHA_AI) · 正文第 6 节、配图第 12–13 点 · 用代码约束防错　https://x.com/SUOHA_AI/status/2127087567157841982

- Lauren Tan (@poteto) · Your codebase is memory　https://x.com/poteto/status/2109699980248408574

- Lauren Tan · pstack / /principle-encode-lessons-in-structure　https://github.com/cursor/plugins/blob/4d5593ed7f5d978ab643800443aad3d8c131d289/pstack/skills/principle-encode-lessons-in-structure/SKILL.md

- Lauren Tan · 信任 agent 的反金字塔　https://x.com/poteto/status/2111133080526495985

- Lauren Tan · samwise：给代码库除草的园丁 bot　https://x.com/poteto/status/2129302748898484386

- Lauren Tan · /correct：别微观管理，去改环境　https://x.com/poteto/status/2106542593656111276

- Lauren Tan · tibo.dog：把约束编码进文件路径和 lint　https://x.com/poteto/status/2117043478140276847

- Lauren Tan · yminsky 的代码库改造建议　https://x.com/poteto/status/2114626630429913383

- Lauren Tan · 每个团队都需要一个园丁　https://x.com/poteto/status/2090546476464451907

- Lauren Tan · pstack /correct　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/correct/SKILL.md

- Lauren Tan · pstack 指南 · 用 /correct 固化改进　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/09-make-it-yours.md

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

- pstack · Lauren Tan · MIT 许可与版权声明　https://aiross.wang/apps/prompt-wiki/assets/pstack-LICENSE.txt

## 根据帖中方法整理的模板

这是同一个错误的两次记录：【输入、错误结果和正确结果】。找出共同条件，说明它最早能在哪一步被发现。

如果能用数据结构、类型、静态检查或运行时校验阻止它，选一种适合现有项目的做法。用一份触发错误的样本和一份正常样本验证，展示实际运行结果。需要人判断的情形单独列出，并给一个能帮助判断的例子。

## pstack 官方英文用例

/correct agents keep adding new config flags without registering them in the schema

## 按提交和评审记录审计仓库 · 中文整理

回看【最近周期】的代码变更、回退和评审反馈。只留下至少出现两次、可找到原始证据的同类错误。列出最容易被照抄的入口或代码范例。对每类错误提出一个能自动拦截或更早发现它的检查，说明应落在哪个接口、类型、路径、Lint 或测试。

先用两份现存样本走读，分别演示正常用法和误用。提交小步修复计划、影响范围和预期防复发方式。每次例行复查时记录已有检查能否捕捉新样本。

## 使用说明

适用于已经能举出重复失败样本的工作。先给出真实记录，便于比较约束是否会误伤正常情况。
