import { types, picks, rain, featured } from './data.js'

const $ = selector => document.querySelector(selector)
const search = $('input')
const sort = $('#sort')
const category = $('#category')
const tags = $('#tag')
const tagList = $('#tag-list')
let tagNames = []
let selectedTag = ''
const modal = $('dialog')
const nav = { home: '精选', all: '全部', ...types }
let page
let filter = ''

$('nav').innerHTML = Object.entries(nav).map(([key, name]) =>
  `<a href="#${key}">${name}</a>`).join('')

const range = ({ min, max }) => min === max ? min : `${min}–${max}`
const join = values => values.filter(Boolean).join(' · ')
const escapeText = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const host = p => new URL(p.url).hostname.replace(/^www\./, '')

function logo(p) {
  const initial = escapeText(Array.from(p.title)[0].toUpperCase())
  return `<span class="logo" aria-hidden="true">${p.logo
    ? `<img loading="lazy" src="./logos/${p.logo}.png" alt="">`
    : initial}</span>`
}

function dates(p) {
  if (!p.addedAt) return ''
  const added = p.firstSeenOnly ? '最早可查' : '收录'
  return `<div class="dates"><span>${added} · <time>${p.addedAt}</time></span>
    ${p.updatedAt ? `<span>更新 · <time>${p.updatedAt}</time></span>` : ''}</div>`
}

function relatedLinks(p) {
  return (p.links || []).map(({ label, url }) =>
    `<a href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">${escapeText(label)} ↗</a>`).join(' ')
}

function websiteDetails(p) {
  return `
    ${p.id === 'rainy' || p.id === 'grabient' ? `<img src="./images/${p.id}.webp" alt="">` : ''}
    <div class="body website">
      <div class="site-heading">
        ${logo(p)}
        <div><h2 id="title">${escapeText(p.title)}</h2>${escapeText(host(p))}</div>
      </div>
      ${p.reason ? `<p>${escapeText(p.reason)}</p>` : ''}
      <div class="meta">${escapeText(join([p.category, ...p.tags]))}</div>
      <a href="${escapeText(p.url)}" target="_blank" rel="noopener noreferrer">打开网站 ↗</a>
      ${dates(p)}
      ${p.notes ? `<p>${escapeText(p.notes)}</p>` : ''}
      ${p.history ? `<p class="meta">原文记录 · ${escapeText(p.history)}</p>` : ''}
      ${p.linkStatus ? `<span class="meta">${escapeText(p.linkStatus)}</span>` : ''}
      ${relatedLinks(p)}
      ${p.checkedAt ? `<hr><div class="meta">网页信息 · ${p.checkedAt} 核验</div>` : ''}
      ${p.siteTitle ? `<b>${escapeText(p.siteTitle)}</b>` : ''}
      ${p.description ? `<p>${escapeText(p.description)}</p>` : ''}
    </div>`
}

function compactCard(p, caption) {
  return `<button class="card website" data-id="${p.id}">
    ${p.image ? `<span class="logo thumbnail"><img loading="lazy" src="${escapeText(p.image)}" alt=""></span>` : logo(p)}
    <span class="site-copy"><b>${escapeText(p.title)}</b>${escapeText(caption || p.caption || (p.type === 'app' ? join([p.category, p.platforms.slice(0, 2).join(' / ')]) : p.category))}</span>
  </button>`
}

function metadata(p) {
  const stars = p.stars && (p.stars > 10 ? '原文 ★ × ' + p.stars : '★ ' + p.stars + (p.type === 'toy' ? '/5' : '/10'))
  switch (p.type) {
    case 'app': return p.platforms.join(' / ')
    case 'extension': return 'Chrome · ' + p.category
    case 'game': return join([p.platforms.join(' / '), p.category === '手游' ? '游玩心得' : p.category, stars])
    case 'toy': return join([p.category, stars])
    case 'book': return join([p.authors?.join('、'), p.tags?.[0] || p.category])
    case 'boardgame': return `${range(p.players)}人 · ${range(p.duration)}分钟`
    case 'movie': return join([p.category, p.minutes && p.minutes + ' 分钟', p.douban?.score ? '豆瓣 ' + p.douban.score : p.year])
    case 'series': return join([p.category, p.season ? `第 ${p.season} 季` : p.scope, p.douban?.score && '豆瓣 ' + p.douban.score, p.episodes && p.episodes + ' 集', p.status])
    case 'website': return p.category
  }
}

