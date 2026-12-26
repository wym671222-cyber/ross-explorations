# 离开电脑前给 Agent 一份可验收的任务约定

写清完成测试、隔离范围和可自主决定的事，回来能从决策记录核对结果。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-overnight-contract

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、流程自动化、审查与校验

## 原始出处

- Lauren Tan · pstack 指南 · 可验收的长任务　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/07-overnight.md

- Lauren Tan · pstack /figure-it-out　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/figure-it-out/SKILL.md

- Lauren Tan · pstack /show-me-your-work　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/show-me-your-work/SKILL.md

- Lauren Tan · pstack 指南 · 使用示例　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/10-recipes-and-pitfalls.md

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

- pstack · Lauren Tan · MIT 许可与版权声明　https://aiross.wang/apps/prompt-wiki/assets/pstack-LICENSE.txt

- 硅谷风哥 ·《分享我整理的20 个神级提示词》　https://www.xiaohongshu.com/explore/6b177b22000000000d030927

## 中文可填写模板 · 按来源整理

我将在【时间段】离开。请在【工作区、分支或测试环境】持续完成【目标】。完成的判据是【具体测试、输出或数据检查】通过，并交付【产物和实际证据】。

在已授权的文件和操作范围内自行排查、重试和记录决策。遇到权限变化、外发、正式上线、不可恢复改动或耗尽【时间 / 成本预算】时，先保留现场并记录阻塞。结束时用清单给我重跑步骤、决策理由、未验证项和下次接手位置。

## pstack 官方英文用例

/poteto-mode im going to bed. migrate every caller to the new parser in a fresh worktree off <base>.
done means zero old callers, all parser fixtures pass, old api deleted.
keep a decision log. don't ask me before committing.
/loop until done. if you're truly stuck after a few hours, stop and write up why.

## 第 6 张图 · 13 配图原文 · 睡前一行版

这个项目就完完整整交给你了。只有花钱、删东西、改方向这类事来问我，其余你自己拿主意。我去睡了，靠你了。

## 使用说明

适合提供明确的完成命令和可回退工作区后使用。pstack 英文用例的自由提交范围由使用者按实际项目约定。
