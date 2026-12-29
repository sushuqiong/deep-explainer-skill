// 通用 md -> docx 构建器：支持代码块、真实图片嵌入（%%IMG%% 行按顺序取 argv 中的图片路径）
const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, ImageRun,
  AlignmentType, LevelFormat, BorderStyle, WidthType, ShadingType,
  HeadingLevel
} = require("docx");

const mdPath = process.argv[2];
const outPath = process.argv[3];
const imgPaths = process.argv.slice(4);
const FONT = "Microsoft YaHei";
const content = fs.readFileSync(mdPath, "utf8");
const lines = content.split(/\r?\n/);

function parseInline(text, baseOpts) {
  const runs = [];
  const regex = /(\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`)/g;
  let lastIndex = 0, m;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > lastIndex) runs.push(new TextRun({ text: text.slice(lastIndex, m.index), ...baseOpts }));
    if (m[2] !== undefined) runs.push(new TextRun({ text: m[2], bold: true, ...baseOpts }));
    else if (m[3] !== undefined) runs.push(new TextRun({ text: m[3], italics: true, ...baseOpts }));
    else if (m[4] !== undefined) runs.push(new TextRun({ text: m[4], font: "Consolas", color: "C00000", ...baseOpts }));
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) runs.push(new TextRun({ text: text.slice(lastIndex), ...baseOpts }));
  return runs;
}

const blocks = [];
let i = 0;
while (i < lines.length) {
  let line = lines[i];
  if (line.trim().startsWith("```")) {
    const codeLines = []; i++;
    while (i < lines.length && !lines[i].trim().startsWith("```")) { codeLines.push(lines[i]); i++; }
    i++;
    blocks.push({ type: "code", lines: codeLines });
    continue;
  }
  if (line.trim().startsWith("%%IMG%%")) {
    blocks.push({ type: "img", caption: line.trim().slice(7).trim() });
    i++; continue;
  }
  if (line.trim().startsWith("|") && i + 1 < lines.length &&
      lines[i + 1].includes("-") && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i + 1])) {
    const rows = [];
    while (i < lines.length && lines[i].trim().startsWith("|")) { rows.push(lines[i].trim()); i++; }
    blocks.push({ type: "table", rows });
    continue;
  }
  if (line.trim() === "---") { blocks.push({ type: "hr" }); i++; continue; }
  if (line.trim() === "") { blocks.push({ type: "empty" }); i++; continue; }
  if (line.startsWith("# ")) { blocks.push({ type: "title", text: line.slice(2) }); i++; continue; }
  if (line.startsWith("## ")) { blocks.push({ type: "h1", text: line.slice(3) }); i++; continue; }
  if (line.startsWith("### ")) { blocks.push({ type: "h2", text: line.slice(4) }); i++; continue; }
  if (line.startsWith("> ")) {
    let text = line.slice(2); i++;
    while (i < lines.length && lines[i].startsWith("> ")) { text += "\n" + lines[i].slice(2); i++; }
    blocks.push({ type: "quote", text });
    continue;
  }
  if (/^\d+\.\s/.test(line.trim())) {
    const items = [];
    while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) { items.push(lines[i].trim().replace(/^\d+\.\s/, "")); i++; }
    blocks.push({ type: "number", items }); continue;
  }
  if (line.trim().startsWith("- ")) {
    const items = [];
    while (i < lines.length && lines[i].trim().startsWith("- ")) { items.push(lines[i].trim().slice(2)); i++; }
    blocks.push({ type: "bullet", items }); continue;
  }
  blocks.push({ type: "text", text: line }); i++;
}

const numberingConfigs = [];
let listCounter = 0;
function getRef(type) {
  listCounter += 1;
  const ref = type + "_" + listCounter;
  numberingConfigs.push({
    reference: ref,
    levels: [{ level: 0, format: type === "bullet" ? LevelFormat.BULLET : LevelFormat.DECIMAL,
      text: type === "bullet" ? "•" : "%1.", alignment: AlignmentType.LEFT,
      style: { paragraph: { indent: { left: 720, hanging: 360 } } } }]
  });
  return ref;
}

const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };
const cellMargins = { top: 80, bottom: 80, left: 120, right: 120 };
const CONTENT_W = 9026;

function buildTable(rows) {
  const parseRow = (r) => r.replace(/^\|/, "").replace(/\|$/, "").split("|").map(c => c.trim());
  const headerCells = parseRow(rows[0]);
  const bodyRowsData = rows.slice(2).map(parseRow);
  const n = headerCells.length;
  let colWidths = n === 3 ? [1500, 2300, 5226] : n === 4 ? [1300, 2500, 2100, 3126] : Array(n).fill(Math.floor(CONTENT_W / n));
  const diff = CONTENT_W - colWidths.reduce((a, b) => a + b, 0);
  colWidths[n - 1] += diff;
  const header = new TableRow({ tableHeader: true, children: headerCells.map((c, idx) => new TableCell({
    borders, shading: { fill: "2F5496", type: ShadingType.CLEAR },
    width: { size: colWidths[idx], type: WidthType.DXA }, margins: cellMargins,
    children: [new Paragraph({ children: [new TextRun({ text: c, bold: true, color: "FFFFFF", font: FONT, size: 22 })] })]
  })) });
  const body = bodyRowsData.map(cells => new TableRow({ children: cells.map((c, idx) => new TableCell({
    borders, width: { size: colWidths[idx], type: WidthType.DXA }, margins: cellMargins,
    children: [new Paragraph({ children: parseInline(c, { font: FONT, size: 21 }) })]
  })) }));
  return new Table({ width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: colWidths, rows: [header, ...body] });
}

