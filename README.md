# Costicle 官网

Costicle 记账 App 的介绍站点，通过 GitHub Pages 发布。

- 线上地址：https://g3v6.github.io/costicle-website/
- 会员与权益：https://g3v6.github.io/costicle-website/member/
- 联系与支持：https://g3v6.github.io/costicle-website/support/
- 短片页：https://g3v6.github.io/costicle-website/film/
- 功能文档：https://g3v6.github.io/costicle-website/docs/

## 仓库内容

| 路径 | 说明 |
| --- | --- |
| `index.html` | 首页（含免费版 vs 会员预览） |
| `site.css` / `nav.js` | 全站样式与导航（浅色 / 深色） |
| `member/` | 会员介绍、三档价格与 7 组 40 行权益对照 |
| `support/` | 联系与支持（邮箱、购买恢复、订阅退款、备份同步） |
| `docs/` | 功能文档（由 Markdown 渲染生成的静态页） |
| `film/` | 介绍短片页 |
| `privacy/` `terms/` | 隐私政策与使用条款 |
| `assets/` | 图片、截图与视频资源 |

推送 `main` 分支后 GitHub Pages 会自动重新构建部署（Build type: legacy，来源 `main` 根目录）。

## 本地预览

```bash
python3 -m http.server 8000 --bind 127.0.0.1
# 打开 http://127.0.0.1:8000/
```

## 更新流程

站点源工程在本地 `proj/dada/website/`：

1. 改动 `index.html` / `site.css` / `nav.js` / `docs-src/*.md` / `assets/`
2. 重新生成页面：`cd proj/dada/website && python3 build.py && python3 build_legal.py && python3 build_member.py`
   - `build.py`：docs-src → `docs/`
   - `build_legal.py`：`docs/使用条款.md`、`docs/隐私政策.md` → `terms/`、`privacy/`
   - `build_member.py`：解析 App 的 `ProFeatureCatalog.swift` / `ProGate.swift` 与 `使用条款.md` → `member/index.html` 的价格卡、付费理由卡与权益对照表
3. 把 `index.html`、`site.css`、`nav.js`、`docs/`、`film/`、`assets/`、`privacy/`、`terms/`、`support/`、`member/` 同步到本仓库
4. 提交并推送：

```bash
git add -A && git commit -m "update site"
git -c http.proxy=http://127.0.0.1:7897 push origin main   # 直连 github.com 超时时加代理
```

## 视频资源

| 文件 | 规格 | 用途 |
| --- | --- | --- |
| `assets/video/costicle-showcase-wide.mp4` | 1280×720（16:9），51s | 桌面端（中间为原 3:4 画面，两侧为模糊衬底） |
| `assets/video/costicle-showcase-mobile.mp4` | 540×960（9:16），51s | 窄屏（≤640px） |
| `assets/video/costicle-showcase-wide.jpg` | 1280×720 | 视频首帧海报 |

原始 3:4 母版备份在本地 `proj/dada/output/promo/out/costicle-showcase-3x4-720x960.mp4`。
