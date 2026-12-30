import Hexo from 'hexo'
import {cpSync,writeFileSync,readFileSync,statSync,readdirSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import './assets.mjs'
const hexo = new Hexo(process.cwd(),{silent:true})
await hexo.init()
try{
 await hexo.call('clean')
 await hexo.call('generate',{force:true})
}finally{await hexo.exit()}
cpSync('static','dist',{recursive:true,filter:file=>!file.endsWith('_headers')})
writeFileSync('dist/.nojekyll','')
const files=readdirSync('dist',{recursive:true}).filter(f=>statSync('dist/'+f).isFile())
let bytes=0
for(const f of files){
 const size=statSync('dist/'+f).size
 assert(size<100*1024**2,f)
 bytes+=size
 if(f.endsWith('index.html')){
 const html=readFileSync('dist/'+f,'utf8')
 const url='https://kfkssq.github.io/'+f.replaceAll('\\','/').slice(0,-10)
 assert(html.includes('rel="canonical" href="'+url+'"'),url)
 assert(readFileSync('dist/sitemap.xml','utf8').includes('<loc>'+url+'</loc>'),url)
 assert(html.includes('content="'+(process.env.PAGES_BUILD==='1'?'index,follow,max-image-preview:large':'noindex,follow')+'"'),url)
 }
}
for(const path of ['index.html','articles/my-first-game/index.html','404.html','works/tmode/archive/index.html','bundle/skills.js'])assert(existsSync('dist/'+path),path)
console.log(files.length,'files,',bytes,'bytes')
assert(bytes<1000000000,'GitHub Pages size limit')
if(bytes>900000000)console.warn('Less than 100 MB remaining on GitHub Pages')
