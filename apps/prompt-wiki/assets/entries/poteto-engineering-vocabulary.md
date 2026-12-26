# 用 12 个工程术语把模糊需求问具体

从交互手感、界面反馈、并发性质中选词，把形容词改成可观察的变化。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-engineering-vocabulary

项目说明　https://aiross.wang/projects/prompt-wiki

场景　学习与研究、学习探索、优化提示词

## 原始出处

- Lauren Tan · 词汇即能力：你只能要求你能想象的东西　https://x.com/poteto/status/2128224903812006072

- Poteto.fyi · 12 个工程与交互术语　https://poteto.fyi/glossary/

- Lauren Tan · pstack /reframe　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/reframe/SKILL.md

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

## 中文可填写模板 · 按来源整理

阅读我描述的【现象或需求】。从下面的参考词中选最相关的两三个，解释为什么能命名这个问题。对每个词给一个普通说法、一个我能直接发给 Agent 的明确要求、以及能判断变化的测试。没有合适的词时可推荐新词并核对一手资料。

- coyote time（离地宽容时间） — 设计原创平台游戏时，测量角色离开边缘后多短的输入仍可触发跳跃，并检查超过窗口的输入。
- hitstop（命中短暂停顿） — 通过短时停顿强调命中，验证暂停前后的输入、计时和恢复状态。
- impact frame（冲击帧） — 给关键动作一个极短的对比变化，检查可辨性和低动效模式。
- perceived latency（感知延迟） — 量动作发生到用户看见首个可信反馈的时间，再检查真正完成耗时。
- optimistic UI（乐观更新） — 先显示操作意图，失败时恢复实际状态并给出重试入口。
- graceful degradation（优雅降级） — 依赖不可用时保留能继续的核心操作，对受影响的能力给准确反馈。
- progressive disclosure（渐进式披露） — 提供默认可用的最少设置，把次要选项放在需要它时能找到的位置。
- information scent（信息线索） — 检查链接文案能否让目标读者在点击前预测会看到什么。
- liveness（活性） — 在给定调度与失败假设下，检查合法请求最终能取得进展。
- deadlock freedom（无死锁性） — 去检查相互等待会不会让系统没有任何进一步动作。
- linearizability（线性一致性） — 用并发调用记录检查能否给每次操作安排一个介于调用与返回之间的生效点，且尊重实际先后。
- vacuously true（空真） — 验证含条件的性质时，检查前件在模型或样本里确实可达到。

## 使用说明

这 12 个词来自同一帖子。中文版解释和任务例子为整理，适合配合 /reframe 使用。
