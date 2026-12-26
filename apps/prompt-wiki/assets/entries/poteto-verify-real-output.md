# 让 Agent 实跑任务并交出证据

按用户真实路径操作，用截图、输出或读回确认交付结果。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-verify-real-output

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、审查与校验、解决问题

## 原始出处

- Lauren Tan · 对抗式 Review 往往浪费 Token，不如做实证 + 形式化验证　https://x.com/poteto/status/2117437607940681849

- Lauren Tan · 在提示词里撒“empirical”　https://x.com/poteto/status/2127183911050690606

- Lauren Tan · 验证闭环是 agentic loop 的入口　https://x.com/poteto/status/2109436202554372476

- Lauren Tan · The Complete Guide to pstack Pt. 1　https://x.com/poteto/status/2094457600259842065

- Lauren Tan · pstack 指南 · 验证与交付　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/06-verify-and-ship.md

- Lauren Tan · pstack 指南 · 使用示例　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/10-recipes-and-pitfalls.md

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

- pstack · Lauren Tan · MIT 许可与版权声明　https://aiross.wang/apps/prompt-wiki/assets/pstack-LICENSE.txt

## 中文可填写模板 · 按来源整理

请验收【功能、修复或迁移】，使用【CLI、API 或 UI 的实际入口】。先写下预期行为和完成条件，再用一组正常输入和一个代表性的失败或边界输入操作成品。能复查旧问题时，用同样步骤比较修复前后。

交付操作步骤、实测结果和可复看的证据。界面功能可用截图、录屏或保存后的读回；命令或数据流程用实际输出和断言。每条结论标明对应的证据。暂时跑不了的步骤写明卡在哪个前提，以及哪条结论仍待验证。

## pstack 官方英文用例

apply prove it works. show me the real output, not the build log.

## Lauren Tan · 英文短句

prove empirically

## 使用说明

修复或开发完成后使用。性能数字可再用「复核性能收益与测量口径」专门验数。
