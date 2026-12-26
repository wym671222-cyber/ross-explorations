# 对标获奖网站，从八个维度审核并改版

把「更有设计感」变成逐项可观察的差距，在本地改完并复查，交付前后对照供审核。

改编与整理 · 王怡茗（Ross Wang，AI战略小咨询）

本站条目　https://aiross.wang/apps/prompt-wiki/?entry=award-site-design-review

项目说明　https://aiross.wang/projects/prompt-wiki

场景　Agent 与工作流、审查与校验、解决问题

## 原始出处

- Ross 提供的《AI 实践案例库》获奖网站对标与本地审核需求

## 通用模板

请在本地优化【页面或本地路径】。目标读者是【受众】，他们需要在页面上完成【核心任务】。保留改前截图或可访问的改前版本。本轮交付到本地预览为止，等我明确批准后再部署。

从 Awwwards、Webby Awards 或 FWA 获奖作品中，选与本页任务相近的参照，给出实际查看的作品链接。说明哪个设计决定有助于它的读者，以及它是否适合本页。

逐项打开页面检查，每个判断都指向具体元素或操作：
1. 字体排印：正文在实际字号和行宽下读起来是否舒服？
2. 留白：组内距离和组间距离能否让人看出哪些内容属于一组？
3. 视觉层级：首屏最先看到什么，接下来该点哪里？
4. 色彩：文字是否清晰，强调色是否引向主要操作？
5. 动效：元素出现的先后是否帮助理解，阅读或点击是否需要等待？
6. 微交互：悬停、键盘聚焦和点击时，控件是否给出清楚的反馈？
7. 响应式：换到手机后，阅读顺序、换行和触控入口是否依然合理？
8. 原创性：哪项视觉选择能让人辨认本页主题，它与参照作品有何区别？

对每个有具体差距的地方，在本地修改，用同一视口和操作复查，再走一遍八项检查看改动是否影响其他部分。直到复查找不到仍可指出并修正的问题。把需要我做审美取舍或尚未实测的项目单独列出。

交付本地预览入口，以及能看清主要变化的桌面和手机前后对照。逐项说明改在哪里、为什么改、如何验证，让我据此决定是否上线。

## 案例原请求（结构化指令）

按照以下要求帮我优化一下实践案例库页，记住只改不部署，改完之后告诉我改了哪里，我通过之后再部署：

::OBJECTIVE{site_design|pri:OVERRIDE_ALL}
  target: build page to award-tier visual standard
  ACCEPT: no visible improvement remaining across all CHECK dimensions
  BENCHMARK: Awwwards | Webby Awards | FWA winning entries

::CHECK{typography|standard:award_tier}
::CHECK{whitespace|standard:award_tier}
::CHECK{visual_hierarchy|standard:award_tier}
::CHECK{color|standard:award_tier}
::CHECK{motion|standard:award_tier}
::CHECK{micro_interaction|standard:award_tier}
::CHECK{responsive|standard:award_tier}
::CHECK{originality|standard:award_tier}

::LOOP{self_review|trigger:on_completion}
  [READ] current page against CHECK list
  [COMPARE] each dimension to BENCHMARK entries
  [IF] gap found => [PATCH] then re-enter LOOP
  [IF] no gap => [Ω]

## 使用说明

适合已有可运行页面、准备做一轮视觉改版时使用。填清楚读者和核心任务，例如「首次访问的读者能选对个人或组织案例」，这样评审时才知道哪些变化有价值。
