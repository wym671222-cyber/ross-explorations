# 为隐式不变量找证明或反例

把代码默认依赖的条件写清楚，逐项检验它们会不会失效。

收录 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-prove-invariants

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、分析与决策、审查与校验

本站角色：收录。中文译本的译者未署名。

## 原始出处

- 梭哈.AI (@SUOHA_AI) · 正文第 1 节 · 工程目标示例　https://x.com/SUOHA_AI/status/2127087567157841982

- Lauren Tan (@poteto) · 四个工程目标示例　https://x.com/poteto/status/2126754224843473374

- Lauren Tan · 形式方法的能力边界与分层　https://x.com/poteto/status/2118416074601545968

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

## Lauren Tan · 英文原句

find all implicit invariants, formally prove them or find counterexamples

## 中文译本

枚举这里依赖的隐含不变量。对每一项给出形式化证明，或者给出一个能推翻它的反例。

## 使用说明

提供待检查的模块及其数据约束。例如订单总额应等于各明细之和，可以从空订单、退款与舍入入手。 对照模型假设与真实运行，解释反例和证明分别覆盖的范围。
