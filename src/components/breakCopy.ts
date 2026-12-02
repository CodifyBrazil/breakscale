import type {
  Attack,
  Closest,
  SearchPhase,
  SeedRun,
  SinglePoint,
} from '../sim/breakit';
import { BREAK_END_MS, BREAK_WARMUP_MS } from '../sim/breakit';
import type { Goal } from '../sim/challenge';
import type { RequestTimeline, TimelineEvent, Violation } from '../sim/oplog';
import type { FailureReason } from '../sim/types';
import { formatCount, formatGoalMs, formatGoalPct, formatShareDown } from './format';
import { t as tr } from '../i18n/text';

/* ------------------------------------------------------------------ *
 * The words "Can you break it?" uses: fault phrases, schedules and
 * verdict sentences. Kept apart from the panel so they can be tested
 * without rendering anything.
 * ------------------------------------------------------------------ */

/** Names for the parts of a design, by id. */
export interface Names {
  node: (id: string) => string;
  /** An edge as "the cable from A to B". */
  edge: (id: string) => string;
}

/** Seconds as a reader would say them: "12s", "0.5s". */
export function secs(ms: number): string {
  const s = ms / 1000;
  return `${Number.isInteger(s) ? s : s.toFixed(1)}s`;
}

function pct(rate: number): string {
  return `${Math.round(rate * 100)}%`;
}

/** One fault, without its timing: "slow Database 5x". */
export function faultPhrase(a: Attack, names: Names): string {
  switch (a.kind) {
    case 'crash':
      return tr('crash {name}', { name: names.node(a.target) });
    case 'crash-instance':
      return tr('take down one machine of {name}', { name: names.node(a.target) });
    case 'slow':
      return tr('slow {name} {factor}x', {
        name: names.node(a.target),
        factor: a.factor,
      });
    case 'errors':
      return tr('make {name} fail {share} of requests', {
        name: names.node(a.target),
        share: pct(a.rate),
      });
    case 'cut':
      return tr('cut {edge}', { edge: names.edge(a.target) });
    case 'duplicate':
      return tr('make {edge} deliver {share} of requests twice', {
        edge: names.edge(a.target),
        share: pct(a.rate),
      });
    case 'pause':
      return tr('stall {name}', { name: names.node(a.target) });
    case 'cut-replies':
      return tr('make {edge} lose its answers', { edge: names.edge(a.target) });
  }
}

/** One fault with its timing: "slow Database 5x at 10s for 5s". */
export function attackPhrase(a: Attack, names: Names): string {
  const fault = faultPhrase(a, names);
  return a.forMs === null
    ? tr('{fault} at {at}', { fault, at: secs(a.atMs) })
    : tr('{fault} at {at} for {for}', { fault, at: secs(a.atMs), for: secs(a.forMs) });
}

/**
 * A whole schedule as one sentence. Faults at the same moment are joined
 * with "and", later ones with "then". Times are on the replay's clock.
 */
