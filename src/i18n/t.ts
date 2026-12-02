import { Fragment, createElement, type ReactNode } from 'react';
import { LOCALE } from './locale';
import { DICTIONARIES, PLACEHOLDER } from './text';

export { formatInt, t, translate } from './text';

/**
 * Like `t`, for a sentence with markup inside it: each `{name}` is replaced by
 * a React node, so `<span className="num">` survives the translation and can
 * move to wherever the other language puts it.
 */
export function tn(text: string, vars: Readonly<Record<string, ReactNode>>): ReactNode {
  const template = DICTIONARIES[LOCALE][text] ?? text;
  const parts = template.split(PLACEHOLDER);
  // split with one capture group alternates text, name, text, name, ...
  const children = parts.map((part, i) =>
    i % 2 === 0
      ? part
      : createElement(Fragment, { key: i }, part in vars ? vars[part] : `{${part}}`),
  );
  return createElement(Fragment, null, ...children);
}
