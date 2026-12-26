# 先对齐跨工具记录，再让 Bot 自动处理

给每个字段明确可信来源和稳定标识，先用历史样本走通冲突与重复。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-reconcile-records-across-tools

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、流程自动化、审查与校验

## 原始出处

- Lauren Tan · Automate Anything with Grok Bot　https://x.com/poteto/status/2123159537016533493

- Peter Yang · We Built Grok Bot. Here Are Our 14 Best Bots　https://www.youtube.com/watch?v=xZ5TEaleUdg

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

## 中文可填写模板 · 按来源整理

梳理【业务流程】在【系统 A、B、C】里的记录。列出关键字段、业务唯一标识、每个字段的权威来源、取数时间、缺项的回退路径与需要人工判断的冲突。用稳定键把同一业务事实串起来。

用历史样本演练来源不一致、更新滞后、只完成一半，以及同一事件再到一次。先生成可审查的对账表和异常处理计划。写入前输出待更新目标、字段、去重方式、验证读回和恢复方法。

## 使用说明

适合工单、课程预约、文档状态或其他跨工具交接。准备一组冲突数据和一组正常记录。
