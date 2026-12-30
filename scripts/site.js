const {buildSync}=require('esbuild')
const fs=require('node:fs')
const path=require('node:path')
const root=hexo.base_dir
const modules=['overview','attributes','skills','combat','project','archive']
const compile=options=>buildSync({absWorkingDir:root,bundle:true,write:false,...options}).outputFiles[0].contents
const js=contents=>compile({stdin:{contents,resolveDir:root},format:'esm',target:'es2020',minify:true})
const css=files=>compile({stdin:{contents:files.map(f=>'@import "./src/styles/'+f+'.css";').join('\n'),resolveDir:root,loader:'css'},minify:true})
hexo.extend.helper.register('publishing',()=>process.env.PAGES_BUILD==='1')
hexo.extend.generator.register('portfolio',function(locals){
 const cache=path.join(root,'.cache/portfolio.cjs')
 fs.mkdirSync(path.dirname(cache),{recursive:true})
 const parts=modules.map(m=>'import {html as '+m+'} from "./src/features/tmode/'+m+'.js"')
 fs.writeFileSync(cache,compile({stdin:{resolveDir:root,contents:parts.join('\n')+'\nexport {title,chapters} from "./src/data/site.ts";export const bodies=['+modules.join(',')+']'},platform:'node',format:'cjs'}))
 delete require.cache[cache]
 const {title,chapters,bodies}=require(cache)
 const routes=[]
 const asset=(name,buf)=>routes.push({path:'bundle/'+name,data:Buffer.from(buf)})
 asset('home.css',css(['home']))
 asset('reading.css',css(['layout','edition','reading249']))
 asset('work.css',css(['layout','edition','systems','skills244','dungeon245','project247','archive248','reading249']))
 const page=(file,layout,data)=>routes.push({path:file,layout,data})
 page('index.html','home',{title:'kfkssq 的作品',kind:'home'})
 page('articles/index.html','articles',{title:'文章（kfkssq）',kind:'articles',entries:locals.posts.sort('-date').toArray()})
 page('404.html','missing',{title:'找不到这个页面（kfkssq）',kind:'missing'})
 const descriptions=require(path.join(root,'src/data/descriptions.json'))
 chapters.forEach((chapter,i)=>{
   const name=modules[i]
   asset(name+'.js',js('import {mount} from "./src/features/tmode/'+name+'.js";mount()'))
   page(chapter.path.slice(1)+'index.html','work',{kind:'work',title:chapter.name+' | '+title+'（kfkssq）',description:descriptions[chapter.id],chapters,chapter,next:chapters[(i+1)%chapters.length],markup:bodies[i],module:name})
 })
 const base=hexo.config.url.replace(/\/$/,'')
 const pages=['/','/articles/',...chapters.map(c=>c.path),...locals.posts.toArray().map(p=>'/'+p.path.replace(/index\.html$/,''))]
 routes.push({path:'sitemap.xml',data:'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(p=>'<url><loc>'+base+p.replaceAll('&','&amp;')+'</loc></url>').join('')+'</urlset>'})
 routes.push({path:'robots.txt',data:process.env.PAGES_BUILD==='1'?'User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n':'User-agent: *\nDisallow: /\n'})
 return routes
})
