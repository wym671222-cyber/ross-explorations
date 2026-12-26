# 让发布协调与质量验收分工

按发布范围收齐变更、阻塞和真实验收证据，再形成可审查的发布决定。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-release-readiness

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、流程自动化、审查与校验

## 原始出处

- Lauren Tan · 用两个 Team Bot 自动化发布与 QA　https://x.com/poteto/status/2107527180263829827

- Lauren Tan · pstack 指南 · 验证与交付　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/06-verify-and-ship.md

- Poteto.fyi · 访谈与演讲档案　https://poteto.fyi/interviews/

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

## 中文可填写模板 · 按来源整理

为【待发布版本】准备发版包。协调角色列出变更、负责人、版本、阻塞项与回退办法。验收角色独立核对已发布或候选构建，按功能地图操作主要路径、关键边界和本次高风险变更，记录实际结果。

分开列出本次引入的阻塞、可随后的旧问题和未覆盖的检查。给出继续或暂停的建议和依据，附可复跑步骤。需要通知参与者、合并变更或向生产发布时，按已授权范围处理并记录。

## 使用说明

可把候选版本号与验收账户放在同一对话里，验收阶段用测试数据。
