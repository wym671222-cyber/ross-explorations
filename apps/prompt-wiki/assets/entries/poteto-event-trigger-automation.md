# 把定时轮询改成可去重的事件触发

用真实事件叫醒流程，为重复、乱序和中途失败设计一致的处理结果。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-event-trigger-automation

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、流程自动化、解决问题

## 原始出处

- Lauren Tan · 把 routine 改成事件驱动　https://x.com/poteto/status/2127826975704088770

- Lauren Tan · Grok Bot 高质量 bot 与团队管理指南　https://x.com/poteto/status/2116576229319233596

- Lauren Tan · Automate Anything with Grok Bot　https://x.com/poteto/status/2123159537016533493

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

## 中文可填写模板 · 按来源整理

审阅【现有轮询任务】。用最近的触发历史区分有实际工作和空跑，找出能够表示新工作到达的事件源、字段和过滤条件。

为每次处理设计稳定去重键、已完成标记、可安全重试的步骤和例外恢复方式。演示同一事件到达两次、事件乱序、处理到一半失败时会发生什么。先在测试范围对比旧任务与新方案的延迟、漏单和操作次数，再给切换及回退办法。

## 使用说明

提供旧任务的执行频率、触发记录和业务唯一键。事件源不稳定时保留补查方案。
