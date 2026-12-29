# ¿Qué tal? 西语对话街

A1、A2、B1、B2、C1、C2 六个完整级别的日常对话练习，除“说出来查对错”外完全离线。每级 64 个场景，每个 5 步；20 题水平测试和个人学习计划；点单词看中英文释义；168 道专项练习；每级 30 篇有声阅读。

- **装到安卓手机**：把整个文件夹推到 GitHub 仓库（main 分支）→ Actions → Build APK → 下载 `que-tal-apk`，解压得到 APK。
- **发布成网页**：仓库 Settings → Pages → Source 选 GitHub Actions，然后在 Actions 里运行 Publish website。之后每次推送都会自动更新。
- **在电脑上用**：直接双击 `app/src/main/assets/www/index.html`。
- **说出来查对错**：孩子说一句或读一页，应用把听到的和范文逐词比对。用的是手机系统或浏览器自带的语音识别（要有西班牙语，通常要联网，声音可能发给其服务商）；没有语音识别的设备只显示录音按钮。
- **加新场景**：在 `www/data.js` 里照着现有格式加；音频放在 `www/audio/<场景名>.js`。

## 许可
- 故事文字与插图：African Storybook / Global African Storybook Project，CC BY，文字有改写
  - *La gallina y el águila*：文 Ann Nduku，图 Wiehan de Jager，译 Karina Vásquez、Vicky Liu
  - *Los plátanos de mi abuela*：文 Ursula Nafula，图 Catherine Groenewald，译 Karina Vásquez、Vicky Liu
  - *La cabra, el perro y la vaca*：文 Fabian Wakholi · 图 Marleen Visser, Ingrid Schechter · 译 Karina Vásquez
  - *¡Zama es genial!*：文 Michael Oguttu · 图 Vusi Malindi · 译 Karina Vásquez
  - *Tom, el vendedor de plátanos*：文 Humphreys Odunga · 图 Zablon Alex Nguku · 译 Karina Vásquez
  - *Anansi y la sabiduría*：加纳民间故事 · 图 Wiehan de Jager · 译 Felipe Bañados Schwerter
  - *La decisión*：文 Ursula Nafula · 图 Vusi Malindi · 译 Karina Vásquez
  - *Nozibele y los tres pelos*：文 Tessa Welch · 图 Wiehan de Jager · 译 Karina Vásquez
  - *La venganza del pájaro de la miel*：祖鲁民间故事 · 图 Wiehan de Jager · 译 Karina Vásquez
  - *Khalai habla con las plantas*：文 Ursula Nafula · 图 Jesse Pietersen · 译 Karina Vásquez
  - *Una pequeña semilla: Wangari Maathai*：文 Nicola Rijsdijk · 图 Maya Marshak · 译 Karina Vásquez
  - *¿Por qué los hipopótamos no tienen pelo?*：文 Basilio Gimo, David Ker · 图 Carol Liddiment · 译 Karina Vásquez
  - *El pollo y el milpiés*：文 Winny Asara · 图 Magriet Brink · 译 Karina Vásquez
  - *De vacaciones con la abuela*：文 Violet Otieno · 图 Catherine Groenewald · 译 Karina Vásquez
- 图标：OpenMoji 17，CC BY-SA 4.0
- 语音：Piper `es_ES-davefx`（CC0）、`es_ES-sharvard`（数据 CC BY 3.0，爱丁堡大学）
- 字体：Lilita One、Nunito，SIL OFL

可选的账号登录：家长建账号、设密码、开通级别，进度在设备间同步。开启方法见 [cloud/README.md](cloud/README.md)。
