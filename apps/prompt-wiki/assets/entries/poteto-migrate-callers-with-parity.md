# 把调用方完整迁到新接口并验证等价

盘点所有旧调用，用相同输入验证新旧行为，再决定何时移除兼容层。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-migrate-callers-with-parity

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、解决问题、审查与校验

## 原始出处

- Lauren Tan · The Complete Guide to pstack Pt. 2　https://x.com/poteto/status/2097732320606507506

- Lauren Tan · pstack /principle-migrate-callers-then-delete-legacy-apis　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md

- Lauren Tan · pstack 指南 · 迁移案例　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/docs/guide/04-design.md

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

## 中文可填写模板 · 按来源整理

规划把【旧入口】迁到【新入口】。枚举直接调用、动态引用、测试夹具、已有数据、公开接口及外部依赖。先收集正常输入和错误输入的当前可观察结果。给每批调用方标明迁移顺序、如何复用现有逻辑、行为检查和回退点。

在分支上使用同样的样本比较新旧行为。记录差异并区分本来就存在的行为和本次允许改变的行为。只有在调用方清点、兼容窗口和必要验证均满足后，才移除旧路径并用搜索、测试和实跑确认。

## 使用说明

已有外部使用者时先了解版本与兼容策略。这张卡关注等价迁移，可和通宵任务约定一起使用。
