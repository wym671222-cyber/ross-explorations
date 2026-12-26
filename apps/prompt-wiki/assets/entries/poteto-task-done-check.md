# 给 AI 任务写下能判定成败的验收标准

把目标、验收条件、证据、已知线索和限制写在同一条任务指令里。

收录 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-task-done-check

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、优化提示词、审查与校验

## 原始出处

- 梭哈.AI (@SUOHA_AI) · 配图第 9 点 · 任务要素　https://x.com/SUOHA_AI/status/2127087567157841982

- Lauren Tan · pstack / 任务提示词指南　https://github.com/cursor/plugins/blob/4d5593ed7f5d978ab643800443aad3d8c131d289/pstack/docs/guide/02-poteto-mode.md#what-goes-in-a-prompt

- pstack · MIT 许可与版权声明　https://aiross.wang/apps/prompt-wiki/assets/pstack-LICENSE.txt

- Lauren Tan · pstack 指南 · 安装、配置与试跑　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/01-setup.md

- Lauren Tan · pstack 指南 · 任务描述与命令　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/02-poteto-mode.md

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

## pstack 英文原例 · CSV 导出

/poteto-mode the csv export drops its last row since yesterday's deploy. failing job id is 4812. repro first, then fix. done means the 60k-row fixture exports every row. show me the row counts before and after.

## 中文可填写模板

请处理下面这项任务。

目标：【要改变的行为】
已知线索：【样本、复现步骤或日志】
验收条件：【哪项检查通过就算完成，什么情况算失败】
完成后提供：【实际运行输出、截图、前后数值或最终保存的结果】
执行边界：【需保留的行为、先做的检查、需要我确认的决定】

## pstack 官方英文用例

/poteto-mode add a --json flag to this command. text output stays byte-identical. verify both.

## 使用说明

原例使用 /poteto-mode。普通对话可选中文模板。配图列了四项，上游指南另外列出已知事实，例如复现步骤、日志或样本。
