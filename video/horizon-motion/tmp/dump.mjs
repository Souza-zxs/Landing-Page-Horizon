import {build} from "esbuild";
import fs from "fs";
fs.writeFileSync("tmp/stub.js","const h=new Proxy({}, {get:()=>()=>null});export const Users=1,Radar=1,MessagesSquare=1,FileText=1,MessageCircle=1,PhoneCall=1,Stethoscope=1,Handshake=1,LayoutDashboard=1,ChartColumn=1;");
await build({entryPoints:["../../src/data/solucoes.ts"],bundle:true,format:"esm",outfile:"tmp/sol.mjs",alias:{"lucide-react":"./tmp/stub.js"},logLevel:"error"});
const m=await import("./sol.mjs");
const out={categorias:m.CATEGORIAS,fluxo:m.FLUXO_HORIZON,solucoes:m.SOLUCOES.map(({icone,...r})=>r)};
fs.writeFileSync("src/solucoes.json",JSON.stringify(out,null,1));
console.log(out.solucoes.length, out.solucoes[0].comoFunciona.length);
