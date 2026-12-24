declare module 'opentype.js' {
  export interface Path {
    toPathData(decimalPlaces?: number): string
  }

  export interface Glyph {
    advanceWidth?: number
    getPath(x: number, y: number, fontSize: number): Path
  }

  export interface Font {
    unitsPerEm: number
    charToGlyph(char: string): Glyph
  }

  export function parse(buffer: ArrayBuffer): Font
}
