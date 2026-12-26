# 用盲法评估精简 AGENTS.md 和技能

把可验证的指令交给代码和测试，再用三组对照实验决定哪些说明值得保留。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-agent-instruction-audit

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、审查与校验、优化提示词

## 原始出处

- Lauren Tan (@poteto) · X 原帖　https://x.com/poteto/status/2128595523787431957

- 数字生命卡兹克 ·《谁懂啊，我以为在教 AI，其实在帮倒忙……》第 2 张配图　https://www.xiaohongshu.com/discovery/item/6b1a6fef000000000202fa53

- AlphaMao 公众号 ·《土豆姐这个提示词是真管用》配图（用户提供）

- Lauren Tan · pstack /no-prose　https://github.com/cursor/plugins/blob/ecaecf2a4bcdf75d2e0ebfcd3a20dcdbcb2320a8/pstack/skills/no-prose/SKILL.md

- pstack · MIT 许可与版权声明　https://aiross.wang/apps/prompt-wiki/assets/pstack-LICENSE.txt

- Lauren Tan · 非结构化文本是负债　https://x.com/poteto/status/2128593148456898836

- Lauren Tan · pstack /no-prose　https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/no-prose/SKILL.md

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

## 可执行中文版 · 按原帖与 pstack 整理

审计这个仓库中写给 Agent 的说明，包括 AGENTS.md、技能、Cursor 规则和架构或规范文档。把能验证的要求落实到代码、类型、静态检查或测试中。用对照实验确认哪些文字值得保留。

## 1. 盘点现有指令

列出每个文件及其字节数。逐条判断其中的要求：
- 代码、类型或现有检查已经表达的内容，可以删去重复说明。
- 可客观判定的要求，可以交给类型、编译器、带类型的 API、Lint 或测试。
- 必须由人或 Agent 根据上下文判断的事项，整理成简短的保留候选。

## 2. 先用检查落实规则

把第二类要求接入项目已有的 CI、Lint 或测试，并用真实的违规样本证明新检查会失败，再删除已被替代的文字。运行、风险与安全规则在替代机制通过验证前继续保留。把根目录常驻指令缩到必要范围，让特定任务的判断规则只在相关场景加载。

## 3. 对保留候选做盲法消融评估

- 选 1 到 2 个真实且有代表性的仓库任务，事先写好客观评分标准和压力或行为测试。
- 在运行前写明去留规则。例如，只有较长版本的中位分至少高 2 分、且行为测试没有回退，才保留额外文本。
- 从干净提交准备三组条件。除待评估文本外，仓库状态和任务输入相同。每组分别做 3 次全新的隔离运行。
  - A 组加载当前全部指令和技能。
  - B 组只加载领域专用指令。
  - C 组只加载最精简的根目录指令，移除技能和额外文档。
- 查看每次会话实际打开过的文件，并记录是否读取了其他组的分支、历史或运行产物。区分主动打开的文件和预先出现在上下文里的说明。
- 评分时提交代码差异和实际构建产物，去掉分支名、提交哈希和执行笔记。交给独立评审模型及自动化行为测试评分。

## 4. 报告结果并按预定规则取舍

列出三组的中位分、各次得分、测试通过率和文本字节变化。标明哪些说明从未被打开、是否发现串组或暴露组别，以及额外说明在哪些任务中提高或降低了表现。按事先写下的规则处理证据充分的候选项。把反复出现的问题转成可运行的测试、类型约束或 Lint 规则。

## 小红书配图整理版 · 完整四步

审查这个仓库里给 Agent 阅读的 AGENTS.md、技能、Cursor 规则和架构或规范文档。把能自动检查的要求交给仓库自身，再用实验决定哪些文字值得保留。

## 1. 建立清单

记录每个文件的路径和字节数。将其中每项要求标为：已经由代码或类型表达；可以用静态检查、类型化接口或测试约束；必须结合实际情境判断。第一类可归入删减清单，第二类列出可以替代它的机制，第三类提炼成简短候选。

## 2. 将可执行的约束接入项目

先在 CI、Lint、编译器或测试中建立对应检查，再移除已被机制覆盖或已经失效的文字。压缩根目录常驻指令，保留自动化无法准确判定的要求。

## 3. 做盲法消融实验

- 选 1–2 个真实且有代表性的仓库任务，固定评分标准和压力测试。预先定好去留阈值，例如较长版本的中位分至少高 2 分才保留额外文本。
- 从干净提交出发，只改变提供给 Agent 的待评估文本。A 组加载现在的全部指令与技能，B 组只给领域相关的指令，C 组只给最精简的根目录指令。每组分别开 3 次新的隔离会话。
- 查会话记录，确认实际打开的文件，检查有没有读到其他组的材料。将输出差异与构建产物匿名交给独立评判模型，并运行自动化行为探测。另存提交 SHA 和运行记录以便追查。

## 4. 报告并执行精简

给出各组评分、从未读取的文档或技能，以及额外文字改善或损害表现的具体实例。按预先确定的规则移除未达保留阈值的内容；为实验中反复出现的失败补上测试、Lint 或其他可自动执行的检查。

## 配图原文 · 截至第 3 步

