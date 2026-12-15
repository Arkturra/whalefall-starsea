const http = require('node:http'),
  fs = require('node:fs'),
  path = require('node:path')
const port = Number(process.env.PORT || 4173)
const resources = {
  'index.html': 'text/html;charset=utf-8',
  'cn/index.html': 'text/html;charset=utf-8',
  'cn/sea.js': 'text/javascript;charset=utf-8',
  'cover.jpg': 'image/jpeg',
  'assets/sunset.jpg': 'image/jpeg',
  'assets/kelp.jpg': 'image/jpeg',
  ...Object.fromEntries(
    ['ocean', 'call0', 'call1', 'call2'].map((n) => ['assets/' + n + '.wav', 'audio/wav']),
  ),
  'assets/asset.json': 'application/json',
  ...Object.fromEntries(
    fs
      .readdirSync(path.join(__dirname, '../assets'))
      .filter((file) => /^(model-\d+|whale-[0-9a-f]{12})\.bin$/.test(file))
      .map((file) => ['assets/' + file, 'application/octet-stream']),
  ),
}
http
  .createServer((req, res) => {
    const route = req.url.split('?')[0].slice(1)
    const name = route === 'cn/' ? 'cn/index.html' : route || 'index.html'
    if (!Object.hasOwn(resources, name)) return res.writeHead(404).end()
    const file = path.join(__dirname, '..', name)
    fs.stat(file, (err, s) => {
      if (err) return res.writeHead(404).end()
      res.writeHead(200, {
        'Content-Type': resources[name],
        'Content-Length': s.size,
        'Cache-Control': 'no-store',
      })
      fs.createReadStream(file).pipe(res)
    })
  })
  .listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port + '/'))
