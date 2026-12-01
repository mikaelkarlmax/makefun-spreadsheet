import{readdirSync as R,readFileSync as F,writeFileSync as W,mkdirSync as M}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=i=>({e:'#'+'DIV/0! VALUE! REF! NAME? N/A NUM! CIRC!'.split(' ')[i]}),e=v=>v&&typeof v=='object';
const Z=i=>String.fromCharCode(65+i),A=k=>[k.charCodeAt(0)-65,+k.slice(1)],DB=Date.UTC(1899,11,30);
const nn=v=>typeof v=='number',ns=v=>typeof v=='string';
const RG=(a,b)=>{let[c1,r1]=A(a),[c2,r2]=A(b);return[Math.min(r1,r2),Math.min(c1,c2),Math.max(r1,r2),Math.max(c1,c2)]};
function G(n){if(n[0]=='r'){let a=A(n[1]);return{ks:[n[1]],w:1,h:1,r:a[1],c:a[0]}}
 let[a,b,c,d]=n[1],ks=[];for(let r=a;r<=c;r++)for(let q=b;q<=d;q++)ks.push(Z(q)+r);return{ks,w:d-b+1,h:c-a+1,r:a,c:b}}
function TK(s){let t=[],m,r=/\s+|(\d+\.?\d*)|"((?:[^"]|"")*)"|(\$?[a-z]\$?\d+(?::\$?[a-z]\$?\d+)?)|([a-z][a-z0-9_]*)|(<=|>=|<>|[<>=&+*/^%(),-])/gi;
 while(m=r.exec(s)){let g=m.slice(1).findIndex(x=>x!=null);
  if(g==0)t.push(['n',+m[1]]);else if(g==1)t.push(['s',m[2].replace(/""/g,'"')]);else if(g==2){let p=m[3].toUpperCase().replace(/\$/g,'').split(':');t.push(p[1]?['g',RG(p[0],p[1])]:['r',p[0]])}else if(g==3)t.push(['w',m[4].toUpperCase()]);else t.push(['o',m[5]])}return t}
let Q,j;
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function E2(m){let l=U2(),t;while(t=Q[j]){let p=PR[t[1]];if(!(p>=m))break;j++;l=['x',t[1],l,E2(p+1)]}return l}
function U2(){let t=Q[j];if(t?.[0]=='o'&&'-+'.includes(t[1])){j++;return['u',t[1],U2()]}let v=AT();while(Q[j]?.[1]=='%'){j++;v=['u','%',v]}return v}
function AT(){let t=Q[j++];
 if(t[0]=='o'){let v=E2(1);j++;return v}
 if(t[0]=='w'){if(t[1]=='TRUE'||t[1]=='FALSE')return['b',t[1]=='TRUE'];
  if(Q[j]?.[1]=='('){j++;let a=[];while(Q[j][1]!==')'){a.push(E2(1));if(Q[j][1]==',')j++}j++;return['f',t[1],a]}
  return['e']}
 return t}
