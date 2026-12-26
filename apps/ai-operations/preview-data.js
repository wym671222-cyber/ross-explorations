window.WORKBENCH_PREVIEW_EVIDENCE = {
  "schema_version": 1,
  "status": "ready",
  "generated_at": "2026-11-06T00:00:00Z",
  "preview_date": "2026-11-06",
  "sections": {
    "runtime": {
      "status": "ready",
      "evidence_level": "虚构示例",
      "source_updated_at": "2026-11-02T05:09:22+00:00",
      "window_start": "2026-11-02T09:45:22+08:00",
      "window_end": "2026-11-02T10:20:28+08:00",
      "process_alive": true,
      "gateway_state": "running",
      "wecom_connected": true,
      "task_count": 8,
      "task_ok": 7,
      "task_error": 1,
      "executions_total": 40,
      "executions_completed": 35,
      "executions_failed": 3,
      "executions_unknown": 2,
      "detail_schema_version": 1,
      "detail": {
        "source": {
          "id": "hermes-runtime-aggregate",
          "label": "示例调度器 运行状态聚合",
          "kind": "runtime_aggregate",
          "access": "aggregate_only",
          "url": null,
          "url_label": null
        },
        "freshness": {
          "status": "ready",
          "evidence_level": "虚构示例",
          "source_updated_at": "2026-11-02T05:09:22+00:00",
          "window_start": "2026-11-02T09:45:22+08:00",
          "window_end": "2026-11-02T10:20:28+08:00"
        },
        "definition": "公开演示：展示 示例调度器 进程、网关、企微连接和保留窗口内的任务执行聚合状态。",
        "metrics": [
          {
            "key": "process_alive",
            "label": "进程存活",
            "value": true
          },
          {
            "key": "gateway_state",
            "label": "网关状态",
            "value": "running"
          },
          {
            "key": "task_count",
            "label": "任务数",
            "value": 8
          },
          {
            "key": "executions_total",
            "label": "保留窗口执行数",
            "value": 40
          }
        ],
        "alerts": [
          {
            "severity": "high",
            "title": "当前有1项自动任务异常",
            "note": "异常来自最近任务状态；合成示例快照未公开任务名称与原始运行日志，不能据此判断具体根因。",
            "recommendation": "在 示例调度器 任务列表按最近状态筛选异常项，检查最近一次执行日志和依赖连接；修复后重跑，确认状态恢复正常再关闭。"
          }
        ],
        "limitations": [
          "仅展示合成示例聚合证据，不提供原始记录链接。",
          "所有指标为公开演示合成数据，不连接生产系统。"
        ]
      }
    },
    "projects": {
      "status": "ready",
      "evidence_level": "虚构示例",
      "source_updated_at": "2026-11-02T18:09:30+00:00",
      "snapshot_date": "2026-11-02",
      "project_count": 6,
      "unit_count": 4,
      "average_stage": 35,
      "owner_coverage": 5,
      "liaison_coverage": 6,
      "hrbp_coverage": 4,
      "business_record_count": 24,
      "detail_schema_version": 1,
      "detail": {
        "source": {
          "id": "projects-tencent-docs",
          "label": "腾讯文档·AI协会运营系统",
          "kind": "tencent_docs",
          "access": "aggregate_only",
          "url": null,
          "url_label": null
        },
        "freshness": {
          "status": "ready",
          "evidence_level": "虚构示例",
          "source_updated_at": "2026-11-02T18:09:30+00:00",
          "window_start": null,
          "window_end": null
        },
        "definition": "公开演示：项目数量、覆盖单位和责任链字段来自虚构样本；成熟度阶段不等于工期完成率。",
        "metrics": [
          {
            "key": "project_count",
            "label": "项目数",
            "value": 6
          },
          {
            "key": "unit_count",
            "label": "涉及单位数",
            "value": 4
          },
          {
            "key": "average_stage",
            "label": "平均成熟度阶段",
            "value": 35
          },
          {
            "key": "business_record_count",
            "label": "业务记录数",
            "value": 24
          }
        ],
        "limitations": [
          "所有指标为公开演示合成数据，不连接生产系统。",
          "所有指标为公开演示合成数据，不连接生产系统。"
        ]
      }
    },
    "collaboration": {
      "status": "ready",
      "evidence_level": "虚构示例",
      "source_updated_at": "2026-11-02T02:20:28+00:00",
      "window_start": "2026-11-02T16:24:29+08:00",
      "window_end": "2026-11-02T15:00:48+08:00",
      "user_turns": 60,
      "group_turns": 36,
      "direct_turns": 24,
      "detail_schema_version": 1,
      "detail": {
        "source": {
          "id": "wecom-collaboration-aggregate",
          "label": "企业微信协作聚合",
          "kind": "wecom_aggregate",
          "access": "aggregate_only",
          "url": null,
          "url_label": null
        },
        "freshness": {
          "status": "ready",
          "evidence_level": "虚构示例",
          "source_updated_at": "2026-11-02T02:20:28+00:00",
          "window_start": "2026-11-02T16:24:29+08:00",
          "window_end": "2026-11-02T15:00:48+08:00"
        },
        "definition": "公开演示：只统计去标识化后的用户发起轮次、群聊轮次和私聊轮次，不展示消息正文或人员身份。",
        "metrics": [
          {
            "key": "user_turns",
            "label": "用户发起轮次",
            "value": 60
          },
          {
            "key": "group_turns",
            "label": "群聊轮次",
            "value": 36
          },
          {
            "key": "direct_turns",
            "label": "私聊轮次",
            "value": 24
          }
        ],
        "limitations": [
          "仅展示合成示例聚合证据，不提供原始记录链接。",
          "所有指标为公开演示合成数据，不连接生产系统。"
        ]
      }
    },
    "knowledge": {
      "status": "ready",
      "evidence_level": "虚构示例",
      "source_updated_at": "2026-11-02T02:18:23+00:00",
      "knowledge_file_count": 20,
      "snapshot_count": 6,
      "sync_report_count": 6,
      "detail_schema_version": 1,
      "detail": {
        "source": {
          "id": "knowledge-files-aggregate",
          "label": "结构化知识文件聚合",
          "kind": "knowledge_aggregate",
          "access": "aggregate_only",
          "url": null,
          "url_label": null
        },
        "freshness": {
          "status": "ready",
          "evidence_level": "虚构示例",
          "source_updated_at": "2026-11-02T02:18:23+00:00",
          "window_start": null,
          "window_end": null
        },
        "definition": "公开演示：按结构化知识文件、快照和同步报告的合成示例数量展示知识沉淀规模。",
        "metrics": [
          {
            "key": "knowledge_file_count",
            "label": "知识文件数",
            "value": 20
          },
          {
            "key": "snapshot_count",
            "label": "快照数",
            "value": 6
          },
          {
            "key": "sync_report_count",
            "label": "同步报告数",
            "value": 6
          }
        ],
        "limitations": [
          "仅展示合成示例聚合证据，不提供原始记录链接。",
          "所有指标为公开演示合成数据，不连接生产系统。"
        ]
      }
    },
    "meeting": {
      "status": "ready",
      "evidence_level": "虚构示例",
      "source_updated_at": "2026-11-02",
      "meeting_date": "2026-11-02",
      "smart_document_page_count": 3,
      "meeting_minutes_page_count": 2,
      "meeting_template_page_count": 1,
      "document_page_count_verified_at": "2026-11-02",
      "decision_count": 4,
      "todo_count": 8,
      "detail_schema_version": 1,
      "detail": {
        "source": {
          "id": "meeting-tencent-docs",
          "label": "腾讯文档·工作组周例会",
          "kind": "tencent_docs",
          "access": "aggregate_only",
          "url": null,
          "url_label": null
        },
        "freshness": {
          "status": "ready",
          "evidence_level": "虚构示例",
          "source_updated_at": "2026-11-02",
          "window_start": null,
          "window_end": null
        },
        "definition": "公开演示：智能文档页面数按页面构成统计；示例页数包含会议纪要与模板。决议和待办来自最近一次本地纪要。",
        "metrics": [
          {
            "key": "smart_document_page_count",
            "label": "智能文档页面数",
            "value": 3
          },
          {
            "key": "meeting_minutes_page_count",
            "label": "会议纪要页面数",
            "value": 2
          },
          {
            "key": "meeting_template_page_count",
            "label": "会议纪要模板页面数",
            "value": 1
          },
          {
            "key": "decision_count",
            "label": "决议数",
            "value": 4
          },
          {
            "key": "todo_count",
            "label": "待办数",
            "value": 8
          }
        ],
        "limitations": [
          "所有指标为公开演示合成数据，不连接生产系统。",
          "所有指标为公开演示合成数据，不连接生产系统。"
        ]
      }
    },
    "weekly": {
      "status": "ready",
      "evidence_level": "虚构示例",
      "source_updated_at": "2026-11-02T03:18:49+00:00",
      "candidate_count": 12,
      "hard_gate_count": 10,
      "system_selected_count": 8,
      "final_count": 6,
      "artifact_count": 5,
      "rolling_label": "示例周期",
      "rolling_completed_jobs": 6,
      "rolling_artifacts": 10,
      "preference_version_start": 1,
      "preference_version_end": 2,
      "detail_schema_version": 1,
      "detail": {
        "source": {
          "id": "weekly-report-system",
          "label": "AI协会周报系统",
          "kind": "weekly_system",
          "access": "aggregate_only",
          "url": null,
          "url_label": null
        },
        "freshness": {
          "status": "ready",
          "evidence_level": "虚构示例",
          "source_updated_at": "2026-11-02T03:18:49+00:00",
          "window_start": null,
          "window_end": null
        },
        "definition": "公开演示：展示周报生产候选、硬门槛、人工确认和归档产物的历史证据，不把候选保留视为已经发送。",
        "metrics": [
          {
            "key": "candidate_count",
            "label": "候选数",
            "value": 12
          },
          {
            "key": "hard_gate_count",
            "label": "通过硬门槛数",
            "value": 10
          },
          {
            "key": "final_count",
            "label": "最终保留数",
            "value": 6
          },
          {
            "key": "artifact_count",
            "label": "归档产物数",
            "value": 5
          }
        ],
        "limitations": [
          "所有指标为公开演示合成数据，不连接生产系统。",
          "所有指标为公开演示合成数据，不连接生产系统。"
        ]
      }
    }
  },
  "quality": {
    "source_errors": [],
    "limitations": [
      "所有指标为公开演示合成数据，不连接生产系统。",
      "执行历史按当时约15天保留窗口展示，不计算30天成功率。",
      "成熟度阶段不是实际工期完成率。",
      "演示不执行会议转写、消息发送或真实业务操作。"
    ],
    "privacy": "公开版本仅含虚构合成数据；未连接企业微信、腾讯文档、生产网关或内部台账。"
  }
};
