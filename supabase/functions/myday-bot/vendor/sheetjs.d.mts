interface Workbook {
  SheetNames: string[];
  Sheets: Record<string, object>;
}

export function read(bytes: Uint8Array, options: {
  type: "array";
  cellDates: boolean;
  dense: boolean;
}): Workbook;

export function sheetToCsv(sheet: object, options: {
  FS: string;
  RS: string;
  blankrows: boolean;
}): string;
