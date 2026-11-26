// Turns the built dist/index.html into the page that's published for review: the review host adds
// its own document skeleton, so only the title, the styles, the script and the root are kept. The
// bundled code itself contains "<head>" and "<body>", so the document's own tags are found by position:
// the first <head>, and the last </head>, <body> and </body>.
import { readFileSync, writeFileSync } from 'node:fs'

const html = readFileSync('dist/index.html', 'utf8')
const headStart = html.indexOf('<head>') + '<head>'.length
const headEnd = html.lastIndexOf('</head>')
const bodyStart = html.lastIndexOf('<body>') + '<body>'.length
const bodyEnd = html.lastIndexOf('</body>')
const title = html.match(/<title>.*?<\/title>/)[0]
const head = html
  .slice(headStart, headEnd)
  .replace(/<meta charset[^>]*>|<meta name="viewport"[^>]*>|<title>.*?<\/title>/g, '')
const body = html.slice(bodyStart, bodyEnd)
// A bundled library writes U+FFFD literally, inside its own strings; the escape means the same in JS.
const page = `${title}\n<meta name="claude:viewport-fit-sides" content="cover">\n${head}${body}`.replaceAll('�', '\\uFFFD')
writeFileSync('dist/page.html', page)