function artwork(p, themed) {
  const image = p.image || (['rainy', 'obsidian'].includes(p.id)
    && `./images/${p.id}${themed && rain.includes(p.id) ? '-home' : ''}.webp`)
  if (image) return `<span class="art ${p.type}"><img loading="lazy" src="${escapeText(image)}" alt=""></span>`
  if (p.type === 'app' || p.type === 'extension') return logo(p)
  const label = p.type === 'game' ? p.platforms[0] : p.category
  return `<span class="art cover ${p.type}" aria-hidden="true">
    <span><small>${escapeText(label || types[p.type])}</small>${escapeText(p.title)}</span>
  </span>`
}

function details(p) {
  const { price, douban, metacritic } = p
  const link = { app: '软件链接', extension: '扩展链接', series: '视频链接', movie: '视频链接' }
  $('article').innerHTML = p.type === 'website' ? websiteDetails(p) : `
    ${artwork(p, false)}
    <div class="body">
      <h2 id="title">${escapeText(p.title)}</h2>
      <div class="meta">${escapeText(join([types[p.type], metadata(p), p.pricing, p.edition,
        p.directors?.join('、'), p.type === 'series' && p.year, p.brand,
        p.bestPlayers && '推荐 ' + p.bestPlayers.join('、') + ' 人', ...(p.genres || []),
        ['app','book'].includes(p.type) && p.category]))}</div>
      ${metacritic ? `<p class="score"><a href="${escapeText(metacritic.url)}" target="_blank" rel="noopener noreferrer">Metacritic · Switch ${metacritic.score ? metacritic.score + '/100' : '暂无媒体评分'} ↗</a>
        <small>${metacritic.url.includes('wikipedia.org') ? '维基百科' : 'Deku Deals'} 转引 · ${metacritic.checkedAt}</small></p>` : ''}
      <p>${escapeText(p.reason)}</p>
      ${p.notes ? `<p>${escapeText(p.notes)}</p>` : ''}
      ${p.history ? `<p class="meta">原文记录 · ${escapeText(p.history)}</p>` : ''}
      ${douban?.url ? `<p><a href="${douban.url}" target="_blank" rel="noopener">豆瓣${douban.score ? ' ' + douban.score + ' 分' : ''} ↗</a>
        <small>${douban.checkedAt || ''}</small></p>` : ''}
      ${price ? `<p><a href="${price.sourceUrl}" target="_blank" rel="noopener">${price.variant}参考价
        ${price.currency} ${price.amount}${price.period ? '/' + price.period : ''} ↗</a> · ${price.checkedAt}</p>` : ''}
      ${p.source ? `<a href="${escapeText(p.source)}" target="_blank" rel="noopener">${p.type === 'book' && p.title !== 'Web 实战' ? '读书笔记' : '查看原文'} ↗</a>` : ''}
      ${p.type === 'app' && !p.source ? `<span class="meta">摘自${escapeText(p.origin || '软件推荐草稿')}</span>` : ''}
      ${p.linkStatus ? `<span class="meta">${escapeText(p.linkStatus)}</span>` : ''}
      ${p.url ? `<a href="${escapeText(p.url)}" target="_blank" rel="noopener noreferrer">${p.linkLabel || link[p.type] || '访问官网'} ↗</a>` : ''}
      ${dates(p)}
      ${relatedLinks(p)}
      ${p.linkCheckedAt ? `<small class="checked">链接检查 · ${p.linkCheckedAt}</small>` : ''}
      ${p.imageSource && p.imageSource !== p.url && p.imageSource !== douban?.url && p.imageSource !== metacritic?.url
        ? `<a class="credit" href="${escapeText(p.imageSource)}" target="_blank" rel="noopener noreferrer">${p.imageNote || '图片来源'} ↗</a>` : ''}
    </div>`
  modal.showModal()
  modal.scrollTop = 0
}

