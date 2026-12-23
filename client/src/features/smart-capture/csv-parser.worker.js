// Web Worker for non-blocking CSV bank statement parsing.
function detectDelimiter(sampleLine) {
  const candidates = [',', ';', '\t', '|'];
  let best = ',';
  let bestCount = -1;
  for (const delim of candidates) {
    const count = sampleLine.split(delim).length - 1;
    if (count > bestCount) {
      bestCount = count;
      best = delim;
    }
  }
  return best;
}

function parseCsvLine(line, delimiter) {
  const fields = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      fields.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  fields.push(current.trim());
  return fields;
}

globalThis.addEventListener('message', (event) => {
  const { text } = event.data || {};
  try {
    const rawLines = String(text || '')
      .replaceAll('\r\n', '\n')
      .replaceAll('\r', '\n')
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    if (rawLines.length < 2) {
      globalThis.postMessage({
        ok: false,
        error: 'CSV file must contain a header row and at least one transaction row.',
      });
      return;
    }

    const delimiter = detectDelimiter(rawLines[0]);
    const headers = parseCsvLine(rawLines[0], delimiter);
    const rows = [];

    for (let i = 1; i < rawLines.length; i += 1) {
      const values = parseCsvLine(rawLines[i], delimiter);
      const record = {};
      for (let c = 0; c < headers.length; c += 1) {
        record[headers[c] || `col_${c + 1}`] = values[c] ?? '';
      }
      rows.push({ rowIndex: i, raw: values, record });
    }

    globalThis.postMessage({
      ok: true,
      delimiter,
      headers,
      rows,
    });
  } catch (error) {
    globalThis.postMessage({
      ok: false,
      error: error?.message || 'Unable to parse CSV file.',
    });
  }
});
