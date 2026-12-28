# Merrier’s Picks · 推荐架设计与收录约定

首页延续方案 1。顶部只放一份主题清单，下面展示编辑精选与最近收录的 8 条内容。点「全部」进入各类索引，默认最新收录在前，可切换最早收录或按名称排列。日期相同的条目保留源文件顺序，缺日期的条目在两种时间排序中均排在末尾。主题清单保存标题、导语、封面和有序条目 ID，同一条推荐可以进入多份清单。

## 卡片先回答什么

统一图片区域（约 5:4）、标题、类型与关键信息、一句推荐语。桌面四列，手机两列，窄屏放不下短评时改单列。书和海报保留完整封面，横图允许裁边。点卡片打开详情，返回时保留筛选和滚动位置。详情先放个人体验、适合谁和局限，再放资料与外链。

| 类型 | 首图 | 标题下优先展示 | 详情主要操作 |
| --- | --- | --- | --- |
| 网站 website | 本地图标配站名，缺图时使用首字 | 用途 | 打开网站 |
| 软件 app | 原始应用图标配浅色底 | 系统、收费模式 | 去官网或对应系统商店 |
| 游戏 game | 实机横图或主视觉 | 平台、单人或联机方式 | 查看平台页面 |
| 桌游 boardgame | 立体盒装，保留真实盒型 | 支持人数、单局时长 | 查看规则 |
| 电视剧 series | 横幅剧照，缺图用海报 | 季数或集数、更新状态 | 查看剧集资料 |
| 电影 movie | 竖版海报配同色背景 | 片长、豆瓣评分，缺评分显示年份 | 查看影片资料 |
| 书籍 book | 正封面加薄书脊和纸页侧边 | 作者 | 查看版本资料 |

只需提供原图，书脊和盒厚由展示层生成，缺侧面素材时用纯色，不虚构文字。缺图时用类型名和标题排版。设计稿中的封面、评分、短评仅为示意。

## 公共字段

- 必填 `id`（全库唯一且稳定）、`type`（上表英文值）、`title`、`reason`（一句具体推荐理由）。
- 新推荐必填 `addedAt`（YYYY-MM-DD）。旧收藏可缺日期。旧网站的收藏说明放在 `reason`，首页的最近收录包含全部类型。
- 可选 `tags`（字符串数组）、`aliases`（原名或别名数组）、`image`（本地路径或 URL）、`imageSource`（图片来源）、`notes`（长评）、`links`（每项有 label 和 url）。没有对应链接就隐藏操作。
- 搜索覆盖标题、别名、作者、标签、描述和推荐语。类型以外的筛选仅在对应栏目出现，筛选结果显示实际匹配数，空结果显示 0。

## 分类字段

下表为新增推荐的要求。列表字段用数组，人数、分钟、集数、年份用整数。未知可选值省略。

| 类型 | 必填 | 选填 |
| --- | --- | --- |
| 网站 | 官网 url、用途 category | 图标 logo、用途短句 caption、网页标题 siteTitle、网页描述 description、核验日期 checkedAt |
| 软件 | 官网 url、系统 platforms、收费模式 pricing | 用途 category、是否开源 openSource、参考价 price |
| 游戏 | 平台 platforms、玩法 modes、类型 genres | 支持人数 players、中文支持 chinese、主线小时数 hours、参考价 price |
| 桌游 | 支持人数 players、单局分钟 duration、基础版或扩展版 edition | 最佳人数 bestPlayers、难度 weight、机制 mechanics、建议年龄 minAge、语言依赖 languageDependence、参考价 price、扩展所需本体 baseId |
| 电视剧 | 首播年 year、状态 status、推荐范围 scope | 季号 season、总集数 episodes、已播集数 aired、单集分钟 minutes、类型 genres、豆瓣 douban |
| 电影 | 上映年 year、片长 minutes、类型 genres | 导演 directors、地区 regions、豆瓣 douban |
| 书籍 | 作者 authors、类别 category | 原名 originalTitle、译者 translators、出版社 publisher、出版年 year、ISBN 字符串 isbn、页数 pages、豆瓣 douban、参考价 price |

- 软件按产品收录，platforms 可同时包含 macOS 和 Windows。pricing 取免费、买断、订阅、免费增值或混合。游戏 modes 区分单人、本地合作、在线合作、对战，可多选。
- 桌游 players 和 duration 均用 min、max 表示闭区间，固定值两端相同。四人局匹配 min ≤ 4 ≤ max。bestPlayers 为支持范围内的人数数组，单独标注为个人建议。时长上限筛选按 max 判断。扩展版独立收录并注明依赖的本体。
- 剧集 scope 取整剧或单季，单季需填 season。status 取连载中、季终、已完结或停更。连载中显示“更新至第 N 集”，总集数未知时省略。评分必须对应同一季。
- 豆瓣 douban 可只存条目 url。显示 score 时必须有条目 url 和 checkedAt，可附 votes。采用十分制，详情显示核对日期。无评分不补零，不把平台评分当作个人评价。
- 参考价 price 需包含 amount、currency、variant（版本或平台）、sourceUrl、checkedAt。订阅额外注明 period。详情显示“某版本参考价 · 核对日期”，不声称实时。没有可核实来源时留空。

## 收录与更新日期

