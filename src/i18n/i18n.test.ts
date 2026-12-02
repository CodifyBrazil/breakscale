import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GLOSSARY_EN } from '../content/glossary';
import { LEARNING_PATH_EN } from '../content/learningPath';
import { EXAMPLE_TASKS_EN } from '../content/exampleTasks';
import { detectLocale, parseLocale, LOCALE } from './locale';
import { translate } from './t';
import { localizeGlossary } from './glossary';
import { localizeExampleTasks, localizeLearningPath } from './content';
import { GLOSSARY_PT_BR } from './pt-BR/glossary';
import { LEARNING_PATH_PT_BR } from './pt-BR/learningPath';
import { EXAMPLE_TASKS_PT_BR } from './pt-BR/exampleTasks';
import { UI_PT_BR } from './pt-BR/ui';
import { CHALLENGES as CHALLENGES_EN } from '../sim/challenges';
import { localizeChallenges } from './challenges';
import { CHALLENGES_PT_BR } from './pt-BR/challenges';
import { PRESETS as PRESETS_EN } from '../sim/presets';
import { INCIDENTS as INCIDENTS_EN } from '../sim/incidents';
import { localizePresets } from './presets';
import { localizeIncidents } from './incidents';
import { ANNOTATIONS_PT_BR, PRESETS_PT_BR } from './pt-BR/presets';
import { INCIDENTS_PT_BR } from './pt-BR/incidents';

/* ==========================================================================
   The pt-BR translation.

   The English suites keep checking the English content, since every test
   runs in English (jsdom says en-US). These hold the translation to the same
   rules, and to the English it overlays: every entry covered, no entry left
   over, and no number in a task that the English, and so the engine, does
   not say.
   ========================================================================== */

/**
 * The numbers in a sentence, so a translation can be held to the English.
 * English writes 2,200 and 0.8; Portuguese writes 2.200 and 0,8.
 */
const numbersIn = (s: string, thousands: string, decimal: string) =>
  [...s.matchAll(/\d[\d,.]*/g)]
    .map((m) =>
      m[0].replace(/[.,]$/, '').split(thousands).join('').replace(decimal, '.'),
    )
    .sort();
const numbersEn = (s: string) => numbersIn(s, ',', '.');
const numbersPt = (s: string) => numbersIn(s, '.', ',');

describe('locale', () => {
  it('reads language tags', () => {
    expect(parseLocale('pt-BR')).toBe('pt-BR');
    expect(parseLocale('pt')).toBe('pt-BR');
    expect(parseLocale('pt_PT')).toBe('pt-BR');
    expect(parseLocale('en-GB')).toBe('en');
    expect(parseLocale('fr')).toBeNull();
    expect(parseLocale('')).toBeNull();
  });

  it('prefers the URL, then the stored choice, then the browser', () => {
    expect(detectLocale('?lang=pt', 'en', ['en-US'])).toBe('pt-BR');
    expect(detectLocale('', 'pt-BR', ['en-US'])).toBe('pt-BR');
    expect(detectLocale('', null, ['fr-FR', 'pt-BR'])).toBe('pt-BR');
    expect(detectLocale('?lang=xx', 'junk', ['de'])).toBe('en');
  });

  it('runs the tests in English', () => {
    expect(LOCALE).toBe('en');
  });
});

describe('translate', () => {
  it('fills placeholders, wherever the translation puts them', () => {
    expect(translate('pt-BR', '{label} filled up', { label: 'Database' })).toBe(
      'Database encheu',
    );
    expect(translate('en', '{label} filled up', { label: 'Database' })).toBe(
      'Database filled up',
    );
  });

  it('falls back to the English text', () => {
    expect(translate('pt-BR', 'Something nobody translated')).toBe(
      'Something nobody translated',
    );
  });

  it('keeps every placeholder of the English key', () => {
    const names = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
    for (const [en, pt] of Object.entries(UI_PT_BR)) {
      expect(names(pt), en).toEqual(names(en));
    }
  });
});

