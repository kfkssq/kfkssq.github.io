import sirv from 'sirv'
import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
export async function preview({server:{port}}){
 const serve=sirv('dist',{dev:true,extensions:['html']})
 const app=createServer((req,res)=>{
 req.url=req.url.replace(/\/(?=\?|$)/,'/index.html')
 serve(req,res,()=>{
 res.writeHead(404,{'Content-Type':'text/html;charset=utf-8'})
 res.end(readFileSync('dist/404.html'))
 })})
 await new Promise((ok,fail)=>app.once('error',fail).listen(port,'127.0.0.1',ok))
 return {port,stop:()=>app.close()}
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
 await preview({server:{port:4000}})
 console.log('http://127.0.0.1:4000/')
}
