const fs = require('node:fs')
const path = require('node:path')
const { createHash } = require('node:crypto')
const esbuild = require('esbuild')
const renderAudio = require('./sound.cjs')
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
  const tracks = await renderAudio()
  const urls = {}
  for (const [name, bytes] of Object.entries(tracks)) {
    const file = 'assets/' + name + '.wav'
    fs.writeFileSync(path.join(root, file), bytes)
    urls[name] = './' + file + '?v=' + tag(bytes)
  }
  const app = bundle('main.js', {
    __TRACKS__: JSON.stringify(urls),
    __LARGE_BYTES__: String(Buffer.byteLength(full)),
  }).replaceAll('__FULL__', tag(full))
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
  function page(offline) {
    const art = ['tide', 'tide-tall'].map((name) => {
      const file = 'assets/' + name + '.webp'
      const bytes = fs.readFileSync(path.join(root, file))
      return offline ? 'data:image/webp;base64,' + bytes.toString('base64') : './' + file + '?v=' + tag(bytes)
    })
    const preload = offline
      ? ''
      : art
          .map(
            (url, i) =>
              '<link rel="preload" as="image" type="image/webp" href="' +
              url +
              '" media="' +
              (i ? '' : 'not all and ') +
              '(max-aspect-ratio: 9/10)">',
          )
          .join('\n')
    const paths = ['cover.jpg', 'assets/kelp.jpg', 'assets/sunset.jpg']
    const photos = offline
      ? paths.map((f) => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(root, f)).toString('base64'))
      : paths
    const boot = bundle('boot.js', { __PHOTOS__: JSON.stringify(photos) })
    const css = ['ui', 'arrival', 'overture']
      .map((name) => source('src/' + name + '.css'))
      .join('\n')
      .replace('__TIDE_WIDE__', () => art[0])
      .replace('__TIDE_TALL__', () => art[1])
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
      .replace('/*STYLE*/', () => css)
      .replace('/*BOOT*/', () => script(boot))
      .replace('<!--DATA-->', () => data)
      .replace('/*APP*/', () => script(app))
      .replace('<!--SHARE-->', () => preload + '\n' + share)
      .replace('<!--LICENSE-->', () => license)
  }
  const web = page(false)
  fs.writeFileSync(path.join(root, 'index.html'), web)
  console.log('Web', Buffer.byteLength(web), 'bytes. Model', Buffer.byteLength(full), 'bytes.')
  if (process.argv.includes('--offline')) {
    fs.mkdirSync(path.join(root, 'dist'), { recursive: true })
    fs.writeFileSync(path.join(root, 'dist/鲸落星海.html'), page(true))
  }
}
build().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
