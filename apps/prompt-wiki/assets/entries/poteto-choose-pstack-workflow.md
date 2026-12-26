# 按任务选择 pstack 技能和验收方式

根据要交付的结果选少量技能，写清目标、验收和证据再开始。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-choose-pstack-workflow

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、优化提示词、学习探索

## 原始出处

- Lauren Tan · pstack 十秒上手　https://x.com/poteto/status/2110757066709356851

- Lauren Tan · pstack 指南 · 安装、配置与试跑　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/01-setup.md

- Lauren Tan · pstack 指南 · 任务描述与命令　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/02-poteto-mode.md

- Lauren Tan · pstack 指南 · 技能入口　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/README.md

- Poteto.fyi · pstack 的核心技能与使用示例　https://poteto.fyi/pstack/#skills

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

- pstack · Lauren Tan · MIT 许可与版权声明　https://aiross.wang/apps/prompt-wiki/assets/pstack-LICENSE.txt

## 中文可填写模板 · 按来源整理

我正在【使用的环境】里做【任务】。结合当前可用技能给我一个足够简单的工作路径。说明哪项动作会改变交付，以及如何检查结果。先确认任务和已有工具，再推荐与当前阶段相符的技能。

可按任务选用这些入口：
- 要 AI 复述目标，选 /in-your-own-words。需要缩窄含义或学习术语，选 /reframe。任务太浅时用 /sharpen。
- 想看当前机制和过去决策，查 /how、/why。回顾离开后的进度用 /ketchup，简化表达用 /bro。
- 设计、比较候选或分工时，可分别查看 /architect、/arena、/swarm。
- 同类错误反复出现时查看 /correct。查代码注释用 /no-comments，编辑现有文字用 /unslop。
- 真实验收工具用 /create-verification-skill，维护业务验证入口用 /maintain-verification-skill。先明确高代价状态的性质，再用 /create-formal-verification-skill 验证和 /statechart 可视化。
- 多阶段任务需要预定验收和交接时查看 /figure-it-out。
- 想按当前目标选择方法，查看 /poteto-help。明确多步任务后，使用 /poteto-mode 说明完成条件。

给我一条可直接发出的指令，包含目标、已知证据、完成条件及执行边界。工具未配置时说明可以用哪些普通操作替代。

## pstack 官方英文用例

/poteto-help which skill should i use to review this branch?

## 使用说明

命令依赖所在环境的 pstack 插件与名称。安装、配置、模型预算及会话使用见官方指南。无需安装也可以使用中文版梳理任务。
