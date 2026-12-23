import test from 'node:test';
import assert from 'node:assert/strict';
import { reactions, simulate } from '../src/reactions.js';
import { elements } from '../src/elements.js';

// Count element symbols and their stoichiometric coefficients independently
// on each side. Reject unknown formula syntax rather than silently skipping it.
function atoms(side) {
  const result = {};
  for (const term of side.trim().split(' + ')) {
    const [, coefficient, formula] = term.match(/^(\d*)([A-Z].*)$/);
    const parts = [...formula.matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)];
    assert.equal(parts.map(m => m[0]).join(''), formula);
    for (const [, symbol, sub] of parts) {
      const count = Number(sub.replace(/[₀-₉]/g, c => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c))) || 1;
      result[symbol] = (result[symbol] || 0) + count * (Number(coefficient) || 1);
    }
  }
  return result;
}

test('All chemical equations conserve atoms, including independent pathways in air', () => {
  for (const { kind, symbols, equation } of reactions) {
    if (kind !== 'reaction') {
      assert.equal(equation, '', symbols.join());
      continue;
    }
    const reagents = new Set();
    for (const line of equation.split('\n')) {
      const sides = line.split(/ [→⇌] /);
      assert.equal(sides.length, 2, line);
      const left = atoms(sides[0]);
      assert.deepEqual(left, atoms(sides[1]), line);
      for (const s of Object.keys(left)) reagents.add(s);
    }
    // Iron and platinum catalyze the specified reactions without appearing
    // in the net equation. Elsewhere all and only selected atoms must occur.
    const key = [...symbols].sort().join(' ');
    if (key === 'Fe H N') reagents.add('Fe');
    if (key === 'H O Pt') reagents.add('Pt');
    assert.deepEqual(reagents, new Set(symbols), key);
  }
});

test('Every catalog item has a unique selection, source and working activation state', () => {
  const seen = new Set();
  for (const r of reactions) {
    const key = [...r.symbols].sort().join(' ');
    assert.ok(!seen.has(key), key);
    seen.add(key);
    assert.equal(new Set(r.symbols).size, r.symbols.length);
    for (const symbol of r.symbols) assert.ok(elements.some(el => el.symbol === symbol), symbol);
    assert.equal(new URL(r.source).protocol, 'https:');
    for (const field of ['title', 'condition', 'explanation', 'observation']) {
      assert.ok(r[field].trim(), key + ' ' + field);
    }
    const ambient = simulate(r.symbols);
    const shown = simulate([...r.symbols].reverse(), true);
    assert.equal(shown.title, r.title);
    assert.equal(shown.equation, r.equation);
    assert.equal(shown.status, r.kind === 'mixture' ? 'inert' : 'reaction');
    assert.match(shown.color, /^#[0-9a-f]{6}$/i);
    assert.ok(['water', 'gas', 'solid', 'glow', 'none'].includes(shown.effect));
    if (r.requiresActivation) {
      assert.equal(ambient.status, 'pending');
      assert.equal(ambient.effect, 'none');
      assert.equal(ambient.equation, '');
      assert.notEqual(ambient.observation, shown.observation);
    } else assert.equal(ambient.status, shown.status);
  }
});

test('Unknown mixtures, samples and explicitly inert systems stay distinct', () => {
  assert.equal(simulate([]).status, 'unknown');
  assert.equal(simulate(['C', 'C']).status, 'single');
  assert.equal(simulate(['O']).status, 'pending');
  assert.equal(simulate(['O'], true).equation, '3O₂ → 2O₃');
  assert.equal(simulate(['H', 'H', 'O']).status, 'pending');
  assert.equal(simulate(['H', 'O'], true).effect, 'water');
  assert.equal(simulate(['He', 'Ne', 'Ar'], true).status, 'inert');
  assert.equal(simulate(['Au', 'O']).status, 'inert');
  assert.equal(simulate(['H', 'O', 'Au'], true).status, 'unknown');
  assert.equal(simulate(['H', 'O', 'Au'], true).equation, '');
  assert.equal(simulate(['Fe', 'Cr', 'C', 'Ni'], true).kind, 'alloy');
});

test('Every single selection provides an observation and a source', () => {
  for (const { symbol } of elements) {
    const result = simulate([symbol]);
    assert.ok(result.observation && result.explanation, symbol);
    assert.equal(new URL(result.source).protocol, 'https:');
  }
});
