const fs = require('node:fs')
const path = require('node:path')
const { createHash } = require('node:crypto')
const { gzipSync } = require('fflate')
const esbuild = require('esbuild')
const renderAudio = require('./sound.cjs')
const compact = require('./compact.cjs')
const root = path.resolve(__dirname, '..')
const source = (f) => fs.readFileSync(path.join(root, f), 'utf8')
const tag = (s) => createHash('sha256').update(s).digest('hex').slice(0, 12)
const bundle = (entry, define = {}) =>
  esbuild.buildSync({
    absWorkingDir: root,
    entryPoints: ['src/' + entry],
    bundle: true,
    minify: true,
    write: false,
    format: 'iife',
    target: 'es2019',
    legalComments: 'none',
    define,
  }).outputFiles[0].text
const script = (js) => js.replace(/<\/script/gi, '<\\/script')
async function build() {
  const full = source('assets/asset.json')
  const model = compact(JSON.parse(full))
  const hash = tag(model)
  const file = 'assets/whale-' + hash + '.bin'
  fs.writeFileSync(path.join(root, file), model)
  // Preserve the original JSON as a second, independently loadable route.
  // Fixed mtime keeps every part and its cache key stable across builds.
  const packed = gzipSync(Buffer.from(full), { level: 1, mtime: 0 })
  const parts = []
  const size = 448 * 1024
  for (let start = 0; start < packed.length; start += size) {
    const bytes = packed.subarray(start, start + size)
    const file = 'assets/model-' + String(parts.length).padStart(2, '0') + '.bin'
    fs.writeFileSync(path.join(root, file), bytes)
    parts.push({ url: './' + file, hash: tag(bytes), size: bytes.length })
  }
  const tracks = await renderAudio()
  const urls = {}
  for (const [name, bytes] of Object.entries(tracks)) {
    const file = 'assets/' + name + '.wav'
    fs.writeFileSync(path.join(root, file), bytes)
    urls[name] = './' + file + '?v=' + tag(bytes)
  }
  const definitions = {
    __TRACKS__: JSON.stringify(urls),
    __AUDIO_WORKER__: JSON.stringify(bundle('sound-worker.js')),
    __COMPACT__: JSON.stringify({
      url: './' + file,
      hash: createHash('sha256').update(model).digest('hex'),
      size: model.length,
    }),
    __MODEL_PARTS__: JSON.stringify(parts),
    __LARGE_BYTES__: String(Buffer.byteLength(full)),
  }
  const application = (routes) =>
    bundle('main.js', {
      ...definitions,
      __FAST_ROUTES__: JSON.stringify(routes),
    }).replaceAll('__FULL__', tag(full))
  const app = application(null)
  const base = process.env.SITE_URL || 'https://arkturra.github.io/whalefall-starsea/'
  const url = new URL('./', base.endsWith('/') ? base : base + '/').href
  const template = source('src/index.html')
  const mark = template
    .match(/<div id="logo">(<svg[\s\S]*?<\/svg>)/)[1]
    .replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')
    .replaceAll('currentColor', '#edda9d')
  const share = [
    '<link rel="icon" href="data:image/svg+xml,' + encodeURIComponent(mark) + '">',
    '<link rel="canonical" href="' + url + '">',
    '<meta property="og:url" content="' + url + '">',
    '<meta property="og:image" content="' + url + 'cover.jpg">',
    '<meta property="og:image:width" content="1536">',
    '<meta property="og:image:height" content="864">',
    '<meta property="og:image:alt" content="鲸鱼女孩与巨鲸一同游过星河">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:title" content="鲸落星海">',
    '<meta name="twitter:image" content="' + url + 'cover.jpg">',
  ].join('\n')
  const license = ['THREE-LICENSE.txt', 'FFLATE-LICENSE.txt'].map(source).join('\n')
  function page(offline, delivery) {
    const paths = ['cover.jpg', 'assets/kelp.jpg', 'assets/sunset.jpg']
    const photos = offline
      ? paths.map((f) => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(root, f)).toString('base64'))
      : paths
    const boot = bundle('boot.js', { __PHOTOS__: JSON.stringify(photos) })
    const css = source('src/ui.css') + '\n' + source('src/arrival.css') + '\n' + source('src/overture.css')
    let data = ''
    if (offline) {
      data = '<script type="application/json" id="model">' + full + '</script>'
      for (const [name, bytes] of Object.entries(tracks))
        data +=
          '<script type="application/octet-stream" id="pcm-' +
          name +
          '">' +
          bytes.toString('base64') +
          '</script>'
    }
    return template
      .replace('<!--CREST-->', () => mark)
      .replace('/*STYLE*/', () => css)
      .replace('/*BOOT*/', () => script(boot))
      .replace('<!--DATA-->', () => data)
      .replace('/*APP*/', () => script(delivery ? delivery.start : app))
      .replace(
        '<!--SHARE-->',
        () =>
          share +
          (delivery
            ? delivery.head
            : offline
              ? ''
              : '\n<link rel="preload" as="fetch" crossorigin href="./' + file + '">'),
      )
      .replace('<!--LICENSE-->', () => license)
  }
  const web = page(false)
  fs.writeFileSync(path.join(root, 'index.html'), web)
  // Keep the original site self-contained. Only /cn/ opts in to the two public proxies.
  const cdn = 'https://cdn.jsdmirror.cn/gh/Arkturra/whalefall-starsea@'
  const revision = '69ffea7401605446fe7545f93aedaf6c510f95cc/'
  const mirrors =
    hash === 'd0227ee32c1c'
      ? [
          'https://cdn.osyb.cn/gh/Arkturra/whalefall-starsea@' + revision + file,
          cdn + revision + file,
          './' + file,
        ]
      : null
  const engine =
    'if (!window.dive.stopped && !window.dive.started) {window.dive.started=true;\n' +
    application(mirrors) +
    '\n}\n'
  const integrity = 'sha384-' + createHash('sha384').update(engine).digest('base64')
  const entry = 'cn/sea.js?v=' + tag(engine)
  const start = bundle('delivery.js', {
    __SRI__: JSON.stringify(integrity),
    __SCRIPTS__: JSON.stringify([cdn + 'main/' + entry, './' + entry]),
  })
  const head =
    '<base href="../"><link rel="preload" as="fetch" crossorigin referrerpolicy="no-referrer" href="' +
    (mirrors ? mirrors[0] : './' + file) +
    '">'
  fs.mkdirSync(path.join(root, 'cn'), { recursive: true })
  fs.writeFileSync(path.join(root, 'cn/sea.js'), engine)
  fs.writeFileSync(path.join(root, 'cn/index.html'), page(false, { start, head }))
  console.log(
    'Web',
    Buffer.byteLength(web),
    'bytes. Lossless model',
    model.length,
    'bytes. Backup parts:',
    parts.length,
  )
  if (process.argv.includes('--offline')) {
    fs.mkdirSync(path.join(root, 'dist'), { recursive: true })
    fs.writeFileSync(path.join(root, 'dist/鲸落星海.html'), page(true))
  }
}
build().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
