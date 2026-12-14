# 鲸落星海 · Whalefall

从绯珊花园出发，沿着光柱穿过翡翠藻林和沉星古城。越过月伞秘境，巨鲸会带你游入星河。

**[进入海域](https://arkturra.github.io/whalefall-starsea/)**　·　[流畅模式](https://arkturra.github.io/whalefall-starsea/?quality=lite)　·　[高清模式](https://arkturra.github.io/whalefall-starsea/?quality=high)　·　[实景画廊](https://arkturra.github.io/whalefall-starsea/?quality=gallery)

[![鲸鱼女孩和巨鲸游过星河](cover.jpg)](https://arkturra.github.io/whalefall-starsea/)

## 开始巡游

首次进入时自动横幅跟游。轻触画面唤醒声音。点击巨鲸聆听鲸歌，在画面空白处轻点可召来银鱼。手机横放视野更宽，长按水面后滑动可引导游动，双指捏合可缩放。

点右上角问号打开探索指南，可切换画质或临时显示帧率。切换画质会重新出发。默认按设备选择档位，两个档位都会根据帧耗时调整渲染分辨率。流畅模式使用轻量角色、较疏的远景和两级辉光，保留五片海域、布料、发丝、表情和声音。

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

## 如果无法进入

- 加载时可看到当前阶段。超过 12 秒会出现重试和画廊入口。建议先试[流畅模式](https://arkturra.github.io/whalefall-starsea/?quality=lite)。如果依然停在旧提示，刷新页面或用新的浏览器窗口打开链接。
- 3D 需要 WebGL 2。若进入画廊并看到图形支持提示，在 Edge 的设置中搜索“图形加速”，确认启用后重启浏览器。设备仍无法建立图形上下文时，可以浏览三幅实景。
- NET 表示下载失败，DATA 表示资源读取或解压失败，IMAGE 表示贴图解码超时或失败。GPU 表示图形连接中断，SHADER 表示光影编译失败。遇到问题时请记录浏览器版本、提示文字及错误码。
- [查看本机帧率](https://arkturra.github.io/whalefall-starsea/?quality=lite&stats=1) 会显示画布分辨率、提交的三角面数、绘制调用次数和帧率。统计仅在本地显示。

## 完整工程

[下载项目 ZIP](https://github.com/Arkturra/whalefall-starsea/archive/refs/heads/main.zip) 解压后，使用 Node.js 20.3 或更新版本。根目录已经包含构建结果。仅预览可以直接运行 `npm start`，然后访问终端显示的本机网址。网页需要通过 HTTP 加载同目录资源。

修改源文件后可在仓库根目录执行以下命令。

```sh
npm ci
npm run build
npm test
npm start
```

执行 `npm run offline` 可额外生成可双击打开的 `dist/鲸落星海.html`，其中包括两个画质的角色资源和三张画廊图片。部署到 GitHub Pages 时使用 main 分支根目录。修改源码后将新生成的 `index.html` 和 `assets/lite.json` 一起提交。部署到自有地址时可在构建前设置环境变量 `SITE_URL`，以更新分享卡片地址。

| 路径 | 内容 |
| --- | --- |
| [src/boot.js](src/boot.js)、[src/loader.js](src/loader.js) | 画质选择、故障恢复、下载、解压、贴图解码 |
| [src/core.js](src/core.js)、[src/main.js](src/main.js) | 水体与星海着色器、辉光、镜头、手势和自适应分辨率 |
| [src/girl.js](src/girl.js)、[src/articulation.js](src/articulation.js)、[src/current.js](src/current.js) | 游泳、关节、骨骼蒙皮与水下布料解算 |
| [src/whale.js](src/whale.js)、[src/life.js](src/life.js)、[src/wildlife.js](src/wildlife.js)、[src/biomes.js](src/biomes.js) | 巨鲸、鱼群与海域生成、视锥剔除 |
| [src/audio.js](src/audio.js)、[src/song.js](src/song.js)、[src/synthesis.js](src/synthesis.js) | 原创合成鲸声、深海白噪与后台合成线程 |
| [src](src) 中的 HTML、CSS 和 ui.js | 导航、画廊与探索指南 |
| [assets](assets) | 完整和精简两套运行时模型，含 688 根骨骼、四组表情、蒙皮和十张 WebP 贴图 |
| [tools](tools) | PMX 读取、纹理转换、移动端网格精简、打包、静态服务与测试 |

### 角色来源与使用

工程自带构建所需的全部运行资源，重建网页无需原始 PMX。若持有相同的原模型和贴图，可在根目录运行 `node tools/pack.cjs "模型目录/大肥鱼_吊带袜.pmx"` 重新生成 `assets/asset.json`，再运行构建与测试。该转换器按此模型的骨骼编号、表情和材质顺序编写。若第八张贴图缺失，会尝试同目录的 `textures/DS_T_Upper_Stocking.png`。

角色形象参考 ZipZipPipe，模型由 Akazure / 银月风尘制作。仅供非商业欣赏。请勿将模型用于商业、付费、色情、血腥、暴力或其他破坏角色形象的内容。原作者说明保存在角色资源的 info 字段。工程不包含原始 PMX 文件、外部录音或本机测试记录。

[Three.js 许可](THREE-LICENSE.txt)　·　[fflate 许可](FFLATE-LICENSE.txt)
