import jsPDF from 'jspdf';
import { autoTable, UserOptions } from 'jspdf-autotable';
import { format } from 'date-fns';

import { notoSansBengaliNormal } from '@/lib/fonts';

type AutoTableOptions = UserOptions;
type JsPdfWithAutoTable = jsPDF & {
  lastAutoTable?: {
    finalY?: number;
  };
};

type TableSection = {
  title: string;
  tableSelector: string;
  options?: Partial<AutoTableOptions>;
};

type DateRange =
  | {
      from?: Date;
      to?: Date;
    }
  | undefined;

type PDFConfig = {
  title: string;
  dateRangeTitle: string;
  includeDateRange?: boolean;
  dateRange: DateRange;
  sections: TableSection[];
  filename: string;
};

// ---------- Constants ----------
const FONT_NAME = 'NotoSansBengali-Regular.ttf';
const FONT_ALIAS = 'notoSansBengaliNormal';
const DEFAULT_MARGIN = 40;

// ---------- Utility Functions ----------
const createDoc = (): jsPDF => {
  const doc = new jsPDF('p', 'pt', 'a4');
  doc.addFileToVFS(FONT_NAME, notoSansBengaliNormal);
  doc.addFont(FONT_NAME, FONT_ALIAS, 'normal');
  doc.setFont(FONT_ALIAS, 'normal');
  doc.setTextColor(0, 0, 0);
  return doc;
};

const applyFontForText = (doc: jsPDF, text: string) => {
  const isBengali = /[\u0980-\u09FF]/.test(text);
  doc.setFont(isBengali ? FONT_ALIAS : 'helvetica', 'normal');
};

const writeText = (doc: jsPDF, text: string, fontSize: number, x: number, y: number) => {
  doc.setFontSize(fontSize);
  applyFontForText(doc, text);
  doc.text(text, x, y);
};

const addCurrentDateToFilename = (filename: string): string => {
  const dateStr = format(new Date(), 'yyyy-MM-dd_HH:mm:ss');
  const cleanName = filename.replace(/\.pdf$/i, '');
  return `${cleanName}_${dateStr}.pdf`;
};

// ---------- Drawing Functions ----------
const drawDateRange = (doc: jsPDF, dateRangeTitle: string, range: DateRange, y: number) => {
  const from = range?.from ?? new Date();
  const to = range?.to ?? new Date();
  const text = `${dateRangeTitle} : ${format(from, 'LLL dd, y')} - ${format(to, 'LLL dd, y')}`;
  writeText(doc, text, 11, DEFAULT_MARGIN, y);
};

const drawTableSection = (
  doc: jsPDF,
  section: TableSection,
  startY: number,
  showTitle: boolean,
): number => {
  let currentY = startY;

  if (showTitle) {
    writeText(doc, section.title, 14, DEFAULT_MARGIN, currentY);
    currentY += 20;
  }

  autoTable(doc, {
    html: section.tableSelector,
    startY: currentY,
    pageBreak: 'auto',
    margin: { left: DEFAULT_MARGIN, right: DEFAULT_MARGIN },
    ...section.options,
  });

  // Return the next Y position safely (finalY + spacing)
  const finalY = (doc as JsPdfWithAutoTable).lastAutoTable?.finalY || currentY;
  return finalY + 30; // spacing before next section
};

const addPageNumbers = (doc: jsPDF) => {
  const total = doc.getNumberOfPages();
  const { width, height } = doc.internal.pageSize;
  const bottom = 30;

  for (let i = 1; i <= total; i++) {
    doc.setPage(i);
    doc.setFontSize(9);
    doc.text(`Page ${i} of ${total}`, width / 2, height - bottom, { align: 'center' });
  }
};

// ---------- Main PDF Generator ----------
const generatePDF = (config: PDFConfig) => {
  const doc = createDoc();
  let y = DEFAULT_MARGIN;
  const hasMultipleSections = config.sections.length > 1;

  writeText(doc, config.title, 18, DEFAULT_MARGIN, y);

  if (config.includeDateRange) {
    y += 20;
    drawDateRange(doc, config.dateRangeTitle, config.dateRange, y);
  }

  y += 30; // initial spacing before first table

  for (const section of config.sections) {
    y = drawTableSection(doc, section, y, hasMultipleSections);
  }

  addPageNumbers(doc);

  const datedFilename = addCurrentDateToFilename(config.filename);
  doc.save(datedFilename);
};

export default generatePDF;