function N(v){if(e(v))return v;if(v==null)return 0;if(nn(v))return v;if(typeof v=='boolean')return +v;let s=v.trim();if(/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?\s*%?$/i.test(s))return s.slice(-1)=='%'?+s.slice(0,-1)/100:+s;return E(1)}
function T(v){if(e(v))return v;if(v==null)return'';if(ns(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)}
function U(v){if(e(v))return v;if(v==null)return false;if(typeof v=='boolean')return v;if(nn(v))return v!=0;let l=v.toLowerCase();return{true:1,false:0}[l]??E(1)}
function K(a,b){if(nn(a))return a<b?-1:a>b?1:0;if(ns(a))return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return(a?1:0)-(b?1:0)}
function V(a,b,o){if(a==null)a=nn(b)?0:ns(b)?'':false;if(b==null)b=nn(a)?0:ns(a)?'':false;
 let d=(nn(a)?0:ns(a)?1:2)-(nn(b)?0:ns(b)?1:2),c=d||K(a,b);
 return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
function X(n){let o=n[1],l=Y(n[2]);if(e(l))return l;let r=Y(n[3]);if(e(r))return r;
 if(o=='&')return T(l)+T(r);
 if('+-*/^'.indexOf(o)<0)return V(l,r,o);
 let x=N(l);if(e(x))return x;let y=N(r);if(e(y))return y;
 if(o=='/'){if(!y)return E(0)}else if(o=='^'){if(!x&&!y)return E(5);if(!x&&y<0)return E(0)}
 let z=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?x/y:Math.pow(x,y);
 return isFinite(z)?z:E(5)}
function Y(n){let t=n[0];
 if('nsb'.includes(t))return n[1];
 if(t=='e')return E(3);
 if(t=='r')return D(n[1]);
 if(t=='g')return E(1);
 if(t=='u'){if(n[1]=='+')return Y(n[2]);let x=N(Y(n[2]));if(e(x))return x;return n[1]=='%'?x/100:x?-x:0}
 return t=='x'?X(n):H(n)}
function SC(a,m){let s=0,c=0,u=1/0,w=-1/0,o='';
 const AD=x=>{s+=x;c++;u=x<u?x:u;w=x>w?x:w};
 for(let q of a){let f='rg'.includes(q[0]),vs=f?G(q).ks.map(D):[Y(q)];
  for(let v of vs){if(e(v)){if(m==4)continue;return v}
   if(m==5){o+=T(v);continue}
   if(f){if(nn(v)){if(m<4)AD(v);else c++}}
   else if(m<4){let x=N(v);if(e(x))return x;AD(x)}
   else if(nn(v)||typeof v=='boolean'||ns(v)&&!e(N(v)))c++}}
 if(m==5)return o;
 if(!isFinite(s))return E(5);
 return m==0?s:m==1?c?s/c:E(0):m==2?c?u:0:m==3?c?w:0:c}
function LK(v,l,t){let b=-1,tv=typeof v;
 for(let i=0;i<l.length;i++){let u=l[i];if(u==null||e(u)||typeof u!==tv)continue;let c=K(u,v);
  if(!t){if(!c)return i}else{if(t>0?c>0:c<0)break;b=i}}
 return b}
const TB=t=>'rg'.includes(t[0])?G(t):0;
const IN=x=>{if(e(x))return x;let y=N(x);return e(y)?y:Math.trunc(y)};
const AW=(f,a,b)=>x=>x.length<a||x.length>b?E(1):f(x);
function VL(a){let v=Y(a[0]);if(e(v))return v;if(v==null)return E(4);
 let g=TB(a[1]);if(!g)return E(1);
 let c=IN(Y(a[2]));if(e(c))return c;
 let p=true;if(a.length>3){p=U(Y(a[3]));if(e(p))return p}
 if(c<1)return E(1);if(c>g.w)return E(2);
 let i=LK(v,g.ks.filter((k,q)=>q%g.w==0).map(D),p?1:0);return i<0?E(4):D(Z(g.c+c-1)+(g.r+i))}
function IX(a){let g=TB(a[0]);if(!g)return E(1);
 let r,q;
 if(a.length==2){let x=IN(Y(a[1]));if(e(x))return x;if(g.h==1&&g.w>1){r=1;q=x}else{r=x;q=1}}
 else{r=IN(Y(a[1]));if(e(r))return r;q=IN(Y(a[2]));if(e(q))return q}
 if(r<1||q<1)return E(1);if(r>g.h||q>g.w)return E(2);
 return D(Z(g.c+q-1)+(g.r+r-1))}
function MT(a){let v=Y(a[0]);if(e(v))return v;if(v==null)return E(4);
 let g=TB(a[1]);if(!g)return E(1);
 let y=1;if(a.length>2){let x=IN(Y(a[2]));if(e(x))return x;y=Math.sign(x)}
 if(g.h>1&&g.w>1)return E(4);
 let i=LK(v,g.ks.map(D),y);return i<0?E(4):i+1}
function LR(a,m){let t=Y(a[0]);if(e(t))return t;t=T(t);let n=a.length>1?IN(Y(a[1])):1;if(e(n))return n;
 if(n<0)return E(1);return m?t.slice(Math.max(0,t.length-n)):t.slice(0,n)}
function DT(a){let v=[];for(let i=0;i<3;i++){let x=IN(Y(a[i]));if(e(x))return x;v.push(x)}
 if(v[0]<1900||v[0]>9999)return E(5);let s=(Date.UTC(v[0],v[1]-1,v[2])-DB)/864e5;return s>=61&&s<=2958465?s:E(5)}
function YM(a,n){let x=N(Y(a[0]));if(e(x))return x;let s=Math.floor(x);if(s<61||s>2958465)return E(5);let d=new Date(DB+s*864e5);return d['getUTC'+['FullYear','Month','Date'][n]]()+(n==1)}
const FT={SUM:a=>SC(a,0),AVERAGE:a=>SC(a,1),MIN:a=>SC(a,2),MAX:a=>SC(a,3),COUNT:a=>SC(a,4),CONCAT:a=>SC(a,5),
VLOOKUP:AW(VL,3,4),INDEX:AW(IX,2,3),MATCH:AW(MT,2,3),LEFT:AW(a=>LR(a,0),1,2),RIGHT:AW(a=>LR(a,1),1,2),
IF:AW(a=>{let b=U(Y(a[0]));if(e(b))return b;return b?Y(a[1]):a.length>2?Y(a[2]):false},2,3),
LEN:AW(a=>{let t=Y(a[0]);if(e(t))return t;return T(t).length},1,1),
DATE:AW(DT,3,3),YEAR:AW(a=>YM(a,0),1,1),MONTH:AW(a=>YM(a,1),1,1),DAY:AW(a=>YM(a,2),1,1)};
function H(n){let f=FT[n[1]];return f?f(n[2]):E(3)}
let CS,VS,CI;
function D(k){let c=CS.get(k);return CS.has(k)?Array.isArray(c)?CI.has(k)?E(6):VS.has(k)?VS.get(k):VS.set(k,Y(c)??0).get(k):c:null}
function WK(n,s){if(n[0]=='r')s.add(n[1]);else if(n[0]=='g')for(let k of G(n).ks)s.add(k);else if(n[0]=='f')n[2].forEach(a=>WK(a,s));else if('xu'.includes(n[0])){WK(n[2],s);if(n[0]=='x')WK(n[3],s)}}
for(let id of R(I)){
 let ls=F(I+'/'+id+'/workbook.txt','utf8').split('\n');
 CS=new Map();VS=new Map();CI=new Set();let fm=[];
 for(let l of ls){if(!l)continue;let[rf,ct]=l.split('\t');
  if(ct[0]=='='){Q=TK(ct.slice(1));j=0;CS.set(rf,E2(1));fm.push(rf)}
  else CS.set(rf,ct[0]=="'"?ct.slice(1):{TRUE:true,FALSE:false}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct))}
 let ed=new Map();
 for(let[k,c]of CS)if(Array.isArray(c)){let s=new Set();WK(c,s);ed.set(k,s)}
 const cy=k=>{let s=new Set([k]),q=[k];while(q.length){let n=q.pop();for(let m of ed.get(n)||[]){if(m==k)return 1;if(!s.has(m)){s.add(m);q.push(m)}}}return 0};
 for(let k of ed.keys())if(cy(k))CI.add(k);
 let o='';for(let rf of fm){let v=D(rf);o+=rf+'\t'+(e(v)?v.e:v==null?0:v===true?'TRUE':v===false?'FALSE':ns(v)?JSON.stringify(v):v)+'\n'}
 M(O+'/'+id,{recursive:true});W(O+'/'+id+'/values.txt',o)}
