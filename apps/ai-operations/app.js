(() => {
  "use strict";

  const state = {
    evidence: null,
    boards: null,
    activeView: "overview",
    mobileWorkflow: "meeting",
    loading: false,
    detailRequest: 0,
    detailTrigger: null,
    detailMode: "evidence",
  };

  const sectionNames = {
    runtime: "AI运营中枢",
    projects: "项目台账",
    collaboration: "企业微信协作",
    knowledge: "知识沉淀",
    meeting: "周例会",
    weekly: "协会周报",
  };

  const sourceKindNames = {
    runtime_aggregate: "运行状态聚合",
    tencent_docs: "腾讯文档",
    wecom_aggregate: "企业微信聚合",
    knowledge_aggregate: "知识文件聚合",
    weekly_system: "周报系统",
  };

  const sourceAccessNames = {
    aggregate_only: "仅展示合成示例指标",
    verified_deeplink: "提供已核验业务入口",
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const motionFlows = new Map();
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  function collectFlowSteps(selector) {
    return $$(`${selector} [data-flow-step]`).sort((left, right) => Number(left.dataset.flowStep) - Number(right.dataset.flowStep));
  }

  function phaseIsAvailable(flow, phase) {
    if (!phase?.node) return flow.key !== "workflows" || !window.matchMedia("(max-width: 720px)").matches;
    if (flow.key !== "workflows" || !window.matchMedia("(max-width: 720px)").matches) return true;
    return phase.node.closest("[data-flow]")?.dataset.flow === state.mobileWorkflow;
  }

  function nextAvailablePhase(flow, fromIndex) {
    for (let offset = 1; offset <= flow.phases.length; offset += 1) {
      const index = (fromIndex + offset) % flow.phases.length;
      if (phaseIsAvailable(flow, flow.phases[index])) return index;
    }
    return 0;
  }

  function renderFlow(flow) {
    const activePhase = flow.phases[flow.index];
    const completed = new Set(flow.phases.slice(0, flow.index).map((phase) => phase.node).filter(Boolean));
    flow.nodes.forEach((node) => {
      const active = node === activePhase?.node;
      node.classList.toggle("is-flow-active", active);
      node.classList.toggle("is-flow-complete", !active && completed.has(node));
      if (active) node.setAttribute("aria-current", "step");
      else node.removeAttribute("aria-current");
    });
    flow.host.dataset.motionState = reducedMotionQuery.matches ? "reduced" : flow.userPaused ? "paused" : "playing";
  }

  function clearFlowTimer(flow) {
    if (!flow.timer) return;
    window.clearTimeout(flow.timer);
    flow.timer = null;
  }

  function flowShouldRun(flow) {
    return !reducedMotionQuery.matches
      && !document.hidden
      && !flow.userPaused
      && !flow.hoverPaused
      && !flow.focusPaused
      && flow.inViewport
      && state.activeView === flow.view;
  }

  function scheduleFlow(flow, delay = null) {
    clearFlowTimer(flow);
    if (!flowShouldRun(flow)) return;
    const phaseDelay = delay ?? flow.phases[flow.index]?.duration ?? 1600;
    flow.timer = window.setTimeout(() => {
      flow.index = nextAvailablePhase(flow, flow.index);
      renderFlow(flow);
      scheduleFlow(flow);
    }, phaseDelay);
  }

  function updateMotionButton(flow) {
    if (!flow.button) return;
    const label = $("span", flow.button);
    const reduced = reducedMotionQuery.matches;
    flow.button.disabled = reduced;
    flow.button.setAttribute("aria-pressed", String(reduced || flow.userPaused));
    if (label) label.textContent = reduced ? "已减少动效" : flow.userPaused ? "播放动效" : "暂停动效";
    flow.button.title = reduced ? "系统已启用减少动态效果" : flow.userPaused ? "播放流程动效" : "暂停流程动效";
  }

  function syncMotionFlows() {
    motionFlows.forEach((flow) => {
      renderFlow(flow);
      updateMotionButton(flow);
      scheduleFlow(flow);
    });
  }

  function resetMotionFlow(key) {
    const flow = motionFlows.get(key);
    if (!flow) return;
    flow.index = nextAvailablePhase(flow, -1);
    renderFlow(flow);
    scheduleFlow(flow, 320);
  }

  function createMotionFlow({ key, view, host, roots, phases, button }) {
    if (!host || !phases.length) return;
    const flow = {
      key,
      view,
      host,
      roots,
      phases,
      nodes: Array.from(new Set(phases.map((phase) => phase.node).filter(Boolean))),
      button,
      index: 0,
      timer: null,
      userPaused: false,
      hoverPaused: false,
      focusPaused: false,
      inViewport: typeof IntersectionObserver === "undefined",
    };
    flow.index = nextAvailablePhase(flow, -1);
    motionFlows.set(key, flow);

    roots.forEach((root) => {
      root.addEventListener("mouseenter", () => { flow.hoverPaused = true; syncMotionFlows(); });
      root.addEventListener("mouseleave", () => { flow.hoverPaused = false; syncMotionFlows(); });
      root.addEventListener("focusin", () => { flow.focusPaused = true; syncMotionFlows(); });
      root.addEventListener("focusout", () => {
        window.setTimeout(() => {
          flow.focusPaused = roots.some((candidate) => candidate.contains(document.activeElement));
          syncMotionFlows();
        }, 0);
      });
    });

    button?.addEventListener("click", () => {
      flow.userPaused = !flow.userPaused;
      updateMotionButton(flow);
      scheduleFlow(flow, flow.userPaused ? null : 260);
    });

    if (typeof IntersectionObserver !== "undefined") {
      const observer = new IntersectionObserver(([entry]) => {
        flow.inViewport = Boolean(entry?.isIntersecting);
        scheduleFlow(flow);
      }, { threshold: 0.12 });
      observer.observe(host);
      flow.observer = observer;
    }
    renderFlow(flow);
    updateMotionButton(flow);
  }

  function setupMotionFlows() {
    const overviewHost = $('[data-view="overview"] .view-frame');
    const overviewMechanism = $('[data-flow="overview"]');
    const overviewFeedback = $('[data-view="overview"] .feedback-loop');
    const overviewNodes = collectFlowSteps('[data-view="overview"]');
    createMotionFlow({
      key: "overview",
      view: "overview",
      host: overviewHost,
      roots: [overviewMechanism, overviewFeedback].filter(Boolean),
      phases: overviewNodes.map((node, index) => ({ node, duration: index === overviewNodes.length - 1 ? 2200 : 1200 })),
      button: $('[data-motion-toggle="overview"]'),
    });

    const operationsHost = $('[data-flow="operations"]');
    const operationNodes = collectFlowSteps('[data-flow="operations"]');
    createMotionFlow({
      key: "operations",
      view: "operations",
      host: operationsHost,
      roots: [operationsHost].filter(Boolean),
      phases: operationNodes.map((node) => ({ node, duration: 2400 })),
      button: $('[data-motion-toggle="operations"]'),
    });

    const workflowsHost = $('[data-view="workflows"] .specialty-layout');
    const meetingRoot = $('[data-flow="meeting"]');
    const weeklyRoot = $('[data-flow="weekly"]');
    const meetingPhases = collectFlowSteps('[data-flow="meeting"]').map((node) => ({ node, duration: 2000 }));
    const weeklyPhases = collectFlowSteps('[data-flow="weekly"]').map((node) => ({ node, duration: 2200 }));
    createMotionFlow({
      key: "workflows",
      view: "workflows",
      host: workflowsHost,
      roots: [meetingRoot, weeklyRoot].filter(Boolean),
      phases: [...meetingPhases, { node: null, duration: 700 }, ...weeklyPhases, { node: null, duration: 900 }],
      button: $('[data-motion-toggle="workflows"]'),
    });

    document.addEventListener("visibilitychange", syncMotionFlows);
    reducedMotionQuery.addEventListener?.("change", syncMotionFlows);
    window.matchMedia("(max-width: 720px)").addEventListener?.("change", () => resetMotionFlow("workflows"));
    syncMotionFlows();
  }

  function setText(id, value, fallback = "暂缺") {
    const node = document.getElementById(id);
    if (!node) return;
    node.textContent = value === null || value === undefined || value === "" ? fallback : String(value);
  }

  function safeNumber(value) {
    return Number.isFinite(Number(value)) ? Number(value) : null;
  }

  function parseTimestamp(value) {
    if (!value) return null;
    let normalized = String(value).trim().replace(" ", "T");
    if (/T.*[+-]\d{2}$/.test(normalized)) normalized += ":00";
    const date = new Date(normalized);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function formatTimestamp(value) {
    const date = parseTimestamp(value);
    if (!date) return "时间暂缺";
    return new Intl.DateTimeFormat("zh-CN", {
      timeZone: "Asia/Shanghai",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(date).replaceAll("/", "-");
  }

  function formatRangeDate(value) {
    const match = String(value || "").match(/^\d{4}-(\d{2})-(\d{2})/);
    return match ? `${match[1]}-${match[2]}` : "暂缺";
  }

  function sectionReady(section) {
    return Boolean(section && section.status === "ready");
  }

  function setUnavailable(ids) {
    ids.forEach((id) => setText(id, "暂缺"));
  }

  function renderRuntime(runtime) {
    const runtimeTrigger = $(".hermes-state");
    const runtimeSignal = $(".state-signal", runtimeTrigger || document);
    const alertTrigger = $(".summary-alert");
    const ids = [
      "hermes-runtime-state",
      "hermes-wecom-state",
      "summary-execution-total",
      "summary-execution-states",
      "summary-error-count",
      "ops-task-states",
      "ledger-executions",
      "ledger-execution-detail",
    ];
    if (!sectionReady(runtime)) {
      runtimeTrigger?.classList.remove("is-running", "is-connected");
      runtimeSignal?.classList.add("state-signal--error");
      setText("summary-error-hint", "点击查看证据缺口");
      alertTrigger?.setAttribute("aria-label", "查看待核查事项的证据缺口");
      setUnavailable(ids);
      return;
    }

    const processAlive = runtime.process_alive === true && runtime.gateway_state === "running";
    const wecomConnected = runtime.wecom_connected === true;
    const taskError = safeNumber(runtime.task_error);
    runtimeTrigger?.classList.toggle("is-running", processAlive);
    runtimeTrigger?.classList.toggle("is-connected", wecomConnected);
    runtimeSignal?.classList.toggle("state-signal--error", !processAlive);
    setText("hermes-runtime-state", processAlive ? "示例：运行中" : "状态待核查");
    setText("hermes-wecom-state", wecomConnected ? "示例：企微连接" : "连接状态待核查");
    setText("summary-execution-total", safeNumber(runtime.executions_total));
    setText(
      "summary-execution-states",
      `完成${safeNumber(runtime.executions_completed) ?? "暂缺"} | 失败${safeNumber(runtime.executions_failed) ?? "暂缺"} | 未知${safeNumber(runtime.executions_unknown) ?? "暂缺"}`,
    );
    setText("summary-error-count", taskError);
    setText("summary-error-hint", taskError === 0 ? "点击查看核查状态" : "点击查看问题与处理建议");
    alertTrigger?.setAttribute(
      "aria-label",
      taskError === 0
        ? "当前没有待核查的自动任务，点击查看核查状态"
        : `查看${taskError ?? "当前"}项待核查事项、问题描述和处理建议`,
    );
    setText(
      "ops-task-states",
      `${safeNumber(runtime.task_count) ?? "暂缺"}项任务 | ${safeNumber(runtime.task_ok) ?? "暂缺"}正常 | ${safeNumber(runtime.task_error) ?? "暂缺"}异常`,
    );
    setText("ledger-executions", `${safeNumber(runtime.executions_total) ?? "暂缺"}次`);
    setText(
      "ledger-execution-detail",
      `完成${safeNumber(runtime.executions_completed) ?? "暂缺"} | 失败${safeNumber(runtime.executions_failed) ?? "暂缺"} | 未知${safeNumber(runtime.executions_unknown) ?? "暂缺"}`,
    );
  }

  function renderProjects(projects) {
    const ids = [
      "overview-business-records",
      "overview-projects",
      "summary-project-count",
      "summary-responsibility",
      "ledger-projects",
      "ledger-project-detail",
      "ledger-owner",
      "ledger-owner-detail",
    ];
    if (!sectionReady(projects)) {
      setUnavailable(ids);
      return;
    }

    const projectCount = safeNumber(projects.project_count);
    const unitCount = safeNumber(projects.unit_count);
    const owner = safeNumber(projects.owner_coverage);
    const liaison = safeNumber(projects.liaison_coverage);
    const hrbp = safeNumber(projects.hrbp_coverage);
    setText("overview-business-records", `${safeNumber(projects.business_record_count) ?? "暂缺"}条`);
    setText("overview-projects", `${projectCount ?? "暂缺"}项 / ${unitCount ?? "暂缺"}个单位`);
    setText("summary-project-count", projectCount);
    setText("summary-responsibility", `责任人${owner ?? "暂缺"}/${projectCount ?? "暂缺"} | 联络员${liaison ?? "暂缺"}/${projectCount ?? "暂缺"} | HRBP ${hrbp ?? "暂缺"}/${projectCount ?? "暂缺"}`);
    setText("ledger-projects", `${projectCount ?? "暂缺"}个AI项目`);
    setText("ledger-project-detail", `${unitCount ?? "暂缺"}个单位 | 平均阶段${safeNumber(projects.average_stage) ?? "暂缺"}%`);
    setText("ledger-owner", `责任人${owner ?? "暂缺"}/${projectCount ?? "暂缺"}`);
    setText("ledger-owner-detail", `联络员${liaison ?? "暂缺"}/${projectCount ?? "暂缺"} | HRBP ${hrbp ?? "暂缺"}/${projectCount ?? "暂缺"}`);
  }

  function renderCollaboration(collaboration) {
    const ids = [
      "overview-user-turns",
      "ops-group-turns",
      "ops-direct-turns",
      "ledger-turns",
      "ledger-turn-detail",
    ];
    if (!sectionReady(collaboration)) {
      setUnavailable(ids);
      return;
    }

    setText("overview-user-turns", `${safeNumber(collaboration.user_turns) ?? "暂缺"}轮`);
    setText("ops-group-turns", `${safeNumber(collaboration.group_turns) ?? "暂缺"}轮`);
    setText("ops-direct-turns", `${safeNumber(collaboration.direct_turns) ?? "暂缺"}轮`);
    setText("ledger-turns", `${safeNumber(collaboration.user_turns) ?? "暂缺"}轮`);
    setText(
      "ledger-turn-detail",
      `群聊${safeNumber(collaboration.group_turns) ?? "暂缺"} | 私聊${safeNumber(collaboration.direct_turns) ?? "暂缺"} | ${formatRangeDate(collaboration.window_start)}至${formatRangeDate(collaboration.window_end)}`,
    );
  }

  function renderMeetingDocumentPages(meeting) {
    const pageCount = safeNumber(meeting?.smart_document_page_count);
    const minutesCount = safeNumber(meeting?.meeting_minutes_page_count);
    const templateCount = safeNumber(meeting?.meeting_template_page_count);
    const hasComposition = minutesCount !== null && templateCount !== null;
    setText("overview-meeting-minutes", pageCount === null ? null : `${pageCount}页`);
    setText(
      "overview-meeting-composition",
      hasComposition ? `${minutesCount}次纪要 · ${templateCount}个模板` : null,
    );
    const link = $("#overview-meeting-link");
    link?.setAttribute(
      "aria-label",
      pageCount === null
        ? "打开会议纪要智能文档，页面数量暂缺"
        : `打开会议纪要智能文档，当前共${pageCount}页${hasComposition ? `，包含${minutesCount}次会议纪要和${templateCount}个会议纪要模板` : ""}`,
    );
  }

  function renderKnowledge(knowledge) {
    const ids = [
      "overview-knowledge-files",
      "summary-snapshot-count",
      "summary-knowledge-counts",
      "ops-snapshot-count",
      "ops-report-count",
      "ops-knowledge-count",
    ];
    if (!sectionReady(knowledge)) {
      setUnavailable(ids);
      return;
    }

    const files = safeNumber(knowledge.knowledge_file_count);
    const snapshots = safeNumber(knowledge.snapshot_count);
    const reports = safeNumber(knowledge.sync_report_count);
    setText("overview-knowledge-files", `${files ?? "暂缺"}份`);
    setText("summary-snapshot-count", snapshots);
    setText("summary-knowledge-counts", `${reports ?? "暂缺"}份同步报告 | ${files ?? "暂缺"}份知识文件`);
    setText("ops-snapshot-count", `${snapshots ?? "暂缺"}份`);
    setText("ops-report-count", `${reports ?? "暂缺"}份`);
    setText("ops-knowledge-count", `${files ?? "暂缺"}份`);
  }

  function renderMeeting(meeting) {
    const ids = ["meeting-date", "meeting-counts", "comparison-todos"];
    if (!sectionReady(meeting)) {
      setUnavailable(ids);
      renderMeetingDocumentPages(null);
      return;
    }

    setText("meeting-date", meeting.meeting_date);
    setText("meeting-counts", `${safeNumber(meeting.decision_count) ?? "暂缺"}项决策 | ${safeNumber(meeting.todo_count) ?? "暂缺"}项待办`);
    setText("comparison-todos", `${safeNumber(meeting.todo_count) ?? "暂缺"}项待办`);
    renderMeetingDocumentPages(meeting);
  }

  function renderWeekly(weekly) {
    const ids = [
      "weekly-candidates",
      "weekly-hard-gate",
      "weekly-system-selected",
      "weekly-final",
      "weekly-artifacts",
      "weekly-rolling",
      "weekly-preference",
      "comparison-input",
      "comparison-final",
      "comparison-artifacts",
      "comparison-preference",
    ];
    if (!sectionReady(weekly)) {
      setUnavailable(ids);
      return;
    }

    const candidates = safeNumber(weekly.candidate_count);
    const hardGate = safeNumber(weekly.hard_gate_count);
    const selected = safeNumber(weekly.system_selected_count);
    const finalCount = safeNumber(weekly.final_count);
    const artifacts = safeNumber(weekly.artifact_count);
    setText("weekly-candidates", candidates);
    setText("weekly-hard-gate", hardGate);
    setText("weekly-system-selected", selected);
    setText("weekly-final", finalCount);
    setText("weekly-artifacts", artifacts);
    setText(
      "weekly-rolling",
      `${weekly.rolling_label || "周期暂缺"} | ${safeNumber(weekly.rolling_completed_jobs) ?? "暂缺"}个生产任务完成 | ${safeNumber(weekly.rolling_artifacts) ?? "暂缺"}件不可变产物`,
    );
    setText("weekly-preference", `偏好规则 v${safeNumber(weekly.preference_version_start) ?? "暂缺"} → v${safeNumber(weekly.preference_version_end) ?? "暂缺"}`);
    setText("comparison-input", `${candidates ?? "暂缺"}条候选`);
    setText("comparison-final", `${finalCount ?? "暂缺"}条人工确认`);
    setText("comparison-artifacts", `${artifacts ?? "暂缺"}类成果`);
    setText("comparison-preference", `偏好v${safeNumber(weekly.preference_version_end) ?? "暂缺"}`);
  }

  function renderSourceInventory(payload) {
    const inventory = $("#source-inventory");
    const limitations = $("#limitations-list");
    if (!inventory || !limitations) return;
    inventory.replaceChildren();
    limitations.replaceChildren();

    const sections = payload?.sections || {};
    Object.entries(sectionNames).forEach(([key, label]) => {
      const section = sections[key] || {};
      const row = document.createElement("article");
      row.className = "source-row";
      const title = document.createElement("strong");
      const status = document.createElement("span");
      const time = document.createElement("small");
      title.textContent = label;
      status.textContent = section.status === "ready" ? `示例 ${section.evidence_level || ""}`.trim() : "暂缺数据";
      status.dataset.status = section.status === "ready" ? "ready" : "missing";
      time.textContent = `源时间 ${formatTimestamp(section.source_updated_at)}`;
      row.append(title, status, time);
      inventory.append(row);
    });

    const qualityLimitations = Array.isArray(payload?.quality?.limitations) ? payload.quality.limitations : [];
    const items = qualityLimitations.length ? qualityLimitations : ["证据限制说明暂缺，页面不据此推算结果。"];
    items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      limitations.append(li);
    });
    setText("privacy-note", payload?.quality?.privacy || "仅展示虚构合成数据，不展示原始消息与人员身份。");
  }

  function renderEvidence(payload) {
    state.evidence = payload;
    const sections = payload?.sections || {};
    renderRuntime(sections.runtime);
    renderProjects(sections.projects);
    renderCollaboration(sections.collaboration);
    renderKnowledge(sections.knowledge);
    renderMeeting(sections.meeting);
    renderWeekly(sections.weekly);
    renderSourceInventory(payload);

    const readyCount = Object.keys(sectionNames).filter((key) => sectionReady(sections[key])).length;
    const snapshotDate = sections.projects?.snapshot_date || sections.meeting?.meeting_date || "日期暂缺";
    setText("overview-source-date", snapshotDate);
    setText("freshness", payload?.generated_at ? `证据更新 ${formatTimestamp(payload.generated_at)}` : "证据时间暂缺");
    setText("global-data-status", `${readyCount}/6类证据源示例`);

    const sourceErrors = Array.isArray(payload?.quality?.source_errors) ? payload.quality.source_errors : [];
    const unavailable = payload?.status !== "ready" || readyCount === 0;
    if (unavailable || sourceErrors.length) {
      showError(unavailable ? "服务器证据快照暂不可用，所有缺失指标均保持为暂缺。" : `${sourceErrors.length}个证据源读取异常，页面已保留缺口。`);
    } else {
      hideError();
    }
  }

  function safeExternalUrl(value) {
    try {
      const url = new URL(value);
      return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password ? url.toString() : null;
    } catch {
      return null;
    }
  }

  function previewModeEnabled() {
    return true;
  }

  function previewDetailPayload(section) {
    const preview = window.WORKBENCH_PREVIEW_EVIDENCE;
    const data = preview?.sections?.[section];
    if (!preview || !data) return null;
    return {
      schema_version: preview.schema_version,
      status: preview.status,
      generated_at: preview.generated_at,
      section,
      data,
      quality: preview.quality,
      detail_schema_version: data.detail_schema_version,
      detail: data.detail,
    };
  }

  async function loadEvidenceDetail(section) {
    const payload = previewDetailPayload(section);
    if (!payload) throw new Error("示例详情暂缺");
    return payload;
  }

  function detailStatusLabel(status) {
    if (status === "ready") return "示例";
    if (status === "unavailable") return "暂不可用";
    return status || "状态暂缺";
  }

  function detailValue(value) {
    if (value === null || value === undefined || value === "") return "暂缺";
    if (value === true) return "是";
    if (value === false) return "否";
    return String(value);
  }

  function detailTime(value) {
    const dateOnly = String(value || "").match(/^\d{4}-\d{2}-\d{2}$/);
    return dateOnly ? dateOnly[0] : formatTimestamp(value);
  }

  function setDetailState(mode, message) {
    const drawer = $("#detail-drawer");
    const status = $("#detail-drawer-status");
    const content = $("#detail-drawer-content");
    if (drawer) drawer.dataset.state = mode;
    if (status) status.textContent = message;
    if (content) content.hidden = mode === "loading" || mode === "error";
  }

  function alertRecommendation(alert) {
    if (alert?.recommendation) return alert.recommendation;
    return "在 示例调度器 任务列表按最近状态筛选异常项，检查最近一次执行日志和依赖连接；修复后重跑，确认状态恢复正常再关闭。";
  }

  function detailAlerts(payload) {
    const declared = Array.isArray(payload?.detail?.alerts)
      ? payload.detail.alerts.filter((item) => item && item.severity === "high")
      : [];
    if (declared.length) return declared;
    const taskError = safeNumber(payload?.data?.task_error);
    if (!taskError) return [];
    return [{
      severity: "high",
      title: `当前有${taskError}项自动任务异常`,
      note: "异常来自最近任务状态；脱敏快照未公开任务名称与原始运行日志，不能据此判断具体根因。",
      recommendation: alertRecommendation(null),
    }];
  }

  function renderDetailAlerts(payload, visible) {
    const section = $("#detail-alerts-section");
    const list = $("#detail-alert-list");
    if (!section || !list) return 0;
    section.hidden = !visible;
    list.replaceChildren();
    if (!visible) return 0;

    const alerts = detailAlerts(payload);
    if (!alerts.length) {
      const empty = document.createElement("p");
      empty.className = "detail-alert-empty";
      empty.textContent = "当前证据快照没有待核查的自动任务。";
      list.append(empty);
      return 0;
    }

    alerts.forEach((alert) => {
      const card = document.createElement("article");
      card.className = "detail-alert-card";

      const header = document.createElement("header");
      const icon = document.createElement("i");
      icon.dataset.lucide = "triangle-alert";
      icon.setAttribute("aria-hidden", "true");
      const title = document.createElement("strong");
      title.textContent = alert.title || "自动任务状态待核查";
      header.append(icon, title);

      const description = document.createElement("div");
      const descriptionLabel = document.createElement("dt");
      const descriptionValue = document.createElement("dd");
      descriptionLabel.textContent = "问题描述";
      descriptionValue.textContent = alert.note || "异常来自最近任务状态；当前脱敏证据未提供更详细的问题说明。";
      description.append(descriptionLabel, descriptionValue);

      const recommendation = document.createElement("div");
      const recommendationLabel = document.createElement("dt");
      const recommendationValue = document.createElement("dd");
      recommendationLabel.textContent = "处理建议";
      recommendationValue.textContent = alertRecommendation(alert);
      recommendation.append(recommendationLabel, recommendationValue);

      const facts = document.createElement("dl");
      facts.append(description, recommendation);
      card.append(header, facts);
      list.append(card);
    });
    return alerts.length;
  }

  function renderDetailPayload(payload, mode = "evidence") {
    if (payload?.detail_schema_version !== 1 || !payload.detail) {
      throw new Error("详情契约版本不受支持");
    }

    const detail = payload.detail;
    const source = detail.source || {};
    const freshness = detail.freshness || {};
    const unavailable = freshness.status !== "ready";
    const alertMode = mode === "alerts";
    setText("detail-drawer-eyebrow", alertMode ? "异常 · 问题说明与处理建议" : `${sectionNames[payload.section] || "证据"} · 证据详情`);
    setText("detail-drawer-title", alertMode ? "待核查事项" : source.label || sectionNames[payload.section] || "证据详情");
    setText("detail-source-label", source.label);
    setText("detail-source-kind", sourceKindNames[source.kind] || source.kind);
    setText("detail-source-access", sourceAccessNames[source.access] || source.access);
    setText("detail-freshness-status", `${detailStatusLabel(freshness.status)}${freshness.evidence_level ? ` · ${freshness.evidence_level}` : ""}`);
    setText("detail-source-updated", detailTime(freshness.source_updated_at));
    const hasWindow = freshness.window_start || freshness.window_end;
    setText("detail-window", hasWindow ? `${detailTime(freshness.window_start)} 至 ${detailTime(freshness.window_end)}` : "未提供统计窗口");
    setText("detail-definition", detail.definition || "口径说明暂缺，页面不据此推算结果。");
    const alertCount = renderDetailAlerts(payload, alertMode);

    const metrics = $("#detail-metrics");
    if (metrics) {
      metrics.replaceChildren();
      const items = Array.isArray(detail.metrics) ? detail.metrics : [];
      (items.length ? items : [{ label: "当前无可展示指标", value: "未展示任何推算值" }]).forEach((metric) => {
        const row = document.createElement("div");
        const label = document.createElement("dt");
        const value = document.createElement("dd");
        label.textContent = metric.label || "未命名指标";
        value.textContent = detailValue(metric.value);
        row.append(label, value);
        metrics.append(row);
      });
    }

    const limitations = $("#detail-limitations");
    if (limitations) {
      limitations.replaceChildren();
      const items = Array.isArray(detail.limitations) && detail.limitations.length
        ? detail.limitations
        : ["限制说明暂缺，页面不据此推算结果。"];
      items.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        limitations.append(li);
      });
    }

    const sourceLink = $("#detail-source-link");
    const sourceUrl = source.access === "verified_deeplink" ? safeExternalUrl(source.url) : null;
    if (sourceLink) {
      sourceLink.hidden = !sourceUrl;
      if (sourceUrl) {
        sourceLink.href = sourceUrl;
        sourceLink.firstChild.textContent = source.url_label || "打开已核验来源";
      } else {
        sourceLink.removeAttribute("href");
      }
    }

    setDetailState(unavailable ? "unavailable" : "success", unavailable
      ? "该类证据暂不可用，未展示任何推算指标。"
      : alertMode
        ? alertCount > 0 ? `已读取 ${alertCount} 项待核查事项。` : "当前没有待核查的自动任务。"
        : "详情已读取。");
    if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.7 } });
  }

  async function openDetailDrawer(trigger) {
    const drawer = $("#detail-drawer");
    const section = trigger?.dataset.evidenceSection;
    const detailMode = trigger?.dataset.detailMode || "evidence";
    if (!drawer || !sectionNames[section]) return;

    state.detailTrigger = trigger;
    state.detailMode = detailMode;
    const request = ++state.detailRequest;
    setText("detail-drawer-eyebrow", detailMode === "alerts" ? "异常 · 问题说明与处理建议" : `${sectionNames[section]} · 证据详情`);
    setText("detail-drawer-title", "正在读取");
    setDetailState("loading", detailMode === "alerts" ? "正在读取待核查事项…" : `正在读取${sectionNames[section]}详情…`);
    if (!drawer.open) {
      document.documentElement.classList.add("detail-drawer-open");
      drawer.showModal();
    }

    try {
      const payload = await loadEvidenceDetail(section);
      if (request !== state.detailRequest || !drawer.open) return;
      renderDetailPayload(payload, detailMode);
    } catch (error) {
      if (request !== state.detailRequest || !drawer.open) return;
      setDetailState("error", `详情读取失败：${error instanceof Error ? error.message : "未知错误"}。主驾驶舱仍可继续使用。`);
    }
  }

  function renderBoards(payload) {
    state.boards = payload;
    const byKey = new Map((payload?.boards || []).map((board) => [board.key, board]));
    $$('[data-board-link]').forEach((link) => {
      const board = byKey.get(link.dataset.boardLink);
      const url = safeExternalUrl(board?.url);
      if (url) link.href = url;
    });
  }

  function showError(message) {
    const banner = $("#error-banner");
    setText("error-message", message);
    if (banner) banner.hidden = false;
  }

  function hideError() {
    const banner = $("#error-banner");
    if (banner) banner.hidden = true;
  }



  function setLoading(loading) {
    state.loading = loading;
    const button = $("#refresh-button");
    if (!button) return;
    button.disabled = loading;
    button.classList.toggle("is-loading", loading);
    const label = $("span", button);
    if (label) label.textContent = loading ? "读取中" : "重新读取";
  }

  async function loadData(forceBoards = false) {
    if (state.loading) return;
    setLoading(true);
    const previewMode = previewModeEnabled();
    if (previewMode) {
      const preview = window.WORKBENCH_PREVIEW_EVIDENCE;
      if (preview) {
        renderEvidence(preview);
        setText("freshness", `公开演示 | 样本 ${preview.preview_date || "日期暂缺"}`);
        setText("global-data-status", "合成数据 · 无实时连接");
        const notice = $("#preview-notice");
        if (notice) notice.hidden = false;
        hideError();
      } else {
        showError("本地预览快照未加载，所有证据指标保持为暂缺。");
      }
      setLoading(false);
      if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.7 } });
      return;
    }
  }

  function activateView(view, updateHash = true, focus = false) {
    const allowed = ["overview", "operations", "workflows"];
    const next = allowed.includes(view) ? view : "overview";
    state.activeView = next;
    $$('[data-view-target]').forEach((button) => {
      button.setAttribute("aria-selected", String(button.dataset.viewTarget === next));
    });
    $$('[data-view]').forEach((panel) => {
      const active = panel.dataset.view === next;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
      if (active && focus) panel.focus({ preventScroll: true });
    });
    if (updateHash) history.replaceState(null, "", `#${next}`);
    syncMotionFlows();
  }

  function activateWorkflow(workflow) {
    const next = workflow === "weekly" ? "weekly" : "meeting";
    state.mobileWorkflow = next;
    const panel = $("#view-workflows");
    if (panel) panel.dataset.mobileWorkflow = next;
    $$('[data-workflow-target]').forEach((button) => {
      button.setAttribute("aria-selected", String(button.dataset.workflowTarget === next));
    });
    syncWorkflowAria();
    resetMotionFlow("workflows");
  }

  function syncWorkflowAria() {
    const mobile = window.matchMedia("(max-width: 720px)").matches;
    $$('[data-workflow]').forEach((lane) => {
      const hidden = mobile && lane.dataset.workflow !== state.mobileWorkflow;
      lane.setAttribute("aria-hidden", String(hidden));
    });
  }

  function setupNavigation() {
    $$('[data-view-target]').forEach((button) => {
      button.addEventListener("click", () => activateView(button.dataset.viewTarget, true, true));
      button.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        const buttons = $$('[data-view-target]');
        const index = buttons.indexOf(button);
        const offset = event.key === "ArrowRight" ? 1 : -1;
        const target = buttons[(index + offset + buttons.length) % buttons.length];
        event.preventDefault();
        target.focus();
        target.click();
      });
    });
    $$('[data-workflow-target]').forEach((button) => {
      button.addEventListener("click", () => activateWorkflow(button.dataset.workflowTarget));
    });
    window.addEventListener("hashchange", () => activateView(location.hash.slice(1), false));
    const media = window.matchMedia("(max-width: 720px)");
    media.addEventListener?.("change", syncWorkflowAria);
  }

  function setupDialog() {
    const dialog = $("#evidence-dialog");
    $("#method-button")?.addEventListener("click", () => dialog?.showModal());
    $("#dialog-close")?.addEventListener("click", () => dialog?.close());
    dialog?.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  }

  function setupDetailDrawer() {
    const drawer = $("#detail-drawer");
    $$('[data-evidence-section]').forEach((trigger) => {
      trigger.addEventListener("click", () => openDetailDrawer(trigger));
      trigger.addEventListener("keydown", (event) => {
        if (!["Enter", " "].includes(event.key)) return;
        event.preventDefault();
        openDetailDrawer(trigger);
      });
    });
    $("#detail-drawer-close")?.addEventListener("click", () => drawer?.close());
    drawer?.addEventListener("click", (event) => {
      if (event.target === drawer) drawer.close();
    });
    drawer?.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      drawer.close();
    });
    drawer?.addEventListener("close", () => {
      state.detailRequest += 1;
      document.documentElement.classList.remove("detail-drawer-open");
      const trigger = state.detailTrigger;
      state.detailTrigger = null;
      state.detailMode = "evidence";
      trigger?.focus({ preventScroll: true });
    });
  }

  function initialize() {
    if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.7 } });
    setupNavigation();
    setupDialog();
    setupDetailDrawer();
    setupMotionFlows();
    $("#refresh-button")?.addEventListener("click", () => loadData(true));
    $("#error-retry")?.addEventListener("click", () => loadData(false));
    activateView(location.hash.slice(1), false);
    activateWorkflow("meeting");
    loadData(false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