describe('pt-BR glossary', () => {
  const pt = localizeGlossary(GLOSSARY_EN, 'pt-BR');

  it('translates every entry, and nothing that is not one', () => {
    const ids = new Set(GLOSSARY_EN.map((e) => e.id));
    expect(GLOSSARY_EN.filter((e) => !GLOSSARY_PT_BR[e.id]).map((e) => e.id)).toEqual(
      [],
    );
    expect(Object.keys(GLOSSARY_PT_BR).filter((id) => !ids.has(id))).toEqual([]);
  });

  it('translates every beginner card', () => {
    const missing = GLOSSARY_EN.filter((e) => e.intro && !GLOSSARY_PT_BR[e.id]?.intro);
    expect(missing.map((e) => e.id)).toEqual([]);
  });

  it('keeps the terms, aliases and links as they are on screen', () => {
    pt.forEach((entry, i) => {
      const en = GLOSSARY_EN[i];
      expect(entry.id).toBe(en.id);
      expect(entry.term).toBe(en.term);
      expect(entry.aliases).toEqual(en.aliases);
      expect(entry.see).toEqual(en.see);
      expect(entry.category).toBe(en.category);
    });
  });

  it('keeps the house style', () => {
    for (const e of pt) {
      expect(e.short.length, `${e.id} short`).toBeLessThanOrEqual(60);
      expect(e.short.endsWith('.'), `${e.id} short ends with a period`).toBe(false);
      expect(e.why.length, `${e.id} why`).toBeGreaterThan(40);
      expect(e.short + e.why, `${e.id} em dash`).not.toContain('—');
    }
  });
});

describe('pt-BR learning path', () => {
  const pt = localizeLearningPath(LEARNING_PATH_EN, 'pt-BR');

  it('translates every track and step, and nothing else', () => {
    const tracks = LEARNING_PATH_EN.map((t) => t.id);
    const steps = LEARNING_PATH_EN.flatMap((t) =>
      t.steps.map((s) => `${s.kind}:${s.id}`),
    );
    expect(Object.keys(LEARNING_PATH_PT_BR.tracks).sort()).toEqual([...tracks].sort());
    expect(Object.keys(LEARNING_PATH_PT_BR.steps).sort()).toEqual([...steps].sort());
  });

  it('keeps the order and ids, and says each step in one sentence', () => {
    pt.forEach((track, i) => {
      expect(track.id).toBe(LEARNING_PATH_EN[i].id);
      track.steps.forEach((s, j) => {
        expect(s.id).toBe(LEARNING_PATH_EN[i].steps[j].id);
        expect(s.learn.split('. ').length, s.id).toBe(1);
        expect(s.learn, s.id).not.toContain('—');
      });
    });
  });
});

describe('pt-BR example tasks', () => {
  const pt = localizeExampleTasks(EXAMPLE_TASKS_EN, 'pt-BR');

  it('translates every task, step for step', () => {
    for (const task of EXAMPLE_TASKS_EN) {
      const o = EXAMPLE_TASKS_PT_BR[task.presetId];
      expect(o, task.presetId).toBeDefined();
      expect(o.steps.length, task.presetId).toBe(task.steps.length);
    }
    const ids = new Set(EXAMPLE_TASKS_EN.map((t) => t.presetId));
    expect(Object.keys(EXAMPLE_TASKS_PT_BR).filter((id) => !ids.has(id))).toEqual([]);
  });

  it('changes only the words, never what a step checks', () => {
    pt.forEach((task, i) => {
      const en = EXAMPLE_TASKS_EN[i];
      task.steps.forEach((step, j) => {
        const { text: _pt, ...rest } = step;
        const { text: _en, ...enRest } = en.steps[j];
        expect(rest).toEqual(enRest);
      });
    });
  });

  it('says the same numbers the English says', () => {
    pt.forEach((task, i) => {
      const en = EXAMPLE_TASKS_EN[i];
      const pairs: [string, string][] = [
        [en.goal, task.goal],
        [en.learned, task.learned],
        ...en.steps.map((s, j): [string, string] => [s.text, task.steps[j].text]),
      ];
      for (const [e, p] of pairs) {
        expect(numbersPt(p), `${task.presetId}: ${p}`).toEqual(numbersEn(e));
      }
    });
  });

  it('names the inspector field a step rings, where the English does', () => {
    pt.forEach((task, i) => {
      task.steps.forEach((step, j) => {
        const en = EXAMPLE_TASKS_EN[i].steps[j];
        if (step.field && en.text.includes(step.field))
          expect(step.text, task.presetId).toContain(step.field);
      });
    });
  });
});

