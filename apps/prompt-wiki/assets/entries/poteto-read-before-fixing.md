# 先读懂模块，再定位它为什么坏了

用代码追踪当前机制，再用历史和日志找异常从哪一次变化开始。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-read-before-fixing

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、解决问题、学习探索

## 原始出处

- Lauren Tan · “小修补”有害　https://x.com/poteto/status/2121646643124809848

- Lauren Tan · pstack /how　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/how/SKILL.md

- Lauren Tan · pstack /why　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/why/SKILL.md

- Lauren Tan · pstack 指南 · 读懂代码与决策　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/03-understand.md

- Lauren Tan · pstack 指南 · 使用示例　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/10-recipes-and-pitfalls.md

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

- pstack · Lauren Tan · MIT 许可与版权声明　https://aiross.wang/apps/prompt-wiki/assets/pstack-LICENSE.txt

## 中文可填写模板 · 按来源整理

先调查【陌生模块或异常】，本轮交付一份可核对的排查结果。沿真实入口追一遍数据怎么来、由谁改动、结果写到哪里。画出关键边界和最相关调用点，注明文件或命令。

把时间线对齐到相关提交、配置变化或可复现时刻。提出两个可能解释，指出能区分它们的观察和可低成本执行的验证。写出最可信的根因、尚缺的证据和修复候选，等待确认后进入实现。

## pstack 官方英文用例

use /how first to understand how this initialization works. then use /why to figure out why it broke recently.

## pstack 官方英文用例 · 打开只读新任务

/poteto-mode new task. figure out why the cache entry survives logout. don't change any code yet.

## 使用说明

接手旧系统、初始化失败或近期回归时使用。确认根因再按需开修复。
