// Branch pickers. Wherever the app asks for a branch that already exists, it offers a list to pick from
// instead of a box to type the whole name into. Boxes stay only where a new branch is being named.
import { h } from './dom.js';

/** Branch names on the repository's own remote (the ones GitHub knows), the default branch first. */
export function remoteBranchNames(refs, r) {
  const rem = (r.slug && r.slug.remote) || 'origin';
  const names = [...new Set(refs.remote.filter((b) => b.name.startsWith(`${rem}/`)).map((b) => b.name.slice(rem.length + 1)).filter((n) => n && n !== 'HEAD'))];
  return firstDefault(names.sort((a, b) => a.localeCompare(b)), refs.defaultBranch);
}

/** Local branch names, the default branch first. */
export function localBranchNames(refs) {
  return firstDefault(refs.local.map((b) => b.name).sort((a, b) => a.localeCompare(b)), refs.defaultBranch);
}

function firstDefault(names, def) {
  return def && names.includes(def) ? [def, ...names.filter((n) => n !== def)] : names;
}

/**
 * A <select> of branch names. items: names, or { value, label } for a name shown with more (a count).
 * empty: the label of a first option with the value '' (All branches, Choose a branch…).
 * A value that is not in the list is kept as an option, so a saved choice never silently changes.
 */
export function branchSelect(items, { value = '', empty, onchange, title, style, cls } = {}) {
  const opts = items.map((x) => (typeof x === 'string' ? { value: x, label: x } : x));
  if (value && !opts.some((o) => o.value === value)) opts.unshift({ value, label: value });
  return h('select', { class: cls, title, 'aria-label': title, style, onchange: onchange && ((e) => onchange(e.target.value)) },
    empty != null ? h('option', { value: '', selected: !value }, empty) : null,
    opts.map((o) => h('option', { value: o.value, selected: o.value === value }, o.label)));
}
