const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');

const GROUPS = [
  {
    label: 'app',
    css: [ 'public/style.css', 'public/ui-system.css' ],
    sources: [ 'public/index.html', 'public/script.js', 'public/sw.js', 'public/register-sw.js', 'public/karaoke-encoder.js' ]
  },
  {
    label: 'karaoke',
    css: [ 'public/karaoke-styles.css' ],
    sources: [ 'public/karaoke.html', 'public/karaoke-player.js', 'public/karaoke-encoder.js' ]
  },
  {
    label: 'learn',
    css: [ 'public/learn/learn.css' ],
    sources: [ 'public/introduction.html', 'public/tutorial.html' ]
  },
  {
    label: 'guide',
    css: [ 'public/guide/guide.css' ],
    sources: [ 'public/guide/guide.js' ]
  },
  {
    label: 'share',
    css: [ 'public/share/share.css' ],
    sources: [ 'public/share/common.js', 'public/share/settings.js', 'public/share/lists.js', 'public/share/songs.js' ]
  },
  {
    label: 'theme-gallery',
    css: [ 'public/theme-gallery/gallery.css' ],
    sources: [ 'public/theme-gallery/gallery.js' ]
  },
  {
    label: 'lyrics-editor',
    css: [ 'public/lyrics-editor/editor.css' ],
    sources: [ 'public/lyrics-editor/editor.js' ]
  },
  {
    label: 'lrclib',
    css: [ 'public/lrclib/publish.css' ],
    sources: [ 'public/lrclib/publish.js' ]
  },
  {
    label: 'phone',
    css: [ 'public/phone/style.css' ],
    sources: [ 'public/phone/index.html', 'public/phone/app.js', 'public/phone/player.js' ]
  },
  {
    label: 'lite',
    css: [ 'public/lite.css' ],
    sources: [ 'public/lite.html', 'public/lite.js' ]
  }
];

function read(file) {
  const full = path.join(root, file);
  return fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : null;
}

function collectTokens(sources) {
  const tokens = new Set();
  const prefixes = new Set();
  sources.forEach(file => {
    const text = read(file);
    if (text === null) {
      console.warn(`  missing source: ${file}`);
      return;
    }
    (text.match(/[A-Za-z0-9_-]+/g) || []).forEach(token => tokens.add(token));
    (text.match(/'[^'\n]*-'|"[^"\n]*-"|`[^`\n]*-`/g) || []).forEach(literal => {
      const tail = (literal.slice(1, -1).match(/[A-Za-z][A-Za-z0-9_-]*-$/) || [])[0];
      if (tail) {
        prefixes.add(tail);
      }
    });
    (text.match(/`[^`]*?\$\{/g) || []).forEach(chunk => {
      const before = chunk.slice(1, -2);
      const tail = (before.match(/[A-Za-z][A-Za-z0-9_-]*-$/) || [])[0];
      if (tail) {
        prefixes.add(tail);
      }
    });
  });
  return { tokens, prefixes };
}

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, match => match.replace(/[^\n]/g, ' '));
}

function lineOf(text, index) {
  return text.slice(0, index).split('\n').length;
}

