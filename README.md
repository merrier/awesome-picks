[![Merrier’s Picks · 个人推荐架](docs/banner.svg)](https://merrier.wang/awesome-picks/)

<p align="center">
  <strong>从常用的网站，到周末想玩的游戏、床头在读的书。</strong><br>
  <a href="https://merrier.wang/awesome-picks/">打开推荐架</a> ·
  <a href="https://merrier.wang/awesome-picks/#all">浏览全部</a> ·
  <a href="https://merrier.wang/awesome-picks/#rain">下雨天，一个人在家</a>
</p>

最初我用 `awesome-websites` 收藏网站。后来翻看博客，发现游戏心得、读书笔记和玩具测评也攒了不少，就把它们放在了同一个推荐架上。

[![推荐架首页，展示雨天主题清单和编辑精选](docs/preview/home.jpg)](https://merrier.wang/awesome-picks/)

## 收录统计

点击分类直接浏览。也可以在首页搜索名称或标签，比如「笔记」或「双人」，再点开卡片看推荐理由和原文。

| 分类 | 数量 | 收录举例 |
| --- | ---: | --- |
| [网站](https://merrier.wang/awesome-picks/#website) | 483 | Rainy Mood、Grabient、Shields.io |
| [软件](https://merrier.wang/awesome-picks/#app) | 145 | Obsidian、Snipaste、Downie |
| [浏览器扩展](https://merrier.wang/awesome-picks/#extension) | 72 | Automa、Octotree、划词翻译 |
| [游戏](https://merrier.wang/awesome-picks/#game) | 94 | 塞尔达传说：荒野之息、星露谷物语、元气骑士 |
| [桌游](https://merrier.wang/awesome-picks/#boardgame) | 49 | 花火、马戏星探、卡坦岛 |
| [剧集](https://merrier.wang/awesome-picks/#series) | 55 | 地下交通站、工作细胞、国家宝藏 |
| [电影](https://merrier.wang/awesome-picks/#movie) | 54 | 悟空、Life in A Day、珠峰清道夫 |
| [书籍](https://merrier.wang/awesome-picks/#book) | 102 | CSS Secrets、大话数据结构、小狗钱钱 |
| [玩具](https://merrier.wang/awesome-picks/#toy) | 409 | 乐高千年隼、变形金刚、漫威手办 |
| **[全部推荐](https://merrier.wang/awesome-picks/#all)** | **1463** | |

## 逛逛各个栏目

| [网站 · 按用途和标签筛选](https://merrier.wang/awesome-picks/#website) | [书籍 · 从封面进入读书笔记](https://merrier.wang/awesome-picks/#book) |
| --- | --- |
| [![网站收藏](docs/preview/website.jpg)](https://merrier.wang/awesome-picks/#website) | [![书籍与读书笔记](docs/preview/book.jpg)](https://merrier.wang/awesome-picks/#book) |
| **[游戏 · 查看玩法和个人评分](https://merrier.wang/awesome-picks/#game)** | **[玩具 · 看图片和优缺点](https://merrier.wang/awesome-picks/#toy)** |
| [![游戏推荐](docs/preview/game.jpg)](https://merrier.wang/awesome-picks/#game) | [![玩具收藏](docs/preview/toy.jpg)](https://merrier.wang/awesome-picks/#toy) |

## 本地预览

在仓库目录运行以下命令，然后打开 [本地推荐架](http://127.0.0.1:8000/)。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

页面使用原生 JavaScript 模块，无需构建。可将仓库根目录托管在静态网站服务上。

## 内容维护

- [websites.js](websites.js) 保存网站收藏，[collection.js](collection.js) 保存其他推荐。
- [data.js](data.js) 配置分类、首页精选和主题清单。
- [收录约定](docs/collection.md) 说明数据字段、历史日期、图片与评分来源。

星级来自个人评价，平台分数以标注的核对日期为准。历史价格仅供参考。封面、标识和截图的相关权利归各自权利人所有。