describe('pt-BR challenges', () => {
  const pt = localizeChallenges(CHALLENGES_EN, 'pt-BR');

  it('translates every challenge, hint for hint', () => {
    for (const c of CHALLENGES_EN) {
      const o = CHALLENGES_PT_BR[c.id];
      expect(o, c.id).toBeDefined();
      expect(o.hints.length, c.id).toBe(c.hints.length);
    }
    const ids = new Set(CHALLENGES_EN.map((c) => c.id));
    expect(Object.keys(CHALLENGES_PT_BR).filter((id) => !ids.has(id))).toEqual([]);
  });

  it('changes only the words, never what the check judges', () => {
    pt.forEach((c, i) => {
      const { name: _n, brief: _b, hints: _h, lesson: _l, ...rest } = c;
      const en = CHALLENGES_EN[i];
      const { name: _n2, brief: _b2, hints: _h2, lesson: _l2, ...enRest } = en;
      expect(rest).toEqual(enRest);
    });
  });

  it('says the same numbers the English says', () => {
    pt.forEach((c, i) => {
      const en = CHALLENGES_EN[i];
      const pairs: [string, string][] = [
        [en.name, c.name],
        [en.brief, c.brief],
        [en.lesson, c.lesson],
        ...en.hints.map((h, j): [string, string] => [h, c.hints[j]]),
      ];
      for (const [e, p] of pairs) {
        expect(numbersPt(p), `${c.id}: ${p}`).toEqual(numbersEn(e));
      }
    });
  });

  it('uses no em dashes', () => {
    for (const c of pt) {
      expect([c.name, c.brief, c.lesson, ...c.hints].join(' '), c.id).not.toContain(
        '—',
      );
    }
  });
});

describe('pt-BR examples', () => {
  const pt = localizePresets(PRESETS_EN, 'pt-BR');
  const annotations = PRESETS_EN.flatMap((p) => p.topology.annotations ?? []);

  it('translates every example and every canvas note and section', () => {
    expect(PRESETS_EN.filter((p) => !PRESETS_PT_BR[p.id]).map((p) => p.id)).toEqual([]);
    expect(
      annotations.filter((a) => !(a.id in ANNOTATIONS_PT_BR)).map((a) => a.id),
    ).toEqual([]);
    const ids = new Set(annotations.map((a) => a.id));
    expect(Object.keys(ANNOTATIONS_PT_BR).filter((id) => !ids.has(id))).toEqual([]);
  });

  it('keeps names, nodes, edges and settings as they are', () => {
    pt.forEach((p, i) => {
      const en = PRESETS_EN[i];
      expect(p.id).toBe(en.id);
      expect(p.name).toBe(en.name);
      expect(p.topology.nodes).toEqual(en.topology.nodes);
      expect(p.topology.edges).toEqual(en.topology.edges);
    });
  });

  it('says the same numbers the English says', () => {
    pt.forEach((p, i) => {
      const en = PRESETS_EN[i];
      expect(numbersPt(p.description), p.id).toEqual(numbersEn(en.description));
      expect(numbersPt(p.tagline), p.id).toEqual(numbersEn(en.tagline));
    });
    for (const a of annotations) {
      const e = a.kind === 'note' ? a.text : a.label;
      expect(numbersPt(ANNOTATIONS_PT_BR[a.id]!), a.id).toEqual(numbersEn(e));
    }
  });
});

