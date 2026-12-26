# 把历史 Bug 变成属性测试

从修复记录中提取应始终成立的性质，让测试覆盖一组输入。

收录 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=poteto-bugs-to-properties

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、审查与校验

本站角色：收录。中文译本的译者未署名。

## 原始出处

- 梭哈.AI (@SUOHA_AI) · 正文第 1 节 · 工程目标示例　https://x.com/SUOHA_AI/status/2127087567157841982

- Lauren Tan (@poteto) · 四个工程目标示例　https://x.com/poteto/status/2126754224843473374

- Lauren Tan · yminsky 的代码库改造建议　https://x.com/poteto/status/2114626630429913383

- Poteto.fyi · Agent 工程与提示词全书　https://poteto.fyi/

## Lauren Tan · 英文原句

turn every bug we've ever fixed into a property test

## 中文译本

从我们修复过的每个缺陷中提取一项属性测试。

## 使用说明

提供修复记录、回归用例和测试框架。例如排序错误可检查输出数量、元素和顺序三个性质。
