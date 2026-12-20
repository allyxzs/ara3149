import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const m = html.match(/<script id="agent-data" type="application\/json">([\s\S]*?)<\/script>/);
assert(m, 'agent-data block present');
const DATA = JSON.parse(m[1]);
assert.equal(DATA.repo, 'ara3149');
for (const lang of ['en','pt','es']) {
  assert(DATA.ui[lang], 'ui ' + lang);
  for (const k of Object.keys(DATA.ui.en)) assert(DATA.ui[lang][k], `ui.${lang}.${k}`);
  assert(DATA.theme.name[lang] && DATA.theme.intro[lang] && DATA.role[lang], 'names ' + lang);
  assert.equal(DATA.theme.facts.length, 6, '6 facts');
  for (const f of DATA.theme.facts) assert(f.title[lang] && f.body[lang], 'fact ' + lang);
  assert.equal(DATA.theme.quiz.length, 3, '3 quiz questions');
  for (const q of DATA.theme.quiz) {
    assert(q.q[lang] && q.why[lang], 'quiz text ' + lang);
    assert.equal(q.options[lang].length, 3, '3 options ' + lang);
    assert(q.answer >= 0 && q.answer <= 2, 'answer index valid');
  }
}
assert(html.includes('name="viewport"'), 'mobile viewport');
assert(html.includes('data-tool="notificacoes"'), 'challenge hook');
assert(html.includes('localStorage'), 'local-first storage');
assert(html.includes('DATA.repo+":"'), 'namespaced storage keys');
for (const l of ['en','pt','es']) assert(html.includes(`data-lang="${l}"`), 'language selector ' + l);
assert(!/\bLia\b/.test(html), 'no Lia sprite/character');
for (const f of ['README.md','README.pt-BR.md','README.es.md','CHANGELOG.md','LICENSE','docs/banner.svg'])
  assert(existsSync(new URL('../' + f, import.meta.url)), f + ' exists');
console.log('OK ara3149: trilingual data, quiz, facts, challenge, local-first checks passed');
