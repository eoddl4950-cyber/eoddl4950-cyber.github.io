import { useMemo, useState } from 'react';
import {
  AI_LOOP_STEPS,
  DECISION_FILTERS,
  TECH_DECISIONS,
  TOOL_CHECK_ROWS,
  type DecisionStatus,
} from '../data/studioPortfolio';

export function MethodSection() {
  const [statusFilter, setStatusFilter] = useState<DecisionStatus>('all');

  const filteredDecisions = useMemo(() => {
    if (statusFilter === 'all') return TECH_DECISIONS;
    return TECH_DECISIONS.filter((row) => row.status === statusFilter);
  }, [statusFilter]);

  return (
    <section id="method" className="section-method" aria-labelledby="method-heading">
      <div className="container">
        <div className="section-head-row">
          <div>
            <span className="kicker-code">02 / AX OPERATING SYSTEM &amp; DECISION LEDGER</span>
            <h2 id="method-heading" className="section-title">
              일하는 방식과 기술 판단
            </h2>
            <p className="section-subtitle">
              AI에게 맡길 영역과 사람이 끝까지 검증할 기준을 나누고, 써 본 도구는 수치와 운영 부담을 기준으로 도입하거나 과감히 버립니다.
            </p>
          </div>
        </div>

        {/* 1. 5-Step AI Operating Loop */}
        <div className="method-block">
          <div className="method-block-head">
            <h3 className="method-block-title">5단계 AI 운영 루프</h3>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
              01 SEPARATION → 05 UPSTREAM FIX
            </span>
          </div>

          <div className="loop-grid">
            {AI_LOOP_STEPS.map((step) => (
              <article key={step.num} className="loop-cell">
                <div>
                  <div className="loop-num">
                    <span>{step.num}</span>
                    <span className="loop-code">{step.code}</span>
                  </div>
                  <h4 className="loop-title">{step.title}</h4>
                  <p className="loop-rule">{step.rule}</p>
                </div>

                <div className="loop-evidence">
                  <div className="loop-evidence-title">{step.evidenceTitle}</div>
                  <p className="loop-evidence-body">{step.evidenceBody}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="transparency-note">
            <span className="transparency-label">TRANSPARENCY · 작업 투명 표기</span>
            <p className="transparency-text">
              제작에 쓰는 코드는 AI 코딩 도구(Codex, Claude Code)로 만들었습니다. 저는 무엇을 만들지, 어떤 기준을 적용할지, 무엇을 고칠지를 정했습니다.
            </p>
          </div>
        </div>

        {/* 2. 2026.09—12 Tech Decision Log */}
        <div className="method-block">
          <div className="method-block-head">
            <div>
              <h3 className="method-block-title">2026.09—12 써 보고 도입하거나 버린 기술 원장</h3>
            </div>
            <div className="decision-filters" role="group" aria-label="기술 판단 상태 필터">
              {DECISION_FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  className="decision-filter-btn pressable"
                  data-active={statusFilter === filter.id}
                  aria-pressed={statusFilter === filter.id}
                  onClick={() => setStatusFilter(filter.id)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <div className="studio-table" role="table" aria-label="기술 도입 및 폐기 판단 원장">
            <div className="ledger-head" role="row">
              <span role="columnheader">PERIOD</span>
              <span role="columnheader">실험·검토 대상</span>
              <span role="columnheader">현장 확인 내용</span>
              <span role="columnheader">판단</span>
              <span role="columnheader">반영 결과</span>
            </div>

            {filteredDecisions.map((row) => (
              <div key={`${row.period}-${row.experiment}`} className="ledger-row" role="row">
                <span className="ledger-period" role="cell">
                  {row.period}
                </span>
                <span className="ledger-exp" role="cell">
                  {row.experiment}
                </span>
                <span className="ledger-finding" role="cell">
                  {row.finding}
                </span>
                <span className="ledger-status-wrap" role="cell">
                  <span className="status-stamp" data-status={row.status}>
                    {row.statusLabel}
                  </span>
                </span>
                <span className="ledger-outcome" role="cell">
                  {row.outcome}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Tool-by-Tool Human Verification Standards */}
        <div className="method-block">
          <div className="method-block-head">
            <h3 className="method-block-title">도구별 사람 검증 기준표</h3>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
              6 PRODUCTION STAGES · HUMAN GATE
            </span>
          </div>

          <div className="studio-table" role="table" aria-label="제작 단계별 도구 및 사람 검증 기준">
            <div className="tool-head" role="row">
              <span role="columnheader">단계</span>
              <span role="columnheader">사용 도구</span>
              <span role="columnheader">사람이 직접 확인하는 기준</span>
            </div>

            {TOOL_CHECK_ROWS.map((row) => (
              <div key={row.stage} className="tool-row" role="row">
                <span className="tool-stage" role="cell">
                  {row.stage}
                </span>
                <span className="tool-stack" role="cell">
                  {row.tools}
                </span>
                <span className="tool-check" role="cell">
                  {row.humanCheck}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
