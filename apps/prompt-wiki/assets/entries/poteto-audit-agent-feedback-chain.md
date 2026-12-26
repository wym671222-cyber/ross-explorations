# 审计代码库里防错反馈的覆盖层

给真正发生的错误分配最早能拦下它的位置，把最后的人工抽检留给需要判断的结果。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-audit-agent-feedback-chain

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、审查与校验、分析与决策

## 原始出处

- Lauren Tan · 你不需要「软件工厂」，你需要的是扎实的软件工程与确定性投资　https://x.com/poteto/status/2118613050462728659

- Lauren Tan · 信任 agent 的反金字塔　https://x.com/poteto/status/2111133080526495985

- Lauren Tan · 中心化软件工厂是计划经济，应押注个体卓越　https://x.com/poteto/status/2129382835240710394

- Lauren Tan · Coding is Dead, Long Live Engineering　https://x.com/poteto/status/2014823103239749881

- Lauren Tan · pstack 指南 · 工程原则　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/08-principles.md

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

## 中文可填写模板 · 按来源整理

审计【项目或团队】最近的几次 Agent 返工。把每项返工写成「目标、错误结果、最早出现的位置、目前发现它的方式」。

逐项判断哪一层能给出更早且可重复的反馈：数据结构与 API 边界、类型或 Lint、自动化测试和实际运行、简明规则、人工抽检。对关键风险给一个可以验证的最小改动。按返工频率、影响与验证成本排序，再选两项做试点，并说明如何知道拦截生效。

## 使用说明

想解决一类具体重复错误时，可接着用「把反复出现的错误变成自动检查」。
