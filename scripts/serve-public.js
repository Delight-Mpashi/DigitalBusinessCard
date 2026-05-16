const http = require('http')
const fs = require('fs')
const path = require('path')

const root = path.resolve(__dirname, '..', 'public')
const port = Number(process.env.PORT || 8080)
const host = process.env.HOST || '0.0.0.0'

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.vcf': 'text/vcard; charset=utf-8',
}

function safeDecode(value) {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

function sendFile(res, filePath, statusCode = 200) {
  const ext = path.extname(filePath).toLowerCase()
  const contentType = contentTypes[ext] || 'application/octet-stream'

  fs.createReadStream(filePath)
    .on('open', () => {
      res.writeHead(statusCode, {
        'Content-Type': contentType,
        'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
      })
    })
    .on('error', () => {
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' })
      }
      res.end('Internal Server Error')
    })
    .pipe(res)
}

function resolveFile(requestPath) {
  const normalized = safeDecode(requestPath.split('?')[0]).replace(/^\/+/, '')
  const requestedPath = path.resolve(root, normalized)

  if (!requestedPath.startsWith(root)) return null

  if (fs.existsSync(requestedPath) && fs.statSync(requestedPath).isFile()) {
    return requestedPath
  }

  const indexPath = path.join(requestedPath, 'index.html')
  if (fs.existsSync(indexPath)) {
    return indexPath
  }

  const htmlPath = `${requestedPath}.html`
  if (fs.existsSync(htmlPath)) {
    return htmlPath
  }

  return null
}

const server = http.createServer((req, res) => {
  const filePath = resolveFile(req.url || '/')

  if (filePath) {
    sendFile(res, filePath)
    return
  }

  const fallback = path.join(root, '404.html')
  if (fs.existsSync(fallback)) {
    sendFile(res, fallback, 404)
    return
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
  res.end('Not Found')
})

server.listen(port, host, () => {
  console.log(`Serving ${root} at http://${host}:${port}`)
})