- 迁移数据的 `addedAt` 取条目在主分支首父提交序列中首次出现的 Git 作者日期，`addedIn` 保存提交短哈希。网站追溯 merrier/awesome-websites 的 README 和两代 JSON，按原地址匹配。其余类型追溯merrier/merrier.github.io 的草稿和文章，按小节标题、别名或读书笔记标识匹配，包含改名前的文件与旧式标题。
- `firstSeenOnly` 标记在博客首批导入时已经存在的条目，详情显示「最早可查」。这一天只说明条目当时已有记录。原收藏日期可能更早。文章发布日期和本次迁移日期均不用作推算依据。
- `updatedAt` 记录可追溯到的后续内容修改日期，`updatedIn` 保存对应提交。只比较条目文字，读书笔记按整篇比较。格式整理、图片替换、纯链接变化和本次迁移不单独计入。无后续日期则省略。
- 网站核验用 `checkedAt`，外链检查用 `linkCheckedAt`，评分检查用各评分对象内的 `checkedAt`，独立于收录和更新。日期只在详情展示。

## 博客与草稿导入

`collection.js` 保存历史条目，`data.js` 合并网站并指定精选。原文链接 `source` 使用博客相对路径和段落锚点。软件仅摘录草稿中有说明的产品，合并跨端重复项，未公开草稿不生成文章链接。旧文缺失的字段留空，缺图使用文字封面或首字。

- 游戏按 Switch 原文的单人、双人、多人、免费分组和手游心得归类。手游仅记录体验。游戏 `stars` 为原文十星制，超过十星保留原值。玩具为五星制。`history` 是原文中的价格、语言和评分等历史记录，不参与现价计算。
- 扩展 `extension` 记录 Chrome 扩展名称、用途分类、原文及原链接。玩具 `toy` 记录分类、厂家或系列、原图、评价及历史入手价。软件与扩展的 `logo` 指向本地 PNG。
- 书籍用标签区分原文推荐与读书笔记。两本合写的笔记分别收录，链接到同一篇原文。剧集包括动画、综艺和纪录片系列。电影包括纪录电影和短片。
- 桌游收录有明确版本、人数和时长的条目，旧价格与榜单仅作为历史记录。网站、应用、扩展、游戏、玩具和书籍支持栏目内标签检索。

## 封面、平台评分与外链复核

- 游戏、书籍与影视的本地图片存放在 `images/covers/`，`imageSource` 指向素材页面。手游可用游戏图标、截图，纪录片可用视频主视觉。未找到正式封面的在线书沿用排版书封。封面与评分合用同一来源时，详情只展示一次链接。
- `metacritic` 为 Switch 版媒体评分，满分 100。记录转引评分的维基百科条目或 Deku Deals 详情地址和查阅日期。没有媒体分的条目不采用用户分替代。个人星级只用 `stars`，原文的历史平台分保留在博客原文。
- 豆瓣分数按条目 ID 记录，书籍按展示版本匹配，`edition` 保存出版社和年份，不推断当年阅读的是哪一版。剧集的 `scope` 指明评分对应的季。图片版本差异用 `imageNote` 说明。
- `linkCheckedAt` 记录软件、扩展和视频链接的检查日期。核对跳转后的页面标题和产品身份。商店空页、无法访问和已停止维护的链接移除外部按钮，用 `linkStatus` 说明。历史项目、官网或替代资料页用 `linkLabel` 标明用途。检查不包含安装、付费和视频完整播放。

## 推荐笔记导入

- 个人推荐笔记按名称、作者、版本和网址与已有条目合并。保留原始短评、出处与历史口径。旧清单中的待看、选购条目不代表已观看、购买或实测。笔记中首次可查的收录时间以原记录的版本历史为准，缺失时不推算。未确认的收费方式、剧集状态和核验日期留空。
- 同名著作按作者区分，译名和别名用于检索。剧集的评论推荐保留评论出处，单季标明季号。网站和其他条目的补充资料保存在 links 中。
- 乐高编号对应的英文套装名、年份和零件数来自 [Rebrickable 套装数据](https://rebrickable.com/downloads/)。套装系列按原清单分组。

## 旧库导入

对照 [README](https://github.com/merrier/awesome-websites/blob/master/README.md) 与 [JSON](https://github.com/merrier/awesome-websites/blob/master/awesome-websites-new.json)。按实际列表读取，忽略头部统计。完全相同的 URL 先合并，浏览器核验后再合并落地页相同的链接。电子书资源站仍属网站，具体书籍才归书籍。

网站数据维护在 `websites.js`。列表中的 `caption` 用一句短语说明用途，缺省时展示分类。`logo` 对应 `logos/<logo>.png`，相同图标共用文件，GitHub 个人博客可用作者公开头像。保留简短的收藏名 `title`，网页标题另存为 `siteTitle`。`description` 优先使用网页的 meta description，缺少时依次采用 Open Graph 和 Twitter 的描述。网页未提供的字段留空，不用旧评语补写。网页信息是 `checkedAt` 当天的快照，详情按纯文本展示。

分类表示主要用途，每站一个。标签可跨分类组合，来自旧标签、收藏说明和站点标题。分类、标签和关键词筛选同时生效。

以 Grabient 为例：

```json
{
  "id": "grabient",
  "type": "website",
  "title": "Grabient",
  "url": "https://www.grabient.com/",
  "category": "设计工具",
  "tags": [
    "CSS",
    "配色",
    "渐变",
    "设计"
  ],
  "reason": "挑好渐变，复制 CSS 就能用。",
  "siteTitle": "Grabient — CSS 渐变色生成器与配色方案",
  "description": "制作 CSS 渐变，探索热门配色方案。编辑颜色、步数、角度和样式，然后复制 CSS 或导出 SVG 和 PNG。",
  "checkedAt": "2026-12-28"
}
```
