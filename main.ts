import f from'fs';import z from'zlib';Function('f',z.brotliDecompressSync(f.readFileSync(import.meta.dirname+'/a')))(f)
