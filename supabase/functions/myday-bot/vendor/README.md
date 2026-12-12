# SheetJS for the MYDAY bot

The local ES module is built from the official Apache-2.0 SheetJS CE 0.20.3 release so the Supabase edge bundler does not need access to the SheetJS CDN. It exports only the workbook reader and the CSV conversion used for legacy spreadsheets.

Source: https://cdn.sheetjs.com/xlsx-0.20.3/package/xlsx.mjs

To regenerate, download the source above as `xlsx.mjs`, save this entrypoint beside it, and bundle with esbuild 0.27.5.

```js
import { read, utils } from "./xlsx.mjs";

export { read };
export const sheetToCsv = utils.sheet_to_csv;
```

```sh
npx esbuild@0.27.5 entry.mjs --bundle --platform=neutral --format=esm --minify --legal-comments=inline --outfile=sheetjs.mjs
```
