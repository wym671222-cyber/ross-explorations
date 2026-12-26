# 把提示词写深：补上专家方法和验证证据

重写前先找出四项缺口：专家会追问什么、看什么材料、用什么方法、如何验收。

收录 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-sharpen

项目说明　https://aiross.wang/projects/prompt-wiki

场景　提示词与对话、优化提示词、审查与校验

本站角色：收录。中文译本的译者未署名。

## 原始出处

- 梭哈.AI (@SUOHA_AI) · 正文第 4 节 · 四问重写　https://x.com/SUOHA_AI/status/2127087567157841982

- Lauren Tan · pstack / /sharpen　https://github.com/cursor/plugins/blob/4d5593ed7f5d978ab643800443aad3d8c131d289/pstack/skills/sharpen/SKILL.md

- pstack · MIT 许可与版权声明　https://aiross.wang/apps/prompt-wiki/assets/pstack-LICENSE.txt

- Lauren Tan · pstack 指南 · 任务描述与命令　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/02-poteto-mode.md

- Lauren Tan · pstack /sharpen　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/sharpen/SKILL.md

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

## pstack 完整英文原文

I want a deeper version of this task, not a bigger one. Before rewriting it, do four things:

1. Say what a top professional in this field would do here that I'm not asking for.
2. Name the rawest material they would start from instead of what has already been digested for me.
3. Name the specific methods and tools they would use.
4. Say what, other than you or me, would show the result is right.

Then rewrite my prompt to ask for exactly that.

Have the rewritten prompt ask the agent to prototype any choice an experiment can settle and recommend an option based on what it observed. Leave product or preference choices that no experiment can settle for me to make.

## 中文译本 · 完整版

保持任务的范围，增加研究深度。请在重写我的提示词之前回答四个问题。

1. 业内最擅长此事的人，还会做哪件我漏提的事？
2. 他们会亲自查看哪些未经别人提炼的原始材料？
3. 他们解决这个问题时会用到哪些具体工具和方法？
4. 什么独立于我们两人的证据可以检验结论？

请把这些要求写进新版提示词。凡是能通过实验做出选择的地方，让执行者做原型，并根据观察结果提出建议。对于实验无法决定的产品取舍或个人偏好，请留给我决定。

## 使用说明

先把现有提示词放进对话，再复制此条。作者开源版在四个问题之后，还要求通过原型检验方案，并把偏好取舍留给使用者。
