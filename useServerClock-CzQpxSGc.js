import{x as p,p as v}from"./index-CFHY3r6s.js";import{r}from"./react-lmePvZYK.js";/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d=p("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);function I(){const[e,c]=r.useState(null),[o,f]=r.useState(new Date);return r.useEffect(()=>{let t=!0;const n=async()=>{const l=performance.now(),{data:s,error:u}=await v.rpc("server_time"),a=performance.now();if(!t||u||!s)return;const m=new Date(s).getTime()+(a-l)/2;c(m-(performance.timeOrigin+a))};n();const i=setInterval(n,6e4);return()=>{t=!1,clearInterval(i)}},[]),r.useEffect(()=>{const t=setInterval(()=>{e!=null&&f(new Date(performance.timeOrigin+performance.now()+e))},500);return()=>clearInterval(t)},[e]),{now:o,synced:e!=null}}export{d as C,I as u};