function closeTags() {
  tagList.hidden = true
  tags.setAttribute('aria-expanded', 'false')
  tags.removeAttribute('aria-activedescendant')
  tags.value = selectedTag
}

function highlightTag(option) {
  tagList.querySelector('.active')?.classList.remove('active')
  if (!option) return tags.removeAttribute('aria-activedescendant')
  option.classList.add('active')
  tags.setAttribute('aria-activedescendant', option.id)
  option.scrollIntoView({ block: 'nearest' })
}

function showTags() {
  const query = tags.value.trim().toLowerCase()
  const matches = query ? tagNames.filter(name => name.toLowerCase().includes(query)) : ['', ...tagNames]
  tagList.innerHTML = matches.map((name, i) =>
    `<div role="option" id="tag-${i}" aria-selected="${name === selectedTag}" data-name="${escapeText(name)}">${escapeText(name || '全部标签')}</div>`
  ).join('') || '<div role="status">没有匹配的标签</div>'
  tagList.hidden = false
  tags.setAttribute('aria-expanded', 'true')
  tagList.scrollTop = 0
  highlightTag(tagList.querySelector('[aria-selected=true]') || tagList.querySelector('[role=option]'))
}

function chooseTag(option) {
  if (!option) return
  selectedTag = option.dataset.name
  tags.blur()
  render()
}

tags.onfocus = () => {
  tags.value = ''
  tags.placeholder = '搜索标签'
  showTags()
}
tags.onblur = () => {
  tags.placeholder = '全部标签'
  closeTags()
}
tags.oninput = showTags
tagList.onmousedown = e => e.preventDefault()
tagList.onclick = e => chooseTag(e.target.closest('[role=option]'))
tags.onkeydown = e => {
  if (e.isComposing) return
  const active = tagList.querySelector('.active')
  if (e.key === 'Escape') tags.blur()
  if (e.key === 'Enter') chooseTag(active)
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    if (active) highlightTag((e.key === 'ArrowDown' ? active.nextElementSibling : active.previousElementSibling) || active)
  }
}

function byDate(a, b, oldest = false) {
  if (!a.addedAt || !b.addedAt) return Number(!!b.addedAt) - Number(!!a.addedAt)
  const order = a.addedAt.localeCompare(b.addedAt)
  return oldest ? order : -order
}

const latest = $('#latest')
const recentCards = picks.filter(p => p.addedAt).sort(byDate).slice(0, 8)
  .map(p => compactCard(p, join([types[p.type], p.category]))).join('')

