import { websites } from './websites.js'
import { collection } from './collection.js'

export const types = {
  website: '网站', app: '软件', extension: '扩展', game: '游戏', boardgame: '桌游',
  series: '剧集', movie: '电影', book: '书籍', toy: '玩具'
}

export const picks = [...collection, ...websites]
export const rain = ['rainy', 'stardew', 'series-e4b722bc66d7', 'book-b6096daf8819']
export const featured = [...rain, 'toy-38136fa5f9f6', 'obsidian', 'toy-1852dc5e1865', 'movie-eb0d04606413']
