import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
let m,n;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},A={e:'#N/A'},U={e:'#NUM!'},M={e:'#NAME?'},G={e:'#CIRC!'},TF={TRUE:true,FALSE:false};
const isE=v=>v&&v.e;
function th(e){throw e}
function parse(src){let ts=[];TK.lastIndex=0;while(m=TK.exec(src))ts.push(m);let i=0;const op=v=>ts[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(o.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,n()];return a};
const prim=()=>{const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q]=t[3].replaceAll('$','').split(':').map(at);return q?['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]]:['r',p[0],p[1]]}
if(t[4]){const w=t[4].toUpperCase(),a=[];if(!op('('))return['l',TF[w]??['m',w]];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
const e=cmp();i++;return e};
const pc=()=>{let a=op('-')||op('+')?['u',ts[i++][5],pc()]:prim();for(;op('%');i++)a=['p',0,a];return a};
const cmp=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']].reduce(bin,pc);
return cmp()}
const EP2=-2209161600000;
const NT=/^\s*([+-]?[\d.eE+-]+)\s*(%?)\s*$/;
const fin=x=>isFinite(x)?x:th(U);
const toN=v=>typeof v==='number'||typeof v==='boolean'?+v:v==null?0:isE(v)?th(v):(m=NT.exec(v))&&(n=+m[1])===n?m[2]?n/100:n:th(V);
const toT=v=>typeof v==='string'?v:v==null?'':isE(v)?th(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const toB=v=>typeof v==='number'||typeof v==='boolean'?!!v:isE(v)?th(v):v==null?false:TF[v.toUpperCase()]??th(V);
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const df=v=>[0,'',false][rk(v)];
const ord=(a,b)=>{a=a??df(b);b=b??df(a);const x=rk(a),y=rk(b);if(x!==y)return x-y;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||isE(x)||rk(x)-rk(v))continue;const o=ord(x,v);if(!t){if(!o)return k}else if(o*t<=0)f=k;else break}return f};
const cnt=(a,l,h)=>a.length>=l&&a.length<=h;
function wb(text){const C={},L=[];
for(const l of text.split('\n')){if(!l)continue;const[ref,s]=l.split('\t'),[c,r]=at(ref),x={c,r};
if(s[0]==='='){x.a=parse(s.slice(1));L.push([ref,c,r])}else x.v=s[0]==="'"?s.slice(1):TF[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
C[r*32+c]=x}
const Fs=Object.values(C).filter(x=>x.a);
const nm=(n,S,Q)=>{if(!n)return;const k=n[0],c=n[2];if(k==='r')S.push(n);else if(k==='g')Q.push(n[1]);else for(const a of k==='f'?c:[c,n[3]])nm(a,S,Q)};
for(const f of Fs){const S=[],Q=[];nm(f.a,S,Q);const o=new Set();
for(const s of S){const g=C[s[2]*32+s[1]];g&&g.a&&o.add(g)}
for(const q of Q)for(const g of Fs)!(g.c<q[0]|g.c>q[2]|g.r<q[1]|g.r>q[3])&&o.add(g);
f.d=o}
const circ=new Set();
for(const f of Fs){const S=new Set([f]),Q=[...f.d];let h=0;while(Q.length){const v=Q.pop();if(v===f){h=1;break}if(S.has(v))continue;S.add(v);Q.push(...v.d)}if(h)circ.add(f)}
const get=(c,r)=>{const x=C[r*32+c];if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return G;if(x.v==null)try{x.v=ev(x.a)??0}catch(e){x.v=e}return x.v};
const N=a=>Math.trunc(toN(ev(a)));
const rc=n=>n[0]==='g'?n[1]:n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const all=([a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(get(x,r));return o};
const nums=a=>{const o=[];let v;for(const n of a){const q=rc(n);if(q)for(v of all(q)){if(isE(v))throw v;typeof v==='number'&&o.push(v)}else o.push(toN(ev(n)))}return o};
const ag=(a,k)=>{const x=nums(a);if(k<2){const s=x.reduce((p,y)=>p+y,0);return k?x.length?fin(s/x.length):D:fin(s)}return x.reduce((m,y)=>k===2?(y<m?y:m):(y>m?y:m),x.length?x[0]:0)};
const F={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)for(const v of all(q))n+=typeof v==='number';else{let v;try{v=ev(x)}catch(e){v=V}n+=typeof v==='string'?(m=NT.exec(v))&&+m[1]===+m[1]?1:0:+(v!=null&&!isE(v))}}return n},
IF:a=>{if(!cnt(a,2,3))return V;const c=toB(ev(a[0]));return c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(!cnt(a,3,4))return V;const v=ev(a[0]);if(isE(v))throw v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const c=N(a[2]);const p=a[3]?toB(ev(a[3])):1;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=look(v,all([q[0],q[1],q[0],q[3]]),+p);return k<0?A:get(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!cnt(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=N(a[1]);let c=1;if(a[2]){c=N(a[2])}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1|c<1)return V;if(r>q[3]-q[1]+1|c>q[2]-q[0]+1)return R;return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!cnt(a,2,3))return V;const v=ev(a[0]);if(isE(v))throw v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a[2]){t=N(a[2]);t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=look(v,all(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?all(q):[ev(x)])s+=toT(v)}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(!cnt(a,1,1))return V;return toT(ev(a[0])).length},
DATE:a=>{if(!cnt(a,3,3))return V;const p=a.map(N);const s=(Date.UTC(p[0],p[1]-1,p[2])-EP2)/864e5;return p[0]<1900|p[0]>9999|s!==s|s<61|s>2958465?U:s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function side(a,l){if(!cnt(a,1,2))return V;const t=toT(ev(a[0]));const n=a[1]?N(a[1]):1;if(n<0)return V;return l?t.slice(0,n):t.slice(t.length-n)}
function part(a,k){if(!cnt(a,1,1))return V;const v=toN(ev(a[0]));const n=Math.floor(v);if(n<61|n>2958465)return U;const t=new Date(EP2+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
function ev(n){const k=n[0];
if(k==='l')return n[1];
if(k==='r')return get(n[1],n[2]);
if(k==='g')return V;
if(k==='m')return M;
if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;return-toN(v)||0}
if(k==='p')return toN(ev(n[2]))/100;
if(k==='f'){const f=F[n[1]];return f?f(n[2]):M}
return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(op,a,b){
if(op==='&')return toT(a)+toT(b);
if(/^[=<>]/.test(op)){if(isE(a))throw a;if(isE(b))throw b;const o=ord(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=toN(a),y=toN(b);
return op==='+'?fin(x+y):op==='-'?fin(x-y):op==='*'?fin(x*y):op==='/'?y===0?D:fin(x/y):x===0&&y===0?U:x===0&&y<0?D:fin(x**y)}
const fmt=v=>isE(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+(v||0);
return L.map(([f,c,r])=>f+'\t'+fmt(get(c,r))+'\n').join('')}
for(const id of readdirSync(I)){const p=O+'/'+id;mkdirSync(p,{recursive:true});writeFileSync(p+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
