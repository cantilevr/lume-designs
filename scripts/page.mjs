// Turns the built dist/index.html into the page that's published for review: the review host adds
// its own document skeleton, so only the title, the styles, the script and the root are kept.
import { readFileSync, writeFileSync } from 'node:fs'

const html = readFileSync('dist/index.html', 'utf8')
const title = html.match(/<title>.*?<\/title>/)[0]
const head = html
  .match(/<head>([\s\S]*)<\/head>/)[1]
  .replace(/<meta charset[^>]*>|<meta name="viewport"[^>]*>|<title>.*?<\/title>/g, '')
const body = html.match(/<body>([\s\S]*)<\/body>/)[1]
writeFileSync('dist/page.html', `${title}\n<meta name="claude:viewport-fit-sides" content="cover">\n${head}${body}`)
