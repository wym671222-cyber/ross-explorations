# 扫光

物理感受：一道柔和的斜向反光从左向右掠过表面，像金属铭牌或覆膜画卡迎着窗光扫过一下，随即干净收走；若用在内容加载，扫光掠过之后占位块从微模糊凝结成清晰图文，位置分毫不跳。适合场景：勋章或会员权益解锁、内容加载完成前的单次光泽掠过、重要凭证生成。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-delight-09

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-delight-09.html?effect=75

## 复现提示词

为【目标界面】实现「扫光」。物理感受：一道柔和的斜向反光从左向右掠过表面，像金属铭牌或覆膜画卡迎着窗光扫过一下，随即干净收走；若用在内容加载，扫光掠过之后占位块从微模糊凝结成清晰图文，位置分毫不跳。适合场景：勋章或会员权益解锁、内容加载完成前的单次光泽掠过、重要凭证生成。

在卡片内放一层 pointer-events: none 的 .sheen-band，背景为 linear-gradient(110deg, transparent 32%, rgba(255,255,255,.55) 50%, transparent 68%)，初始 translate: -130% 0。触发时单次滑到 translate: 130% 0（只扫一次，不循环）；若配合骨架屏换内容，扫光到半程（220ms）时让真实内容从 filter: blur(5px); opacity: 0 原位凝结为 blur(0); opacity: 1。

动效节奏按以下参数控制。扫光带横掠用 520ms cubic-bezier(.22, 1, .36, 1)；内容去模糊显影用 280ms --ease-out。
用户启用减少动态效果时，隐藏扫光带，去掉模糊滤镜，占位块与真实内容只做 120ms 原位淡入淡出。
