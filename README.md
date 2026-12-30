# kfkssq 作品网站

Hexo 8 与自定义主题 kfkssq。目标为 GitHub 用户站点 https://kfkssq.github.io/ ，仓库名应为 kfkssq.github.io。页面、媒体和文章均从站点根路径读取。若改用 /仓库名/ 子目录需先调整链接。

## 本机预览

本机使用 Node 22。首次检出运行 npm ci。日常在此目录运行 npm run dev，然后打开 http://127.0.0.1:4000/ 。这是构建后预览，内容修改后在另一个终端执行 npm run build 再刷新。npm test 使用本机 Edge，可通过 EDGE_PATH 指定兼容的 Chromium 浏览器。预览默认关闭收录。

## 写作和更新

1. 使用 npm run new -- my-next-post 或直接在 source/_posts 下增加 Markdown。用稳定的英文文件名作网址，title 写中文标题。可选的 work 为作品名，link 为对应作品路径，description 为摘要。未发表的内容放在 source/_drafts，不要向公开仓库提交私人草稿。
2. 作品首页与章节模板在 themes/kfkssq/layout。章节顺序与路径见 src/data/site.ts，正文、公式和演示器在 src/features/tmode。scripts/site.js 注册 Hexo 路由并用 esbuild 打包脚本和样式。
3. static 存放可公开的原图、视频及适配文件。新增或更新媒体时核对 src/data/tmode 的记录和所有尺寸的文件，再运行 npm run assets:index 检查清单。保留 assets-manifest.json 和 package-lock.json。不要将 Unreal 工程、原始录屏、私密资料或凭据放入站点。
4. 完整构建请用 npm run build，它同时执行 Hexo 生成、媒体校验与复制、域名检查和体积检查。dist 为可再生目录，请勿存放个人文件。需要本地验证收录模式时，可在 PowerShell 临时设置 $env:PAGES_BUILD='1'，运行构建，再移除该变量并重新构建本地预览。

## 发布

[网站](https://kfkssq.github.io/) 使用 GitHub Pages。发布工作流位于 `.github/workflows/pages.yml`，在 Actions 中手动运行 Publish Hexo。工作流执行 npm ci 和 npm run build，仅发布 dist。普通提交不会自动发布。

[GitHub Pages 使用限制](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)规定发布站点不能超过 1 GB。本工程在 9 亿字节时提示，达到 10 亿字节时停止构建。
