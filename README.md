# 鲸落星海 · Whalefall

从绯珊花园出发，沿着光柱穿过翡翠藻林和沉星古城。越过月伞秘境，巨鲸会带你游入星河。

**[进入海域](https://arkturra.github.io/whalefall-starsea/)**　·　[国内加速入口](https://arkturra.github.io/whalefall-starsea/cn/)　·　[实景画廊](https://arkturra.github.io/whalefall-starsea/?quality=gallery)

[![鲸鱼女孩和巨鲸游过星河](cover.jpg)](https://arkturra.github.io/whalefall-starsea/)

## 开始巡游

首次进入时自动横幅跟游。声音默认开启。如果浏览器暂停自动播放，可在加载页点「轻触开启声音」，或进入后轻点画面。点击巨鲸聆听鲸歌，在画面空白处轻点可召来银鱼。

在画面任意位置长按即可直游。按住后左右滑动改变航向，上下滑动控制浮潜。手指停住时沿选定方向继续游，松手后滑行减速。直接拖动可环视，双指捏合可缩放。

所有设备使用高清模型与贴图。角色边缘在最终合成时进行方向抗锯齿，界面保持原生分辨率。点右上角问号打开探索指南，可显示实时帧率。手机请优先使用横屏。

| 操作 | 效果 |
| --- | --- |
| 拖动、滚轮 | 环视、变焦 |
| W / A / S / D | 前进、左转、刹停、右转 |
| Q / E / Shift | 上浮、下潜、加速 |
| G / T / C / V | 自动巡游、泳姿、镜头、背后追踪 |
| 1 至 4 | 晨曦、午后、黄昏、星夜 |
| N / B / 空格 | 下一海域、气泡、鲸歌共鸣 |
| H / M / P | 探索指南、静音、保存画面 |
| Tab / K / R | 纯净画面、暂停、回到相遇之处 |

切到「微距特写」，拖动到角色前侧，可以观察手腕随前臂翻转、掌心拢水和十指逐渐伸展。按 B 或点气泡按钮，左手会先轻轻收拢，再从食指尖释放气泡。按空格召唤鲸歌，双手会先后舒展开。

## 如果无法进入

- 国内加速入口只从原站读取小型启动页，随后通过 JSDMirror 与渝伴 CDN 加载渲染程序和高清模型。浏览器通过 SHA-384 校验程序，模型通过 SHA-256 校验。加速服务缓慢或文件校验失败时会尝试备用线路或原站。普通入口和离线版保持原有加载方式。

- 网页优先从本站预载无损压缩的高清模型。原站下载持续缓慢时会尝试 GitHub Raw 和 jsDelivr 上相同版本的模型，校验 SHA-256 后采用最先完成的文件，取消多余的请求。外部线路不发送凭据或来源网址。旧版完整文件和分段文件保留在本站作为备用。离线版无需网络。
- 星光进度条显示角色下载、贴图解码和场景绘制的进度。首帧就绪后自动进入海底。超过 12 秒可以继续等待、重试或先看画廊。
- 3D 需要 WebGL 2。若进入画廊并看到图形支持提示，在 Edge 的设置中搜索“图形加速”，确认启用后重启浏览器。设备仍无法建立图形上下文时，可以浏览三幅实景。
- NET 表示下载失败，DATA 表示资源读取或解压失败，IMAGE 表示贴图解码超时或失败。GPU 表示图形连接中断，SHADER 表示光影编译失败。遇到问题时请记录浏览器版本、提示文字及错误码。
- [查看本机帧率](https://arkturra.github.io/whalefall-starsea/?stats=1) 会显示画布分辨率、提交的三角面数、绘制调用次数和帧率。统计仅在本地显示。

## 完整工程

[下载项目 ZIP](https://github.com/Arkturra/whalefall-starsea/archive/refs/heads/main.zip) 解压后，使用 Node.js 20.3 或更新版本。根目录已经包含构建结果。仅预览可以直接运行 `npm start`，然后访问终端显示的本机网址。网页需要通过 HTTP 加载同目录资源。

修改源文件后可在仓库根目录执行以下命令。

```sh
npm ci
npm run build
npm test
npm start
```

执行 `npm run offline` 可额外生成可双击打开的 `dist/鲸落星海.html`，其中包括高清角色、四条音轨和三张画廊图片。部署到 GitHub Pages 时使用 main 分支根目录。修改源码后将新生成的 `index.html` 和发生变化的资源一起提交。部署到自有地址时可在构建前设置环境变量 `SITE_URL`，以更新分享卡片地址。

| 路径 | 内容 |
| --- | --- |
| [src/boot.js](src/boot.js)、[src/loader.js](src/loader.js)、[src/model.js](src/model.js)、[src/compact.js](src/compact.js)、[src/overture.css](src/overture.css) | 加载页、启动检测、模型下载与校验、故障恢复、解压、贴图解码 |
| [src/core.js](src/core.js)、[src/main.js](src/main.js) | 水体与星海着色器、辉光、镜头、手势和自适应分辨率 |
| [src/girl.js](src/girl.js)、[src/stroke.js](src/stroke.js)、[src/articulation.js](src/articulation.js)、[src/current.js](src/current.js) | 游泳、关节、骨骼蒙皮与水下布料解算 |
| [src/hand.js](src/hand.js) | 手腕、掌弓、十指关节与释放气泡、回应鲸歌的手势 |
| [src/steering.js](src/steering.js) | 区分环视和长按，按滑动距离设定航向与高度 |
| [src/whale.js](src/whale.js)、[src/life.js](src/life.js)、[src/wildlife.js](src/wildlife.js)、[src/biomes.js](src/biomes.js) | 巨鲸、鱼群与海域生成、视锥剔除 |
| [src/audio.js](src/audio.js)、[src/song.js](src/song.js)、[src/track.js](src/track.js)、[src/sound-worker.js](src/sound-worker.js) | 浏览器在后台生成深海白噪和三段鲸歌，按设备采样率解码。后台生成不可用时改用预先制作的同一套 WAV 音轨 |
| [src](src) 中的 HTML、CSS 和 ui.js | 导航、画廊与探索指南 |
| [assets](assets) | 高清模型、音轨和画廊图片。构建时从 `asset.json` 生成 `whale-*.bin` 无损模型和 `model-*.bin` 备用分段，部署时保留整个目录 |
| [tools](tools) | PMX 读取、纹理转换、音频生成、打包、静态服务与测试 |

### 角色来源与使用

工程自带构建所需的全部运行资源，重建网页无需原始 PMX。若持有相同的原模型和贴图，可在根目录运行 `node tools/pack.cjs "模型目录/大肥鱼_吊带袜.pmx"` 重新生成 `assets/asset.json`，再运行构建与测试。该转换器按此模型的骨骼编号、表情和材质顺序编写。若第八张贴图缺失，会尝试同目录的 `textures/DS_T_Upper_Stocking.png`。

角色形象参考 ZipZipPipe，模型由 Akazure / 银月风尘制作。仅供非商业欣赏。请勿将模型用于商业、付费、色情、血腥、暴力或其他破坏角色形象的内容。原作者说明保存在角色资源的 info 字段。工程不包含原始 PMX 文件、外部录音或本机测试记录。

[Three.js 许可](THREE-LICENSE.txt)　·　[fflate 许可](FFLATE-LICENSE.txt)