function render() {
  const query = search.value.trim().toLowerCase()
  const home = page === 'home' && !query
  const themed = page === 'rain' || home
  const field = { website: 'category', app: 'platforms', game: 'category', book: 'category', toy: 'category', extension: 'category', boardgame: 'players' }[page]
  let items = picks.filter(p => !Object.hasOwn(types, page) || p.type === page)
  const options = !items.length ? [] : field === 'players' ? [1,2,3,4,5,6].map(n => n + ' 人')
    : field ? [...new Set(items.flatMap(p => p[field]))] : []
  category.hidden = $('#tag-picker').hidden = !field || field === 'players'
  if (!category.hidden) {
    category.replaceChildren(new Option(page === 'app' ? '全部平台' : '全部分类', ''), ...options.map(name => new Option(name, name)))
    category.value = filter
  }
  $('#filters').innerHTML = options.length && category.hidden ? ['', ...options].map(value =>
    `<button aria-pressed="${value === filter}" data-value="${value}">${value || '不限'}</button>`).join('') : ''

  if (themed) {
    items = (home ? featured : rain).map(id => picks.find(p => p.id === id))
  }
  if (filter) {
    const n = parseInt(filter, 10)
    items = items.filter(p => field === 'players' ? p.players.min <= n && n <= p.players.max
      : [p[field]].flat().includes(filter))
  }
  if (!category.hidden) {
    tagNames = [...new Set(items.flatMap(p => p.tags || []))].sort((a,b) => a.localeCompare(b,'zh-CN'))
    closeTags()
    if (selectedTag) items = items.filter(p => p.tags?.includes(selectedTag))
  }
  if (query) items = items.filter(p =>
    [p.title, types[p.type], p.category, p.reason, p.aliases, p.tags, p.authors, p.directors,
      p.platforms, p.genres, p.modes, p.notes, p.siteTitle, p.description, p.url, p.caption].flat().join(' ').toLowerCase().includes(query))
  if (!themed) items.sort(sort.value === 'name' ? (a,b) => a.title.localeCompare(b.title, 'zh-CN') : (a,b) => byDate(a, b, sort.value === 'oldest'))
  latest.hidden = !home
  $('#latest .grid').innerHTML = home ? recentCards : ''

  $('main').classList.toggle('home', home)
  $('.hero').hidden = !home
  $('#more').hidden = !themed
  sort.hidden = themed
  $('.bar h2').textContent = home ? '编辑精选' : page === 'rain' ? '下雨天，一个人在家'
    : page === 'home' || page === 'all' ? query ? '搜索结果' : '全部推荐' : types[page]
  $('[role=status]').textContent = home ? '' : items.length + ' 条'
  $('#empty').hidden = !!items.length
  $('#empty').firstChild.textContent = page === 'boardgame' && !query && !filter && !items.length ? '暂未收录桌游。' : '没有匹配的推荐。'
  $('#empty button').hidden = !query && !filter && !selectedTag
  const mixed = page === 'all' || (page === 'home' && query)
  if (mixed) {
    $('#grid').innerHTML = items.map(p => compactCard(p, join([
      types[p.type], p.caption || p.authors?.join('、') || p.category
    ]))).join('')
    return
  }
  $('#grid').innerHTML = items.map(p => !themed && ['website','app','extension'].includes(p.type) ? compactCard(p) : `
    <button class="card" data-id="${p.id}">
      ${artwork(p, themed)}
      <b>${escapeText(p.title)}</b>
      <span class="meta"><em>${types[p.type]}</em> · ${escapeText(metadata(p))}</span>
      <span class="summary">${escapeText(p.reason || p.description || p.siteTitle)}</span>
    </button>`).join('')
}

function navigate() {
  const key = location.hash.slice(1)
  page = Object.hasOwn(nav, key) || key === 'rain' ? key : 'home'
  if (modal.open) modal.close()
  search.value = filter = ''
  selectedTag = ''
  sort.value = 'recent'
  for (const a of document.querySelectorAll('nav a')) {
    a.setAttribute('aria-current', a.hash === '#' + page ? 'page' : 'false')
  }
  render()
  window.scrollTo(0, 0)
}

window.addEventListener('hashchange', navigate)
document.addEventListener('click', e => {
  const link = e.target.closest('a')
  if (link?.hash === '#' + page) navigate()
})
search.oninput = sort.onchange = render
category.onchange = () => {
  filter = category.value
  selectedTag = ''
  render()
}
$('#empty button').onclick = navigate
$('#filters').onclick = e => {
  if (!e.target.matches('button')) return
  filter = e.target.dataset.value
  render()
  $('#filters [aria-pressed=true]').focus({preventScroll:true})
}
$('main').onclick = e => {
  const card = e.target.closest('.card')
  if (card) details(picks.find(p => p.id === card.dataset.id))
}
modal.onclick = e => { if (e.target === modal) modal.close() }
navigate()
