import http from 'node:http'
import { readFile } from 'node:fs/promises'
import { resolve, sep, extname } from 'node:path'
export function serve(port = 4173) {
  const base = resolve('dist')
  const server = http.createServer(async (req, res) => {
    try {
      const path = new URL(req.url, 'http://localhost').pathname.replace(/^\/JIT-Form\//, '/')
      const file = resolve(base, '.' + decodeURIComponent(path === '/' ? '/index.html' : path))
      if (!file.startsWith(base + sep)) throw Error()
      const data = await readFile(file)
      res.setHeader(
        'Content-Type',
        {
          '.js': 'text/javascript',
          '.css': 'text/css',
          '.html': 'text/html; charset=utf-8',
          '.svg': 'image/svg+xml',
          '.woff2': 'font/woff2',
          '.json': 'application/json',
        }[extname(file)] || 'application/octet-stream',
      )
      res.end(data)
    } catch {
      res.writeHead(404)
      res.end()
    }
  })
  return server.listen(port, '127.0.0.1')
}
if (import.meta.main) serve()
