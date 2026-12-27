import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {test} from 'node:test';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {compileMDX} from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import remarkAdmonitions from '../components/mdx/remark-admonitions.mjs';

async function render(source) {
  const {content} = await compileMDX({
    source,
    components: {
      Admonition: ({title, children}) => createElement('aside', null,
        createElement('header', null, title || 'Standardrubrik'),
        createElement('div', {'data-body': ''}, children)),
    },
    options: {mdxOptions: {remarkPlugins: [remarkGfm, remarkAdmonitions]}},
  });
  return renderToStaticMarkup(content);
}

test('egen rubrik skiljs från brödtext som följer direkt på nästa rad', async () => {
  const html = await render('> [!CAUTION] Varning för possessiva felkonstruktioner\n> På talspråk hör man **ibland** detta.');
  assert.ok(html.includes('<header>Varning för possessiva felkonstruktioner</header>'));
  assert.ok(html.includes('<div data-body=""><p>På talspråk hör man <strong>ibland</strong> detta.</p></div>'));
});

test('markör utan egen rubrik behåller hela brödtexten', async () => {
  for (const gap of ['\n', '\n>\n']) {
    const html = await render(`> [!NOTE]${gap}> **Viktigt:** behåll orden.`);
    assert.ok(html.includes('<header>Standardrubrik</header>'));
    assert.ok(html.includes('<p><strong>Viktigt:</strong> behåll orden.</p>'));
  }
});

test('rubrik med betoning, hård radbrytning och flera stycken behåller orden', async () => {
  const html = await render('> [!WARNING] Varning för *habían* och **hubieron**  \n> Första stycket.\n>\n> Andra stycket med *kursivering*.');
  assert.ok(html.includes('<header>Varning för habían och hubieron</header>'));
  assert.ok(html.includes('<p>Första stycket.</p>'));
  assert.ok(html.includes('<p>Andra stycket med <em>kursivering</em>.</p>'));
});

test('vanliga citat och kodexempel förblir vanliga citat och kod', async () => {
  assert.ok((await render('> Ett vanligt citat.')).includes('<blockquote>'));
  assert.ok((await render('`[!CAUTION]`')).includes('<code>[!CAUTION]</code>'));
});

function alertSamples(directory) {
  return readdirSync(directory, {withFileTypes: true}).flatMap(entry => {
    const file = `${directory}/${entry.name}`;
    if (entry.isDirectory()) return alertSamples(file);
    if (!file.endsWith('.mdx')) return [];
    return [...readFileSync(file, 'utf8').matchAll(/^> \[!(?:NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][^\n]*(?:\n>[^\n]*)*/gm)]
      .map(match => ({file, source: match[0]}));
  });
}

test('alla befintliga varningsrutor behåller sin brödtext och får rätt rubrik', async () => {
  const samples = [...alertSamples('content'), ...alertSamples('content_lattsam')];
  assert.ok(samples.length > 0);
  for (const {file, source} of samples) {
    const [first, ...lines] = source.split('\n');
    const title = first.replace(/^> \[![A-Z]+\][ \t]*/, '').replace(/[*`]/g, '').trim();
    const body = lines.map(line => line.replace(/^> ?/, '')).join('\n');
    const html = await render(source);
    const expectedBody = await render(body);
    const expectedTitle = renderToStaticMarkup(createElement('header', null, title || 'Standardrubrik'));
    assert.ok(html.includes(expectedTitle), `Rubrik: ${file}`);
    // MDX inserts different inter-element newlines at the root and inside JSX.
    const compact = value => value.replace(/>\s+</g, '><');
    assert.ok(compact(html).includes(compact(`<div data-body="">${expectedBody}</div>`)), `Brödtext: ${file}`);
    assert.ok(!/\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/.test(html), file);
  }
  console.log(`Verifierade ${samples.length} befintliga varningsrutor.`);
});
