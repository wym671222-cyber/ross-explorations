# 果冻落定

物理感受：新发出的消息气泡或落下的标记到位那一刻，像有弹性的果冻轻轻坐实在桌面上，底部微压扁、纵向轻回弹一次便干净停稳。适合场景：聊天窗口发送新消息气泡、地图选点落针触地、卡片松手落入看板槽位。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-delight-05

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-delight-05.html?effect=71

## 复现提示词

为【目标界面】实现「果冻落定」。物理感受：新发出的消息气泡或落下的标记到位那一刻，像有弹性的果冻轻轻坐实在桌面上，底部微压扁、纵向轻回弹一次便干净停稳。适合场景：聊天窗口发送新消息气泡、地图选点落针触地、卡片松手落入看板槽位。

用外层 grid-template-rows: 0fr → 1fr 把上方的旧消息平滑往上推开；新气泡以右下角为支点（transform-origin: 100% 100%）从 translate: 0 14px; scale: 0.96; opacity: 0 升起到位，并在落定阶段（140ms 处）叠加一次 scale(1, 1) → scale(1.04, 0.94) → scale(0.98, 1.02) → scale(1, 1)，形变幅度不超过 6%，只回弹一次。

动效节奏按以下参数控制。外层空间推开与气泡升起用 glide；到位落定叠加一次 440ms 的两拍微弹性形变。
用户启用减少动态效果时，旧消息与新气泡直接就位，不播上推与果冻回弹。
