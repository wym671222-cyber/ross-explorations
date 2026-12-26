# 给项目写一份验证手册与功能地图

记录用户怎么到达各项功能，再用实跑证据维护可复用的验证入口。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-verification-feature-map

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、审查与校验、流程自动化

## 原始出处

- Lauren Tan · 验证 skill 与 feature map　https://x.com/poteto/status/2082874054483255805

- Lauren Tan · pstack /create-verification-skill　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/create-verification-skill/SKILL.md

- Lauren Tan · pstack /maintain-verification-skill　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/maintain-verification-skill/SKILL.md

- Lauren Tan · The Complete Guide to pstack Pt. 1　https://x.com/poteto/status/2094457600259842065

- Lauren Tan · 官方验证技能样例　https://github.com/poteto/verification-skill-example

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

## 中文可填写模板 · 按来源整理

为【应用】建立可复用的验证手册。先读取真实入口和已有测试，再实际启动应用。列出主要用户角色和使用路径，每条记录入口、前置数据、操作步骤、可观察结果、边界输入与可保存的证据。用几条最重要的路径实跑核对。

如果要写 Skill，把启动、重置测试数据、运行检查、记录截图或命令输出的方法写清楚。标明环境限制和暂未实测的功能。以后更新时用现有产品核对地图，标出功能新增、改名或消失的位置，并给出实跑记录。

## 使用说明

有现成 Playwright、CLI 或 API 验证入口时沿用。首次先做正常使用路径。
