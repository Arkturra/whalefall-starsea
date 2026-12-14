const fs = require('node:fs')
const path = require('node:path')
const { createHash } = require('node:crypto')
const esbuild = require('esbuild')
const mobileAsset = require('./mobile.cjs')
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
  const lite = JSON.stringify(await mobileAsset(JSON.parse(full)))
  fs.writeFileSync(path.join(root, 'assets/lite.json'), lite)
  const app = bundle('main.js', {
    __SYNTH__: JSON.stringify(bundle('synthesis.js')),
    __SMALL_BYTES__: String(Buffer.byteLength(lite)),
    __LARGE_BYTES__: String(Buffer.byteLength(full)),
  })
    .replaceAll('__LITE__', tag(lite))
    .replaceAll('__FULL__', tag(full))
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
    const paths = ['cover.jpg', 'assets/kelp.jpg', 'assets/sunset.jpg']
    const photos = offline
      ? paths.map(
          (f) => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(root, f)).toString('base64'),
        )
      : paths
    const boot = bundle('boot.js', { __EMBEDDED__: String(offline), __PHOTOS__: JSON.stringify(photos) })
    let css =
      source('src/ui.css') + '\n' + source('src/arrival.css').replace('../cover.jpg', 'cover.jpg')
    let data = ''
    if (offline) {
      css = css.replace(/url\(["']?cover\.jpg["']?\)/, 'none')
      data =
        '<script type="application/json" id="model">' +
        full +
        '</script><script type="application/json" id="compact">' +
        lite +
        '</script>'
    }
    return template
      .replace('/*STYLE*/', () => css)
      .replace('/*BOOT*/', () => script(boot))
      .replace('<!--DATA-->', () => data)
      .replace('/*APP*/', () => script(app))
      .replace('<!--SHARE-->', () => share)
      .replace('<!--LICENSE-->', () => license)
  }
  const web = page(false)
  fs.writeFileSync(path.join(root, 'index.html'), web)
  console.log(
    'Web',
    Buffer.byteLength(web),
    'bytes. Assets',
    Buffer.byteLength(lite),
    Buffer.byteLength(full),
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
