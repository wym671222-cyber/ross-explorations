# 动手前给 Agent 一页可核对的项目上下文

提前找到真实入口、代表性实现与验证工具，减少凭文件名猜测的返工。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-prepare-coding-context

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、问清问题、学习探索

## 原始出处

- Lauren Tan · deepcoding　https://x.com/poteto/status/2014257661035094246

- Lauren Tan · Coding is Dead, Long Live Engineering　https://x.com/poteto/status/2014823103239749881

- Lauren Tan · How I Use Cursor　https://x.com/poteto/status/2058975157503570132

- Lauren Tan · pstack 指南 · 代码库上下文　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/03-understand.md

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

## 中文可填写模板 · 按来源整理

我准备在【仓库】做【需求】。先整理一页开工资料。找到目标功能的真实入口、几个最相关的文件、可以沿用的实现、必须保留的约束，以及可重复运行的验证命令。对每条资料说明它为什么会改变实现。

从实际文件读取关键细节并给路径或行号。标明哪些是假设、哪些需要一小次实跑。给出已证据支持的第一步和完成判据，供接手任务的会话直接使用。

## 使用说明

适合交给新会话或不熟悉该模块的 Agent。已有明确异常时，用「先读懂模块，再定位它为什么坏了」。
