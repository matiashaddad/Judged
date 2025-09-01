const fs = require('fs');
const path = require('path');

const inPath = path.join(__dirname, '..', 'formattedData.json');
const tmpOutPath = path.join(__dirname, '..', 'formattedData.json.fixed');

let raw = fs.readFileSync(inPath, 'utf8');

// If file is a JSON array of lines (strings), join them back to text
try {
  const maybeArr = JSON.parse(raw);
  if (Array.isArray(maybeArr) && maybeArr.every(x => typeof x === 'string')) {
    raw = maybeArr.join('\n');
  }
} catch (_) {}

// Normalize quotes/booleans/dates
let t = raw
  .replace(/\r/g, '')
  .replace(/\t/g, '  ')
  .replace(/\u2019/g, "'")
  .replace(/\u2018/g, "'")
  .replace(/\u201c|\u201d/g, '"')
  .replace(/'([^']*)'/g, '"$1"')
  .replace(/\bTrue\b/g, 'true')
  .replace(/\bFalse\b/g, 'false')
  .replace(/(\d{4})\.(\d{2})\.(\d{2})/g, '"$1-$2-$3"');

const blocks = t.split(/\n(?=MASTER_QUERY_\d+:)/g).filter(b => b.trim());
const results = [];

for (const block of blocks) {
  const header = block.match(/^MASTER_QUERY_(\d+):/);
  if (!header) continue;
  const qNum = header[1];
  const lines = block.split('\n').slice(1);

  const root = {
    query_key: `query_${qNum}`,
    query_as_question: '',
    query_as_statement: '',
    all_corresponding_steps: [],
    query_ids: [],
    county_change_answer: false,
    step_change_question_wording: false,
    step_change_answer: false,
    tags: [],
    user_directed_to_third_party: false,
    response: 'This is a dummy data'
  };

  const nested = {};
  const tagsSet = new Set();
  let currentId = null;

  for (let rawLine of lines) {
    const line = rawLine.replace(/^\s+/, '');
    if (!line) continue;

    const idStart = line.match(/^query_id_stepped_(\d+):/);
    if (idStart) {
      currentId = `id_${idStart[1]}`;
      if (!nested[currentId]) nested[currentId] = {};
      const asInt = parseInt(idStart[1], 10);
      if (!Number.isNaN(asInt) && !root.query_ids.includes(asInt)) root.query_ids.push(asInt);
      continue;
    }

    // YAML-like tag bullets: - "tag"
    if (line.startsWith('- ')) {
      const tag = line.slice(2).trim().replace(/^"|"$/g, '');
      if (currentId) {
        if (!nested[currentId].tags_for_query) nested[currentId].tags_for_query = [];
        nested[currentId].tags_for_query.push(tag);
      }
      tagsSet.add(tag);
      continue;
    }

    const kv = line.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (!kv) continue;
    let key = kv[1];
    let val = kv[2];

    if (key === 'all_query_stepped_ids') key = 'query_ids';
    if (key === 'stepped_query_as_question') key = 'query_as_question';
    if (key === 'stepped_query_as_statement') key = 'query_as_statement';

    const parseArray = (s) => { try { return JSON.parse(s); } catch { return []; } };

    if (val.startsWith('[')) {
      const arr = parseArray(val);
      if (!currentId) {
        if (key === 'all_corresponding_steps') root.all_corresponding_steps = arr;
        else if (key === 'query_ids') root.query_ids = arr.map(v => parseInt(String(v), 10));
        else if (key === 'tags' || key === 'tags_for_query') arr.forEach(t => tagsSet.add(String(t)));
      } else {
        nested[currentId][key] = arr;
        if (key === 'tags_for_query') arr.forEach(t => tagsSet.add(String(t)));
      }
      continue;
    }

    if (/^(true|false)$/i.test(val)) val = val.toLowerCase() === 'true';
    else if (/^".*"$/.test(val)) val = val.slice(1, -1);
    else if (/^\d+$/.test(val)) val = Number(val);
    else if (/^$/.test(val)) { continue; }

    if (!currentId) {
      if (['query_as_question','query_as_statement'].includes(key)) root[key] = val;
      else if (['county_change_answer','step_change_question_wording','step_change_answer','user_directed_to_third_party'].includes(key)) root[key] = Boolean(val);
    } else {
      nested[currentId][key] = val;
    }
  }

  root.tags = Array.from(tagsSet);
  Object.keys(nested).forEach(k => { root[k] = nested[k]; });

  results.push({ [root.query_key]: root });
}

fs.writeFileSync(tmpOutPath, JSON.stringify(results, null, 2));
fs.renameSync(tmpOutPath, inPath);
console.log(`Wrote valid JSON to ${inPath} with ${results.length} records.`);