export function scheduleSentence(attacks: readonly Attack[], names: Names): string {
  const groups: Attack[][] = [];
  for (const a of attacks) {
    const last = groups[groups.length - 1];
    if (last && last[0].atMs === a.atMs) last.push(a);
    else groups.push([a]);
  }
  const text = groups
    .map((g) => g.map((a) => attackPhrase(a, names)).join(tr(' and ')))
    .join(tr(', then '));
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}.`;
}

/** The counted window, as the verdict names it. */
export const WINDOW_PHRASE = tr('Between {from} and {to}', {
  from: secs(BREAK_WARMUP_MS),
  to: secs(BREAK_END_MS),
});

/** Whose requests a goal is about: "requests" or "requests from Checkout". */
function whose(goal: Goal, names: Names): string {
  return goal.route === undefined
    ? tr('requests')
    : tr('requests from {name}', { name: names.node(goal.route) });
}

/**
 * The line a goal has to stay under, as the verdict quotes it. A run that
 * fell behind broke whatever the goal said, so it gets the reason instead.
 */
export function goalLine(goal: Goal, run?: SeedRun): string {
  if (run?.outcome === 'falling-behind') {
    return tr(
      'A backlog that keeps growing fails everything in the end, so this counts as broken whatever the goal.',
    );
  }
  switch (goal.metric) {
    case 'errorRate':
      return tr('The goal was {n} or less.', { n: formatGoalPct(goal.max) });
    case 'p99':
      return tr('The goal was {n} or less.', { n: formatGoalMs(goal.max) });
    case 'p95':
      return tr('The goal was {n} or less.', { n: formatGoalMs(goal.max) });
    default:
      return goal.max === 0
        ? tr('The goal was none.')
        : tr('The goal was {n} or fewer.', { n: goal.max });
  }
}

/** What a run did to the goal, in a sentence, without the goal itself. */
export function effectSentence(run: SeedRun, goal: Goal, names: Names): string {
  const who = whose(goal, names);
  const w = WINDOW_PHRASE;
  const n = run.actual ?? 0;
  const one = run.actual === 1;
  if (run.outcome === 'nothing-completed') {
    return tr('{w}, none of the {who} got through.', { w, who });
  }
  if (run.outcome === 'falling-behind') {
    const share = formatShareDown(run.keptUp);
    const answered = (run.keptUp ?? 0) > 0.9 ? share : tr('only {share}', { share });
    return tr(
      '{w}, {who} piled up faster than they finished: {answered} got an answer and the rest were still waiting.',
      { w, who, answered },
    );
  }
  switch (goal.metric) {
    case 'errorRate':
      return run.actual === null
        ? tr('{w}, none of the {who} got an answer.', { w, who })
        : tr('{w}, {share} of {who} failed.', {
            w,
            who,
            share: formatGoalPct(run.actual),
          });
    case 'p99':
      return tr('{w}, the slowest 1 in 100 {who} took {ms} or longer.', {
        w,
        who,
        ms: formatGoalMs(run.actual),
      });
    case 'p95':
      return tr('{w}, the slowest 1 in 20 {who} took {ms} or longer.', {
        w,
        who,
        ms: formatGoalMs(run.actual),
      });
    case 'lostWrites':
      return one
        ? tr('{n} saved write never reached the database.', { n })
        : tr('{n} saved writes never reached the database.', { n });
    case 'lostJobs':
      return one
        ? tr('{n} accepted job failed later.', { n })
        : tr('{n} accepted jobs failed later.', { n });
    case 'doubleCharges':
      return one
        ? tr('{w}, {n} payment was charged more than once.', { w, n })
        : tr('{w}, {n} payments were charged more than once.', { w, n });
    case 'lostAckedWrites':
      return one
        ? tr('{w}, {n} write the client was told was saved never reached storage.', {
            w,
            n,
          })
        : tr('{w}, {n} writes the client was told were saved never reached storage.', {
            w,
            n,
          });
    case 'staleReads':
      return one
        ? tr('{w}, {n} read missed a write the same client had been told was saved.', {
            w,
            n,
          })
        : tr('{w}, {n} reads missed a write the same client had been told was saved.', {
            w,
            n,
          });
    case 'queueDepth':
      return '';
  }
}

/** The fault-free figure under a goal: "With no faults, 0.4% of requests fail." */
export function baselineSentence(run: SeedRun, goal: Goal, names: Names): string {
  const who = whose(goal, names);
  const n = run.actual ?? 0;
  const one = run.actual === 1;
  if (run.outcome === 'nothing-completed')
    return tr('With no faults, none of the {who} get through.', { who });
  if (run.outcome === 'falling-behind') {
    return tr('With no faults, {who} already pile up faster than they finish.', {
      who,
    });
  }
  switch (goal.metric) {
    case 'errorRate':
      return tr('With no faults, {share} of {who} fail.', {
        who,
        share: formatGoalPct(run.actual),
      });
    case 'p99':
      return tr('With no faults, 99 in 100 {who} finish within {ms}.', {
        who,
        ms: formatGoalMs(run.actual),
      });
    case 'p95':
      return tr('With no faults, 19 in 20 {who} finish within {ms}.', {
        who,
        ms: formatGoalMs(run.actual),
      });
    case 'lostWrites':
      return tr('With no faults, {n} saved writes are lost.', { n });
    case 'lostJobs':
      return tr('With no faults, {n} accepted jobs fail.', { n });
    case 'doubleCharges':
      return run.actual === 0
        ? tr('With no faults, no payment is charged twice.')
        : one
          ? tr('With no faults, {n} payment is charged more than once.', { n })
          : tr('With no faults, {n} payments are charged more than once.', { n });
    case 'lostAckedWrites':
      return run.actual === 0
        ? tr(
            'With no faults, every write the client is told was saved reaches storage.',
          )
        : one
          ? tr(
              'With no faults, {n} write the client is told was saved never reaches storage.',
              {
                n,
              },
            )
          : tr(
              'With no faults, {n} writes the client is told were saved never reach storage.',
              {
                n,
              },
            );
    case 'staleReads':
      return run.actual === 0
        ? tr(
            'With no faults, every read shows the writes its client was told were saved.',
          )
        : one
          ? tr(
              'With no faults, {n} read misses a write the same client was told was saved.',
              {
                n,
              },
            )
          : tr(
              'With no faults, {n} reads miss a write the same client was told was saved.',
              {
                n,
              },
            );
    case 'queueDepth':
      return '';
  }
}

/** What the search is doing, announced as it changes. */
export function phaseLine(phase: SearchPhase): string {
  switch (phase) {
    case 'baseline':
      return tr('Measuring it with no faults');
    case 'remembered':
      return tr('Trying the faults that broke it last time');
    case 'single':
      return tr('Trying one fault at a time');
    case 'pair':
      return tr('Trying two at once');
    case 'triple':
      return tr('Trying three at once');
    case 'shrink':
      return tr('Found a way in. Making it smaller');
  }
}

/** The near miss so far, or that there has not been one. */
export function closestLine(closest: Closest | null, goal: Goal, names: Names): string {
  if (closest === null || closest.score < 0.5) return tr('Nothing has come close yet.');
  const sentence = scheduleSentence(closest.attacks, names).slice(0, -1);
  const what = `${sentence.charAt(0).toLowerCase()}${sentence.slice(1)}`;
  if (closest.outcome === 'falling-behind' || closest.pilingUp) {
    return tr('Closest call: {what}. Requests started to pile up.', { what });
  }
  switch (goal.metric) {
    case 'errorRate':
      return tr('Closest call: {what}. {share} failed.', {
        what,
        share: formatGoalPct(closest.actual),
      });
    case 'p99':
    case 'p95':
      return tr('Closest call: {what}. The slowest took {ms}.', {
        what,
        ms: formatGoalMs(closest.actual),
      });
    default:
      return tr('Closest call: {what}.', { what });
  }
}

/** How many of each size the search tried. */
export function triedLine(bySize: readonly [number, number, number]): string {
  const parts = [tr('One fault: {n}.', { n: bySize[0] })];
  if (bySize[1] > 0) parts.push(tr('Two at once: {n}.', { n: bySize[1] }));
  if (bySize[2] > 0) parts.push(tr('Three at once: {n}.', { n: bySize[2] }));
  return parts.join(' ');
}

/** A list as a reader would say it: "A, B and C". */
function listed(items: readonly string[]): string {
  return items.length < 2
    ? (items[0] ?? '')
    : tr('{names} and {last}', {
        names: items.slice(0, -1).join(', '),
        last: items[items.length - 1] ?? '',
      });
}

/**
 * The single points of failure as findings, one line per traffic source:
 * "Every request from Client has to pass through API Server and Database."
 */
export function singlePointLines(
  points: readonly SinglePoint[],
  names: Names,
): string[] {
  const byClient = new Map<string, string[]>();
  for (const p of points) {
    const what = p.type === 'node' ? names.node(p.id) : names.edge(p.id);
    for (const c of p.clients) {
      const list = byClient.get(c);
      if (list) list.push(what);
      else byClient.set(c, [what]);
    }
  }
  // Parts first, cables after, so the sentence reads boxes then wires.
  return [...byClient].map(([c, parts]) => {
    const cable = (x: string) =>
      x.startsWith('the connection') || x.startsWith(tr('the connection'));
    const boxes = parts.filter((x) => !cable(x));
    const cables = parts.filter(cable);
    return tr('Every request from {name} has to pass through {parts}.', {
      name: names.node(c),
      parts: listed([...boxes, ...cables]),
    });
  });
}

/* ---------------- correctness evidence ---------------- */

/** A time on the replay's clock to the hundredth of a second: "10.64s". */
export function clock(ms: number): string {
  return `${(ms / 1000).toFixed(2)}s`;
}

/** How a write's kept copy was lost, after "lost": "when Database crashed". */
function lostHow(reason: FailureReason, at: string): string {
  switch (reason) {
    case 'crashed':
      return tr('when {at} crashed', { at });
    case 'partitioned':
      return tr('on a cut connection from {at}', { at });
    case 'packet-loss':
      return tr('on a lossy link from {at}', { at });
    case 'timeout':
      return tr('when {at} timed out saving it', { at });
    default:
      return tr('when {at} failed to save it', { at });
  }
}

function times(n: number): string {
  return n === 2 ? tr('twice') : tr('{n} times', { n });
}

/**
 * The earliest violation as evidence: which request, what happened to it
 * and when, on the replay's clock.
 */
export function evidenceSentence(v: Violation, names: Names): string {
  if (v.check === 'atMostOnce') {
    const at = v.chargedMs.map(clock);
    const told =
      v.outcome === 'ok'
        ? tr('The client was told it went through.')
        : v.outcome === 'failed'
          ? tr('The client was told it failed.')
          : tr('The client never heard back.');
    const where = new Set(v.nodeIds);
    if (where.size > 1) {
      const each = v.nodeIds.map((id, i) =>
        tr('at {name} at {time}', { name: names.node(id), time: at[i] ?? '' }),
      );
      return `${tr('Request {rid} was charged {times}, {where}.', { rid: v.rid, times: times(v.chargedMs.length), where: listed(each) })} ${told}`;
    }
    return `${tr('Request {rid} was charged {times} at {name}, at {when}.', { rid: v.rid, times: times(v.chargedMs.length), name: names.node(v.nodeId), when: listed(at) })} ${told}`;
  }
  if (v.check === 'readYourWrites') {
    return tr(
      'Request {rid} read a record at {name} at {read}. The same client had been told at {saved} that request {wrote} saved a change to it, but the change only showed up in reads at {visible}, so the read got the old value.',
      {
        rid: v.rid,
        name: names.node(v.nodeId),
        read: clock(v.readMs),
        saved: clock(v.savedMs),
        wrote: v.wroteRid,
        visible: clock(v.visibleMs),
      },
    );
  }
  if (v.copy === 'disk') {
    return tr(
      'Request {rid} was saved by {name} at {at}, and the client was told so, but it was still in memory. It was lost when {lost} went down at {lostAt}, before it reached disk.',
      {
        rid: v.rid,
        name: names.node(v.nodeId),
        at: clock(v.bufferedMs),
        lost: names.node(v.lostAt),
        lostAt: clock(v.lostMs),
      },
    );
  }
  return tr(
    'Request {rid} was held in {name} at {at}, and the client was told it was saved. It was lost {how} at {lostAt}, before it reached storage.',
    {
      rid: v.rid,
      name: names.node(v.nodeId),
      at: clock(v.bufferedMs),
      how: lostHow(v.reason, names.node(v.lostAt)),
      lostAt: clock(v.lostMs),
    },
  );
}

/** The line an event is drawn with: "Charged again" and "Lost" carry the meaning in words. */
export type TimelineTag = 'charged-again' | 'lost' | 'stale' | null;

export interface TimelineLine {
  t: number;
  text: string;
  tag: TimelineTag;
}

/** One line of a request's story. `v` is the violation it is followed for. */
function eventLine(e: TimelineEvent, names: Names, v?: Violation): TimelineLine {
  const n = names.node;
  const line = (text: string, tag: TimelineTag = null): TimelineLine => ({
    t: e.t,
    text,
    tag,
  });
  switch (e.type) {
    case 'invoke':
      return line(tr('{name} sends it.', { name: n(e.node) }));
    case 'send':
      // Tries count from 0 in the log: try 0 is the first call.
      return line(
        e.attempt > 0
          ? tr('{from} calls {to} again, try {n}.', {
              from: n(e.from),
              to: n(e.to),
              n: e.attempt + 1,
            })
          : tr('{from} calls {to}.', { from: n(e.from), to: n(e.to) }),
      );
    case 'lost':
      return line(
        tr("{from}'s call to {to} never arrives.", {
          from: n(e.from),
          to: n(e.to),
        }),
        'lost',
      );
    case 'reply-lost':
      return line(
        e.ok
          ? tr('{name} answers, but the answer is lost on the way back to {to}.', {
              name: n(e.node),
              to: n(e.to),
            })
          : tr(
              '{name} answers that it failed, but the answer is lost on the way back to {to}.',
              {
                name: n(e.node),
                to: n(e.to),
              },
            ),
        'lost',
      );
    case 'duplicate':
      return line(
        tr("The connection delivers {from}'s call to {to} a second time.", {
          from: n(e.from),
          to: n(e.to),
        }),
      );
    case 'timeout':
      return line(
        tr('{name} stops waiting for {to}. That try keeps running there.', {
          name: n(e.node),
          to: n(e.to),
        }),
      );
    case 'retry':
      return line(tr('{name} will try {to} again.', { name: n(e.node), to: n(e.to) }));
    case 'apply':
      if (v?.check === 'readYourWrites' && e.node === v.nodeId && e.t >= v.readMs) {
        return line(
          tr("{name} answers the read from before request {rid}'s write showed up.", {
            name: n(e.node),
            rid: v.wroteRid,
          }),
          'stale',
        );
      }
      if (!e.charge) return line(tr('{name} does its part.', { name: n(e.node) }));
      return e.repeat
        ? line(
            tr('{name} charges the card again.', { name: n(e.node) }),
            'charged-again',
          )
        : line(tr('{name} charges the card.', { name: n(e.node) }));
    case 'dedupe':
      return line(
        e.inFlight
          ? tr('{name} refuses it: the same request is still being worked on.', {
              name: n(e.node),
            })
          : tr(
              '{name} has done this request already, so it answers with the first result.',
              {
                name: n(e.node),
              },
            ),
      );
    case 'buffered':
      return line(
        e.disk
          ? tr('{name} saves it and says so, but has not written it to disk yet.', {
              name: n(e.node),
            })
          : tr('{name} says it is saved, but only holds it in memory.', {
              name: n(e.node),
            }),
      );
    case 'landed':
      return line(
        e.disk
          ? tr('{name} writes it to disk.', { name: n(e.node) })
          : tr("{name}'s copy reaches storage.", { name: n(e.node) }),
      );
    case 'dropped':
      return line(
        e.disk
          ? tr('{name} goes down before writing it to disk, so it is lost.', {
              name: n(e.node),
            })
          : tr("{name}'s copy is lost {how}.", {
              name: n(e.node),
              how: lostHow(e.reason, n(e.at)),
            }),
        'lost',
      );
    case 'answer':
      if (e.heard === 'client') {
        return line(
          e.ok ? tr('The client hears it worked.') : tr('The client hears it failed.'),
        );
      }
      if (e.heard === 'nobody') {
        return line(
          e.ok
            ? tr('{name} finishes, but nobody is waiting for the answer.', {
                name: n(e.node),
              })
            : tr('{name} fails, but nobody is waiting for the answer.', {
                name: n(e.node),
              }),
        );
      }
      return line(
        e.ok
          ? tr('{name} answers.', { name: n(e.node) })
          : tr('{name} answers that it failed.', { name: n(e.node) }),
      );
  }
}

/** A request's story in lines, in the order it happened. */
export function timelineWords(
  tl: RequestTimeline,
  names: Names,
  v?: Violation,
): TimelineLine[] {
  // A try whose answer was lost has already finished, so when its caller
  // gives up on it, it is not still running anywhere.
  const answered = new Set<string>();
  return tl.events.map((e) => {
    if (e.type === 'reply-lost') answered.add(`${e.to}|${e.node}|${e.attempt}`);
    if (e.type === 'timeout' && answered.has(`${e.node}|${e.to}|${e.attempt}`)) {
      return {
        t: e.t,
        text: tr('{name} stops waiting for {to}, never having heard back.', {
          name: names.node(e.node),
          to: names.node(e.to),
        }),
        tag: null,
      };
    }
    return eventLine(e, names, v);
  });
}

/**
 * For a correctness goal that held: that every schedule was checked, how
 * many things that is on the run with no faults, and what was not checked.
 */
export function checkedLine(goal: Goal, checked: number): string {
  const n = formatCount(checked);
  switch (goal.metric) {
    case 'doubleCharges':
      return checked === 1
        ? tr(
            'Every fault schedule was checked; with no faults that is {n} payment. Not checked: a payment the client was told failed that was charged anyway.',
            { n },
          )
        : tr(
            'Every fault schedule was checked; with no faults that is {n} payments. Not checked: a payment the client was told failed that was charged anyway.',
            { n },
          );
    case 'lostAckedWrites':
      return checked === 1
        ? tr(
            'Every fault schedule was checked; with no faults that is {n} write the client was told was saved.',
            { n },
          )
        : tr(
            'Every fault schedule was checked; with no faults that is {n} writes the client was told were saved.',
            { n },
          );
    case 'staleReads':
      return checked === 1
        ? tr(
            'Every fault schedule was checked; with no faults that is {n} read from stores whose reads trail their writes.',
            { n },
          )
        : tr(
            'Every fault schedule was checked; with no faults that is {n} reads from stores whose reads trail their writes.',
            { n },
          );
    default:
      return '';
  }
}

/** The log keeps so many requests; past them a run is only partly checked. */
export const TRUNCATED_LINE = tr(
  'Not every request was checked: this design sends more than the 1,048,576 requests one check can follow, and the ones after that were left out.',
);

/**
 * For a held double-charge goal where nothing on the way to a charge
 * retries: why it held, so it is not read as the work of idempotency.
 */
export function nothingRetriesLine(charged: readonly string[], names: Names): string {
  const parts = listed(charged.map(names.node));
  return tr(
    'Nothing on the way to {parts} sends a call again, and no connection was tried delivering a call twice, so nothing tried could charge twice. Turn on retries before it, or let the search deliver requests twice, to test it.',
    { parts },
  );
}

/**
 * Why a goal picked earlier is no longer offered, by its template id: the
 * part it was about has gone from the design.
 */
export function goneLine(id: string): string {
  switch (id.split(':')[0]) {
    case 'saved':
      return tr(
        'Nothing in the design says a write is saved before it is any more, so no saved write can be lost this way.',
      );
    case 'jobs':
      return tr(
        'Nothing in the design holds jobs for workers any more, so no job can be lost this way.',
      );
    case 'fresh':
      return tr(
        'No store in the design serves reads that trail its writes any more, so no read can miss a write this way.',
      );
    case 'once':
      return tr('No part of the design can charge money any more.');
    default:
      return tr('That traffic source is gone.');
  }
}
