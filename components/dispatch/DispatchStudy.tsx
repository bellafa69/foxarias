'use client'

import { useState } from 'react'
import s from './DispatchStudy.module.css'
import {
  BOOKINGS, CAPTION, DAYS, DAY_END, DAY_START, FOCUS_DAY, FROM_UNIT, MOVING, OVERLAP,
  STATES, TICKS, TO_UNIT, UNITS, WEEK_LABEL, fmt, type Booking, type DayKey,
} from './data'

// Lead visual for the fleet page and the homepage: one equipment schedule in
// two states. It always opens on the conflict, never autoplays, and both
// states share the same layout, so only the bookings that change move.
// Desktop shows the week with Wednesday expanded on an hour scale; narrow
// containers get a deliberate Wednesday-only crop of the three cranes.

const SPAN = DAY_END - DAY_START
// Positions on the hour scale, inside the cell's insets (--pl / --pr).
const frac = (h: number) => (h - DAY_START) / SPAN
const pct = (h: number) => `calc(var(--pl) + (100% - var(--pl) - var(--pr)) * ${frac(h)})`
const wpct = (a: number, b: number) => `calc((100% - var(--pl) - var(--pr)) * ${(b - a) / SPAN})`

function Warn({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 1.8 15 14H1L8 1.8Z" fill="currentColor" />
      <path d="M8 6v3.6" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="8" cy="11.7" r=".9" fill="#fff" />
    </svg>
  )
}

