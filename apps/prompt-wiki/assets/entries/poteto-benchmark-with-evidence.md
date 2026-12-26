# 复核性能收益与测量口径

把耗时、吞吐和资源变化放回同一个基线，检查数字是否能复现。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-benchmark-with-evidence

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、审查与校验、分析与决策

## 原始出处

- Lauren Tan · 在提示词里撒“empirical”　https://x.com/poteto/status/2127183911050690606

- Lauren Tan · pstack /benchmark-checklist　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/benchmark-checklist/SKILL.md

- Lauren Tan · pstack 指南 · 验证与交付　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/06-verify-and-ship.md

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

## 中文可填写模板 · 按来源整理

复核【性能结果】。先写明测量的用户动作、单位、输入数据、并发、环境、起止点和资源预算。用同一条件测基线与改动版；分别记录需要区分的冷启动和预热状态，重复运行并保留每次结果。

说明提速指的是延迟、吞吐还是省掉的工作。检查瓶颈是否转移、是否遗漏了失败请求或后台成本，以及正确性和输出是否相同。输出前后对照表、可复跑命令、变化可能成立的范围和仍待确认的结论。

## 使用说明

可把原评估的脚本、原始日志和声称的收益贴在同一对话里。