describe('pt-BR real outages', () => {
  const pt = localizeIncidents(INCIDENTS_EN, 'pt-BR');

  it('translates every outage, paragraph for paragraph', () => {
    for (const i of INCIDENTS_EN) {
      const o = INCIDENTS_PT_BR[i.id];
      expect(o, i.id).toBeDefined();
      expect(o.story.length, i.id).toBe(i.story.length);
      expect(o.captions.length, i.id).toBe(i.captions.length);
      expect(o.brief.hints.length, i.id).toBe(i.brief.hints.length);
    }
  });

  it('keeps the scene, the timings, the source and what the check judges', () => {
    pt.forEach((i, k) => {
      const en = INCIDENTS_EN[k];
      expect(i.scene).toEqual(en.scene);
      expect(i.source).toEqual(en.source);
      expect(i.captions.map((c) => c.atMs)).toEqual(en.captions.map((c) => c.atMs));
      const { name: _a, brief: _b, hints: _c, lesson: _d, ...rest } = i.brief;
      const { name: _e, brief: _f, hints: _g, lesson: _h, ...enRest } = en.brief;
      expect(rest).toEqual(enRest);
    });
  });

  it('says the same numbers the English says', () => {
    pt.forEach((i, k) => {
      const en = INCIDENTS_EN[k];
      const pairs: [string, string][] = [
        [en.date, i.date],
        [en.tagline, i.tagline],
        [en.simNote, i.simNote],
        [en.brief.brief, i.brief.brief],
        [en.brief.lesson, i.brief.lesson],
        ...en.story.map((s, j): [string, string] => [s, i.story[j]!]),
        ...en.captions.map((c, j): [string, string] => [c.text, i.captions[j]!.text]),
        ...en.brief.hints.map((h, j): [string, string] => [h, i.brief.hints[j]!]),
      ];
      for (const [e, p] of pairs) {
        expect(numbersPt(p), `${i.id}: ${p}`).toEqual(numbersEn(e));
      }
    });
  });
});

describe('pt-BR interface strings', () => {
  /* The files whose copy goes through t(). A literal key in any of them has
     to be in the dictionary, and every dictionary key has to be used, so the
     two cannot drift apart silently. */
  const ROOT = fileURLToPath(new URL('..', import.meta.url));
  const FILES = [
    'learn/Tour.tsx',
    'learn/TaskCard.tsx',
    'learn/LearningPath.tsx',
    'learn/PassStrip.tsx',
    'learn/timeline.ts',
    'learn/bottleneck.ts',
    'components/Glossary.tsx',
    'components/PaletteCard.tsx',
    'components/Tooltip.tsx',
    'components/Settings.tsx',
    'components/Challenge.tsx',
    'components/Challenges.tsx',
    'components/briefTrouble.ts',
    'components/breakCopy.ts',
    'components/loops.ts',
    'components/Inspector.tsx',
    'components/FaultControls.tsx',
    'components/HintLine.tsx',
    'components/faultWiring.ts',
    'App.tsx',
    'content/glossary.ts',
  ];
  const source = FILES.map((f) => readFileSync(join(ROOT, f), 'utf8')).join('\n');
  const unescape = (s: string) =>
    s
      .replace(/\\u([0-9a-fA-F]{4})/g, (_, h: string) =>
        String.fromCharCode(parseInt(h, 16)),
      )
      .replace(/\\(['"])/g, '$1');
  /* Keys passed straight to t(), tn() or tr(), in either kind of quote. */
  const asked = [
    ...source.matchAll(
      /\b(?:t|tn|tr)\(\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")/g,
    ),
  ].map((m) => unescape(m[1] ?? m[2] ?? ''));
  /* Every quoted string in those files: keys picked by a ternary, read from
     a table (goal names, failure reasons, field hints) or handed to the hint
     line, which translates what it is given, are among these. */
  const quoted = new Set(
    [...source.matchAll(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"/g)].map((m) =>
      unescape(m[1] ?? m[2] ?? ''),
    ),
  );
  /* Keys built at run time: the step verbs. */
  const VERBS = ['Start', 'Continue', 'Again', 'Open'];
  const built = [
    ...VERBS.map((v) => `${v} {name}`),
    'Start step {n}, {name}',
    'Continue step {n}, {name}',
  ];

  it('translates every string the components ask for', () => {
    expect(asked.filter((k) => !(k in UI_PT_BR))).toEqual([]);
  });

  it('has no translation nobody asks for', () => {
    const used = new Set([...quoted, ...built]);
    expect(Object.keys(UI_PT_BR).filter((k) => !used.has(k))).toEqual([]);
  });

  it('uses no em dashes', () => {
    expect(Object.values(UI_PT_BR).filter((v) => v.includes('—'))).toEqual([]);
  });
});