function Check({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="7" fill="currentColor" />
      <path d="m4.8 8.2 2.1 2.1 4.3-4.5" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Bar({ b, focus, conflict, moved }: { b: Booking; focus: boolean; conflict?: boolean; moved?: boolean }) {
  const cls = [s.bar, s[b.kind], conflict && s.conflict, moved && s.moved, b.lane === 1 && s.lane1].filter(Boolean).join(' ')
  const style = focus ? { left: pct(b.start), width: wpct(b.start, b.end) } : undefined
  return (
    <div className={cls} style={style}>
      <span className={s.barTitle}>
        {conflict && <Warn className={s.barIcon} />}
        {b.title}
      </span>
      <span className={s.barMeta}>
        {moved ? <>Reassigned · </> : b.job ? <span className={s.jobId}>{b.job} · </span> : null}
        {fmt(b.start)}–{fmt(b.end)}
      </span>
    </div>
  )
}

// Everything in one day cell for one unit, in either state.
function Cell({ unit, day, resolved, focus }: { unit: string; day: DayKey; resolved: boolean; focus: boolean }) {
  const list = BOOKINGS.filter(b => b.unit === unit && b.day === day)
  const isConflictCell = day === MOVING.day && unit === FROM_UNIT
  const isTargetCell = day === MOVING.day && unit === TO_UNIT
  return (
    <>
      {focus && TICKS.map(h => <i key={h} className={s.hourLine} style={{ left: pct(h) }} aria-hidden />)}
      {list.map(b => (
        <Bar key={b.id} b={b} focus={focus} conflict={!resolved && isConflictCell && b.id === 'b2'} />
      ))}

      {isConflictCell && (
        <>
          <div className={`${s.swap} ${s.under} ${resolved ? s.off : s.on}`} aria-hidden>
            {focus && <div className={s.overlapBand} style={{ left: pct(OVERLAP.start), width: wpct(OVERLAP.start, OVERLAP.end) }} />}
          </div>
          <div className={`${s.swap} ${resolved ? s.off : s.on}`}>
            <Bar b={MOVING} focus={focus} conflict />
            {focus && (
              <div className={s.overlapTag} style={{ '--at': pct(OVERLAP.end), '--at-start': pct(OVERLAP.start) } as React.CSSProperties}>
                <Warn className={s.tagIcon} /> Overlap {fmt(OVERLAP.start)}–{fmt(OVERLAP.end)}
              </div>
            )}
          </div>
          <div className={`${s.swap} ${resolved ? s.on : s.off}`} aria-hidden={!resolved}>
            <div className={`${s.ghost} ${s.lane1}`} style={focus ? { left: pct(MOVING.start), width: wpct(MOVING.start, MOVING.end) } : undefined}>
              Moved to Crane 14
            </div>
          </div>
        </>
      )}

      {isTargetCell && (
        <>
          <div className={`${s.swap} ${resolved ? s.off : s.on}`}>
            <div className={s.available} style={focus ? { left: pct(DAY_START), width: wpct(DAY_START, DAY_END) } : undefined}>
              Available all day
            </div>
          </div>
          <div className={`${s.swap} ${resolved ? s.on : s.off}`}>
            <Bar b={{ ...MOVING, lane: 0 }} focus={focus} moved />
          </div>
        </>
      )}
    </>
  )
}

function Status({ resolved }: { resolved: boolean }) {
  return resolved ? (
    <span className={`${s.pill} ${s.pillOk}`}><Check className={s.pillIcon} /> No conflicts</span>
  ) : (
    <span className={`${s.pill} ${s.pillBad}`}><Warn className={s.pillIcon} /> 1 conflict</span>
  )
}

function Strip({ resolved, onResolve, onUndo, compact }: { resolved: boolean; onResolve: () => void; onUndo: () => void; compact?: boolean }) {
  return (
    <div className={`${s.strip} ${resolved ? s.stripOk : s.stripBad} ${compact ? s.stripCompact : ''}`}>
      {resolved ? (
        <>
          <Check className={s.stripIcon} />
          <div className={s.stripText}>
            <strong>Conflict cleared</strong>
            <span>Westline steel set moved from Crane 03 to Crane 14, same times. Crane 03 now runs Civic clinic HVAC only.</span>
          </div>
          <button type="button" className={s.btnGhost} onClick={onUndo}>Undo</button>
        </>
      ) : (
        <>
          <Warn className={s.stripIcon} />
          <div className={s.stripText}>
            <strong>Crane 03 is double-booked on Wed 11 Nov</strong>
            <span>Civic clinic HVAC (08:00–14:00) and Westline steel set (11:00–17:00) overlap for three hours.</span>
          </div>
          <div className={s.stripAction}>
            {!compact && <span className={s.suggest}>Crane 14 · 60 t · free all day</span>}
            <button type="button" className={s.btn} onClick={onResolve}>Reassign Westline to Crane 14</button>
          </div>
        </>
      )}
    </div>
  )
}

function Desktop({ resolved, set }: { resolved: boolean; set: (n: number) => void }) {
  return (
    <div className={s.desk}>
      <div className={s.top}>
        <div>
          <div className={s.eyebrow}>Weekly dispatch</div>
          <div className={s.h}>Equipment schedule</div>
        </div>
        <div className={s.tabs} aria-hidden>
          <span>Jobs</span><span>Crews</span><span className={s.tabOn}>Equipment</span>
        </div>
        <div className={s.topRight}>
          <span className={s.week}>{WEEK_LABEL}</span>
          <Status resolved={resolved} />
        </div>
      </div>

      <Strip resolved={resolved} onResolve={() => set(1)} onUndo={() => set(0)} />

      <div className={s.grid}>
        <div className={`${s.headCell} ${s.unitHead}`}>Equipment</div>
        {DAYS.map(d => (
          <div key={d.key} className={`${s.headCell} ${d.key === FOCUS_DAY ? s.focusHead : ''} ${d.key === 'sat' || d.key === 'sun' ? s.weekend : ''}`}>
            <span className={s.dayName}>{d.name} <b>{d.date}</b></span>
            {d.key === FOCUS_DAY && (
              <span className={s.ticks} aria-hidden>
                {TICKS.map(h => <i key={h} style={{ left: pct(h) }}>{String(h).padStart(2, '0')}</i>)}
              </span>
            )}
          </div>
        ))}

        {UNITS.map(u => (
          <div key={u.id} className={`${s.row} ${u.id === FROM_UNIT ? s.rowTall : ''}`}>
            <div className={s.unit}>
              <span className={s.unitName}>{u.name}</span>
              <span className={s.unitSpec}>{u.spec}</span>
            </div>
            {DAYS.map(d => (
              <div key={d.key} className={`${s.cell} ${d.key === FOCUS_DAY ? s.focusCell : ''} ${d.key === 'sat' || d.key === 'sun' ? s.weekend : ''}`}>
                <Cell unit={u.id} day={d.key} resolved={resolved} focus={d.key === FOCUS_DAY} />
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className={s.legend}>
        <span><i className={`${s.key} ${s.keyJob}`} />Job</span>
        <span><i className={`${s.key} ${s.keyService}`} />Service</span>
        <span><i className={`${s.key} ${s.keyTransport}`} />Transport</span>
        <span><Warn className={s.legendIcon} />Conflict</span>
        <span className={s.legendRight}>Wednesday shown by hour · all times local</span>
      </div>
    </div>
  )
}

function Phone({ resolved, set }: { resolved: boolean; set: (n: number) => void }) {
  const cranes = UNITS.filter(u => u.crane)
  return (
    <div className={s.phone}>
      <div className={s.phoneTop}>
        <div>
          <div className={s.eyebrow}>Equipment · cranes</div>
          <div className={s.h}>Wed 11 Nov</div>
        </div>
        <Status resolved={resolved} />
      </div>
      <Strip resolved={resolved} onResolve={() => set(1)} onUndo={() => set(0)} compact />
      <div className={s.pGrid}>
        <div className={s.pAxis} aria-hidden>
          {TICKS.map(h => <i key={h} style={{ left: pct(h) }}>{String(h).padStart(2, '0')}</i>)}
        </div>
        {cranes.map(u => (
          <div key={u.id} className={`${s.pRow} ${u.id === FROM_UNIT ? s.rowTall : ''}`}>
            <div className={s.pUnit}>
              <span className={s.unitName}>{u.name}</span>
              <span className={s.unitSpec}>{u.spec.split(' · ')[0]}</span>
            </div>
            <div className={`${s.cell} ${s.focusCell}`}>
              <Cell unit={u.id} day={FOCUS_DAY} resolved={resolved} focus />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function DispatchStudy({ id }: { id?: string }) {
  const [state, setState] = useState(0)
  const resolved = state === 1
  const current = STATES[state]

  return (
    <figure className={s.root} id={id}>
      <div className={s.controls}>
        <div className={s.capLeft}>
          <span className={s.capLabel}>{CAPTION.label}</span>
          <span>{CAPTION.title}</span>
        </div>
        <div className={s.stepper} role="group" aria-label="Dispatch example states">
          {STATES.map((st, i) => (
            <button
              key={st.key}
              type="button"
              className={`${s.step} ${i === state ? s.stepOn : ''}`}
              aria-pressed={i === state}
              onClick={() => setState(i)}
            >
              <span className={s.stepNum}>{st.step}</span>{st.label}
            </button>
          ))}
          <span className={s.arrows}>
            <button type="button" className={s.arrow} aria-label="Previous state" disabled={state === 0} onClick={() => setState(0)}>←</button>
            <button type="button" className={s.arrow} aria-label="Next state" disabled={state === 1} onClick={() => setState(1)}>→</button>
          </span>
        </div>
      </div>

      <div className={s.stage}>
        <div
          className={s.ui}
          role="region"
          aria-label={`Dispatch schedule, state ${current.step} of 2: ${current.label.toLowerCase()}`}
        >
          <Desktop resolved={resolved} set={setState} />
          <Phone resolved={resolved} set={setState} />
        </div>
      </div>

      <figcaption className={s.caption}>
        <span className={s.capCount} aria-live="polite">{current.step} / 2 · {current.label}</span>
        <span className={s.capText}>{CAPTION.text}</span>
      </figcaption>
    </figure>
  )
}