function collectRules(css) {
  const clean = stripComments(css);
  const rules = [];
  const keyframes = [];
  const pattern = /([^{}]+)\{/g;
  let match;
  let atKeyframesDepth = null;
  let depth = 0;
  let cursor = 0;
  while ((match = pattern.exec(clean)) !== null) {
    for (let i = cursor; i < match.index; i++) {
      if (clean[i] === '}') {
        depth--;
        if (atKeyframesDepth !== null && depth <= atKeyframesDepth) {
          atKeyframesDepth = null;
        }
      }
    }
    cursor = pattern.lastIndex;
    const selector = match[1].trim();
    depth++;
    if (/^@keyframes\s/i.test(selector) || /^@-webkit-keyframes\s/i.test(selector)) {
      keyframes.push({ name: selector.replace(/^@(-webkit-)?keyframes\s+/i, '').trim(), line: lineOf(clean, match.index) });
      atKeyframesDepth = depth - 1;
      continue;
    }
    if (selector.startsWith('@') || atKeyframesDepth !== null) {
      continue;
    }
    rules.push({ selector, line: lineOf(clean, match.index) });
  }
  return { rules, keyframes };
}

function splitSelectors(selector) {
  const parts = [];
  let depth = 0;
  let current = '';
  for (const ch of selector) {
    if (ch === '(') {
      depth++;
    } else if (ch === ')') {
      depth--;
    }
    if (ch === ',' && depth === 0) {
      parts.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  parts.push(current.trim());
  return parts.filter(Boolean);
}

function outsideParens(part) {
  let depth = 0;
  let out = '';
  for (const ch of part) {
    if (ch === '(') {
      depth++;
    }
    if (depth === 0) {
      out += ch;
    }
    if (ch === ')') {
      depth--;
    }
  }
  return out;
}

function selectorLists(part) {
  return [ ...part.matchAll(/:(?:is|where)\(([^()]*)\)/g) ].map(match => match[1].split(',').map(item => item.trim()));
}

function classesIn(selectorPart) {
  return (selectorPart.match(/\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g) || []).map(c => c.slice(1));
}

function isLive(className, tokens, prefixes) {
  if (tokens.has(className)) {
    return true;
  }
  for (const prefix of prefixes) {
    if (className.startsWith(prefix)) {
      return true;
    }
  }
  return false;
}

let deadTotal = 0;

GROUPS.forEach(group => {
  console.log(`\n=== ${group.label} ===`);
  const { tokens, prefixes } = collectTokens(group.sources);
  console.log(`  tokens: ${tokens.size}, dynamic prefixes: ${prefixes.size}`);
  group.css.forEach(cssFile => {
    const css = read(cssFile);
    if (css === null) {
      console.warn(`  missing stylesheet: ${cssFile}`);
      return;
    }
    const { rules, keyframes } = collectRules(css);
    const dead = [];
    const allLive = text => classesIn(text).every(className => isLive(className, tokens, prefixes));
    const partLive = part => allLive(outsideParens(part)) && selectorLists(part).every(items => items.some(allLive));
    const deadParts = [];
    rules.forEach(rule => {
      const parts = splitSelectors(rule.selector);
      if (!parts.some(partLive)) {
        dead.push(rule);
        return;
      }
      parts.forEach(part => {
        if (!partLive(part)) {
          deadParts.push({ line: rule.line, text: part });
        }
        selectorLists(part).forEach(items => items.filter(item => !allLive(item)).forEach(item => deadParts.push({ line: rule.line, text: item + ' (inside :is/:where)' })));
      });
    });
    const animationNames = new Set();
    (stripComments(css).match(/animation(?:-name)?\s*:[^;}]+/g) || []).forEach(decl => {
      (decl.match(/[A-Za-z_][A-Za-z0-9_-]*/g) || []).forEach(word => animationNames.add(word));
    });
    const deadKeyframes = keyframes.filter(frame => !animationNames.has(frame.name));
    deadTotal += dead.length;
    console.log(`\n  ${cssFile}: ${rules.length} rules, ${keyframes.length} @keyframes`);
    console.log(`    comma-groups with no live part: ${dead.length}`);
    dead.forEach(rule => console.log(`      ${cssFile}:${rule.line}  ${rule.selector.replace(/\s+/g, ' ').slice(0, 160)}`));
    deadTotal += deadParts.length;
    console.log(`    dead selectors inside live groups: ${deadParts.length}`);
    deadParts.forEach(part => console.log(`      ${cssFile}:${part.line}  ${part.text.replace(/\s+/g, ' ').slice(0, 160)}`));
    console.log(`    @keyframes with no animation-name reference: ${deadKeyframes.length}`);
    deadKeyframes.forEach(frame => console.log(`      ${cssFile}:${frame.line}  @keyframes ${frame.name}`));
  });
});

console.log(`\nreport only — nothing was changed. Verify each hit by hand before deleting.`);
process.exitCode = 0;
