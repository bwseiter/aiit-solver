import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  LevelFormat,
} from "docx";

interface Message {
  role: string;
  content: string;
}

// Parse a line with inline markdown (**bold**, `code`, plain)
function parseInline(text: string): TextRun[] {
  const runs: TextRun[] = [];
  const pattern = /(\*\*(.+?)\*\*|`(.+?)`)/g;
  let last = 0;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) {
      runs.push(new TextRun(text.slice(last, match.index)));
    }
    if (match[0].startsWith("**")) {
      runs.push(new TextRun({ text: match[2], bold: true }));
    } else {
      runs.push(new TextRun({ text: match[3], font: "Courier New", size: 18 }));
    }
    last = match.index + match[0].length;
  }

  if (last < text.length) {
    runs.push(new TextRun(text.slice(last)));
  }

  return runs.length > 0 ? runs : [new TextRun(text)];
}

function contentToParagraphs(content: string): Paragraph[] {
  const lines = content.split("\n");
  const paragraphs: Paragraph[] = [];
  let inCodeBlock = false;
  let isMermaid = false;
  let codeLines: string[] = [];

  for (const line of lines) {
    if (line.startsWith("```")) {
      if (!inCodeBlock) {
        inCodeBlock = true;
        isMermaid = line.toLowerCase().includes("mermaid");
        codeLines = [];
      } else {
        if (isMermaid) {
          paragraphs.push(
            new Paragraph({
              children: [
                new TextRun({
                  text: "[Architecture Diagram — visible in AIIT SOLVER]",
                  italics: true,
                  color: "888888",
                }),
              ],
              spacing: { before: 80, after: 80 },
            })
          );
        } else {
          for (const cl of codeLines) {
            paragraphs.push(
              new Paragraph({
                children: [new TextRun({ text: cl || " ", font: "Courier New", size: 18 })],
                spacing: { before: 0, after: 0 },
                indent: { left: 720 },
              })
            );
          }
        }
        inCodeBlock = false;
        isMermaid = false;
        codeLines = [];
      }
      continue;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      continue;
    }

    if (line.startsWith("### ")) {
      paragraphs.push(new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun(line.slice(4))] }));
    } else if (line.startsWith("## ")) {
      paragraphs.push(new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(line.slice(3))] }));
    } else if (line.startsWith("# ")) {
      paragraphs.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(line.slice(2))] }));
    } else if (line.match(/^[-*] /)) {
      paragraphs.push(
        new Paragraph({
          numbering: { reference: "bullets", level: 0 },
          children: parseInline(line.slice(2)),
        })
      );
    } else if (line.match(/^\d+\. /)) {
      paragraphs.push(
        new Paragraph({
          numbering: { reference: "numbers", level: 0 },
          children: parseInline(line.replace(/^\d+\. /, "")),
        })
      );
    } else if (line.trim() === "") {
      paragraphs.push(new Paragraph({ children: [new TextRun("")] }));
    } else {
      paragraphs.push(new Paragraph({ children: parseInline(line), spacing: { before: 60, after: 60 } }));
    }
  }

  return paragraphs;
}

export async function downloadChatAsDocx(messages: Message[]) {
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const timeStr = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

  const divider = new Paragraph({
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "3B5998", space: 1 } },
    spacing: { before: 160, after: 160 },
    children: [],
  });

  const sections: Paragraph[] = [
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      children: [new TextRun("AIIT SOLVER — Chat Transcript")],
      spacing: { after: 120 },
    }),
    new Paragraph({
      children: [
        new TextRun({ text: `${dateStr} at ${timeStr}`, color: "888888", size: 18 }),
      ],
      spacing: { after: 240 },
    }),
  ];

  for (const msg of messages) {
    const isUser = msg.role === "user";

    sections.push(divider);

    sections.push(
      new Paragraph({
        children: [
          new TextRun({
            text: isUser ? "YOU" : "AI ADVISOR",
            bold: true,
            size: 18,
            color: isUser ? "2563EB" : "16A34A",
            font: "Courier New",
          }),
        ],
        spacing: { before: 120, after: 80 },
      })
    );

    sections.push(...contentToParagraphs(msg.content));
  }

  const doc = new Document({
    numbering: {
      config: [
        {
          reference: "bullets",
          levels: [
            {
              level: 0,
              format: LevelFormat.BULLET,
              text: "\u2022",
              alignment: AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 720, hanging: 360 } } },
            },
          ],
        },
        {
          reference: "numbers",
          levels: [
            {
              level: 0,
              format: LevelFormat.DECIMAL,
              text: "%1.",
              alignment: AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 720, hanging: 360 } } },
            },
          ],
        },
      ],
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: 12240, height: 15840 },
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
          },
        },
        children: sections,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `aiit-solver-${now.toISOString().slice(0, 10)}.docx`;
  a.click();
  URL.revokeObjectURL(url);
}