function imgSize(path) {
  const buf = fs.readFileSync(path);
  if (buf.length > 24 && buf[0] === 0x89 && buf.toString("ascii", 1, 4) === "PNG") {
    return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  }
  if (buf[0] === 0xff && buf[1] === 0xd8) { // JPEG: scan SOF marker
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const m = buf[i + 1];
      if (m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7)) { i += 2; continue; }
      const len = buf.readUInt16BE(i + 2);
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
        return { w: buf.readUInt16BE(i + 7), h: buf.readUInt16BE(i + 5) };
      }
      i += 2 + len;
    }
  }
  throw new Error("Unsupported image format: " + path);
}

function imgType(path) {
  const e = path.toLowerCase().split(".").pop();
  if (e === "jpg" || e === "jpeg") return "jpg";
  if (e === "gif") return "gif";
  if (e === "bmp") return "bmp";
  return "png";
}

const CB = { style: BorderStyle.SINGLE, size: 4, color: "D9D9D9" };
const NB = { style: BorderStyle.NONE, size: 0, color: "auto" };
const children = [];
let prevListType = null;
let imgIndex = 0;

for (const b of blocks) {
  if (b.type === "title") {
    children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 240 },
      children: [new TextRun({ text: b.text, bold: true, size: 32, font: FONT, color: "1F3864" })] }));
  } else if (b.type === "h1") {
    children.push(new Paragraph({ heading: HeadingLevel.HEADING_1, spacing: { before: 300, after: 140 },
      children: [new TextRun({ text: b.text, bold: true, size: 28, font: FONT, color: "2F5496" })] }));
  } else if (b.type === "h2") {
    children.push(new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 200, after: 100 },
      children: [new TextRun({ text: b.text, bold: true, size: 24, font: FONT, color: "1F3864" })] }));
  } else if (b.type === "code") {
    const n = b.lines.length;
    b.lines.forEach((ln, idx) => children.push(new Paragraph({
      shading: { type: ShadingType.CLEAR, fill: "F5F5F5", color: "auto" },
      border: { top: idx === 0 ? CB : NB, bottom: idx === n - 1 ? CB : NB, left: CB, right: CB },
      spacing: { before: idx === 0 ? 120 : 0, after: idx === n - 1 ? 160 : 0, line: 260 },
      indent: { left: 200, right: 200 },
      children: [new TextRun({ text: ln.length === 0 ? " " : ln, font: "Consolas", size: 19, color: "1F1F1F" })]
    })));
    prevListType = null;
  } else if (b.type === "img") {
    const p = imgPaths[imgIndex];
    if (p && fs.existsSync(p)) {
      const sz = imgSize(p);
      const dispW = 560;
      const dispH = Math.round(560 * sz.h / sz.w);
      children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 160, after: 40 },
        children: [new ImageRun({ type: imgType(p), data: fs.readFileSync(p),
          transformation: { width: dispW, height: dispH },
          altText: { title: b.caption, description: b.caption, name: b.caption } })] }));
      imgIndex++;
      children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 },
        children: [new TextRun({ text: b.caption, italics: true, size: 18, font: FONT, color: "808080" })] }));
    }
    prevListType = null;
  } else if (b.type === "quote") {
    children.push(new Paragraph({ spacing: { before: 120, after: 120 },
      border: { left: { style: BorderStyle.SINGLE, size: 18, color: "2F5496", space: 10 } },
      children: parseInline(b.text, { italics: true, font: FONT, size: 22, color: "404040" }) }));
  } else if (b.type === "table") {
    children.push(new Paragraph({ spacing: { before: 80, after: 80 }, children: [buildTable(b.rows)] }));
  } else if (b.type === "hr") {
    children.push(new Paragraph({ spacing: { before: 80, after: 80 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "BFBFBF", space: 1 } },
      children: [new TextRun({ text: "" })] }));
  } else if (b.type === "empty") {
    children.push(new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: "" })] }));
  } else if (b.type === "bullet") {
    const ref = (prevListType === "bullet") ? null : getRef("bullet");
    const useRef = ref || numberingConfigs.filter(c => c.reference.startsWith("bullet")).slice(-1)[0].reference;
    b.items.forEach(it => children.push(new Paragraph({ numbering: { reference: useRef, level: 0 }, spacing: { after: 60 },
      children: parseInline(it, { font: FONT, size: 22 }) })));
    prevListType = "bullet";
  } else if (b.type === "number") {
    const ref = getRef("number");
    b.items.forEach(it => children.push(new Paragraph({ numbering: { reference: ref, level: 0 }, spacing: { after: 60 },
      children: parseInline(it, { font: FONT, size: 22 }) })));
    prevListType = "number";
  } else if (b.type === "text") {
    children.push(new Paragraph({ spacing: { after: 120, line: 360 },
      children: parseInline(b.text, { font: FONT, size: 22 }) }));
    prevListType = null;
  }
}

const doc = new Document({
  numbering: { config: numberingConfigs },
  styles: { default: { document: { run: { font: FONT, size: 22 } } } },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } }, children }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync(outPath, buf);
  console.log("OK saved:", outPath, "bytes=" + buf.length, "images=" + imgIndex);
}).catch(e => { console.error("Build failed:", e); process.exit(1); });
