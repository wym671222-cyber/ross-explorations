# 隔离并行工作并汇总交叉验证结果

分开独立工作区，最后对共享入口和交叉影响做一次统一实跑。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-parallel-change-verification

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、流程自动化、审查与校验

## 原始出处

- Lauren Tan · 云 agent + 验证 swarm　https://x.com/poteto/status/2087977008253071816

- Lauren Tan · pstack /swarm　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/swarm/SKILL.md

- Lauren Tan · pstack 指南 · 区分并行分工与方案对照　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/04-design.md

- Lauren Tan · pstack 指南 · 任务描述与命令　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/02-poteto-mode.md

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

- pstack · Lauren Tan · MIT 许可与版权声明　https://aiross.wang/apps/prompt-wiki/assets/pstack-LICENSE.txt

## 中文可填写模板 · 按来源整理

把【需求或一组改动】拆成可独立验收的工作单元。列出它们共有的接口、顺序依赖和可能冲突的文件。只有相互独立的单元并行，其余明确前置任务与验收条件。为不同执行者指定独立分支、工作目录和输出边界。

让每个执行者交付改动、运行过的检查、实际证据和未验证项。在合并前先核对接口和重叠写入，再用集成后的真实入口检查一次跨模块流程。报告哪些范围已覆盖、哪些结论需要人工决定。

## pstack 官方英文用例

/poteto-mode new task. branch off <base> in a fresh worktree, then port the parser change there.

## 使用说明

适合拆分已定义接口的小任务。需要比较同一个问题的多种实现时可用原型对照条目。