审计本仓库中所有面向智能体的非结构化文本（AGENTS.md、技能、Cursor 规则、架构/规范 Markdown 文档），并尽可能用可执行代码、类型、lint 规则和测试替换它们。然后用实证证明哪些文本确实值得占用上下文窗口。

1. 盘点：列出每一份文档、规则和技能文件及其字节大小，并将每项陈述分类为：
   - 复述代码或类型（删除）
   - 可通过机制强制执行（转化为 linter、编译器检查、带类型的 API 或测试，然后删除相关文字）
   - 无法进一步简化的判断性内容（仅在简洁时才考虑保留）

2. 精简并强制执行：先把可强制执行的规则移入 CI/lint/测试，删除失效的文字，并将根目录指令精简到仅保留自动化检查无法捕捉的内容。

3. 在保留任何剩余指令/技能之前，先进行盲法消融评估：
   - 从本仓库中挑选 1 到 2 个有代表性的真实任务，并制定客观评分标准，加入压力测试。
   - 运行前预先登记精简规则（例如：除非较大的文本集的中位数得分至少比较小的文本集高出 2 分，否则丢弃较大的文本集）。
   - 在仅测试文本不同的干净提交上，为每个条件运行 3 次全新的隔离复现：

## pstack 英文原文 · /no-prose

# No prose

Audit unstructured agent-facing text in scope, replace enforceable rules with executable code, types, lints, or tests, and keep only prose that proves its value under blinded ablation.

Scope defaults to the repository root, or to the directories and files the caller names.

## 1. Inventory and classify

List every unstructured agent-facing file in scope, including `AGENTS.md`, `CLAUDE.md`, `.cursor/rules/**`, `.cursor/skills/**`, and architecture or spec docs. For multi-file audits, record each file's byte size and total bytes before and after edits. Classify each individual claim, not just whole files, into restates code or types, mechanically enforceable, or irreducible judgment call.

## 2. Enforce first and delete dead prose

Apply the **principle-encode-lessons-in-structure** skill before ablating any prose.

1. Delete claims that restate code, types, package scripts, or rules an existing linter or compiler check already enforces.
2. Convert remaining mechanically enforceable claims in scope into types, typed APIs, lints whose error messages name the replacement, or tests. Verify each new check fails on a real violation, then delete the replaced prose completely. Never leave duplicate prose beside the check.
3. Never delete an operational, runtime, or security rule based on a speculative sketch for code you did not inspect or edit. Keep operational, risk, and policy guardrails until real enforcing code exists and passes verification.
4. Shrink always-on root files such as `AGENTS.md` and `CLAUDE.md` to concise survivors that checks cannot catch. Keep task-specific judgment calls in on-demand skills or path-scoped rules instead of moving them into always-on root files.

If zero prose survives Step 2, or if you are reviewing a single short file whose only survivors are concise unencodable operational or policy guardrails, stop here and reply concisely without adding an ablation section or byte-count ceremony. When the caller only asked for an audit and pruned files across multiple docs, close with a brief next-step pointer to Step 3 for the surviving prose instead of padding the reply with an unrun plan.

## 3. Run a blinded ablation eval on surviving prose

Follow the [Eval playbook](https://github.com/cursor/plugins/blob/8b41f6814e682e6c9614ab8537724a0dc72bdc3a/pstack/skills/poteto-mode/playbooks/eval.md) of the **poteto-mode** skill for blinding and grading hygiene whenever surviving prose remains to justify.

1. Pick 1 or 2 representative real tasks from the repository, each with an objective rubric and automated stress or probe tests.
2. Pre-register the prune rule before running any arm. For example, drop the larger text set unless its median beats the smaller set by at least 2 points with no probe regressions.
3. Run 3 fresh isolated replicates per condition on clean commits that differ only in the text under test:
   - Condition A has the full current instructions and skills.
   - Condition B has domain-only instructions.
   - Condition C has minimal root instructions only, with zero skills and zero extra docs.
4. Audit every run's raw transcript for actual file opens and leaks. Distinguish files the agent actually opened from files merely sitting in the system prompt, and flag any cross-condition read of git history, sibling branches, or other runs.
5. Grade blinded diffs and built artifacts only. Strip branch names, commit SHAs, and agent notes before grading. Score with automated probe tests plus a separate judge model from another vendor, counterbalancing order for pairwise comparisons.

## 4. Report, prune by the rule, and encode failures

1. Report the scorecard across Conditions A, B, and C with medians, replicate spreads, probe pass rates, and byte sizes before and after.
2. List every doc and skill that was never opened, every leak or blinding defect found in transcripts or artifacts, and every case where extra text helped or hurt.
3. Delete every doc, rule, or skill that fails the pre-registered prune rule. Never rationalize keeping prose that missed the bar.
4. Convert every recurring failure mode seen across replicates into a test, type, or lint instead of adding new prose.

## 使用说明

适合维护已有 AGENTS.md、技能或项目规则的代码库。可以先在独立 Git 分支运行，并为每组隔离实验预留额度。主版本结合原帖和 pstack 的 /no-prose。版本列表还提供小红书配图的完整四步整理版、早期配图摘录和 pstack 英文版。
