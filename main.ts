import{readFileSync,readdirSync,mkdirSync,writeFileSync,existsSync}from"fs";
let C=new Map(),RF=[];
const E=e=>({e:e}),I=v=>v&&typeof v=="object",rk=x=>typeof x=="number"?0:typeof x=="string"?1:2,B0=Date.UTC(1899,11,30);
const eV=E("#VALUE!"),eD=E("#DIV/0!"),eR=E("#REF!"),eN=E("#NAME?"),eA=E("#N/A"),eU=E("#NUM!"),eC=E("#CIRC!");
const rc=r=>[r.charCodeAt(0)-65,+r.slice(1)-1],at=(c,r)=>String.fromCharCode(65+c)+(r+1);
function ex(a,b){const A=rc(a),B=rc(b),o=[],r0=Math.min(A[1],B[1]),r1=Math.max(A[1],B[1]),c0=Math.min(A[0],B[0]),c1=Math.max(A[0],B[0]);for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)o.push(at(c,r));return o}
function tk(s){const t=[],R=/\s*(?:(\d+\.?\d*|\.\d+)|("(?:\"\"|[^\"])*")|(\$?[A-Za-z]\$?\d+)|([A-Za-z]+)|(<>|<=|>=|.))/g;let m;
while(m=R.exec(s)){if(m[1])t.push(["n",+m[1]]);else if(m[2])t.push(["s",m[2].slice(1,-1).replace(/""/g,'"')]);else if(m[3])t.push(["r",m[3].replace(/\$/g,"").toUpperCase()]);else if(m[4]){const w=m[4].toUpperCase();t.push(w=="TRUE"?["b",true]:w=="FALSE"?["b",false]:["w",w])}else t.push(["o",m[5]])}return t}
const BP={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
function ps(t){let p=0;const k=()=>t[p],nx=()=>t[p++];
function X(m){let l;const q=k();
if(q&&q[0]=="o"&&"-+".includes(q[1])){nx();l=["u",q[1],X(6)]}
else{const x=nx();
if(x[0]=="w"){if(k()&&k()[1]=="("){nx();const a=[];while(k()&&k()[1]!=")"){a.push(X(0));if(k()[1]==",")nx()}nx();l=["f",x[1],a]}else l=["N"]}
else if(x[0]=="r"){if(k()&&k()[1]==":"){nx();const y=nx()[1];RF.push(...ex(x[1],y));l=["R",x[1],y]}else{RF.push(x[1]);l=x}}
else if(x[1]=="("){l=X(0);nx()}
else l=x}
while(k()&&k()[1]=="%"){nx();l=["u","%",l]}
while(k()&&k()[0]=="o"&&BP[k()[1]]>=m){const o=nx()[1];l=["o",o,l,X(BP[o]+1)]}
return l}
return X(0)}
const NR=/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?%?$/;
function tn(v){if(typeof v=="number")return v;if(typeof v=="boolean")return v?1:0;if(v==null)return 0;if(I(v))return v;const s=v.trim();if(!NR.test(s))return eV;return parseFloat(s)/(s.slice(-1)=="%"?100:1)}
function tt(v){if(typeof v=="string")return v;if(v===null)return"";if(typeof v=="boolean")return v?"TRUE":"FALSE";if(I(v))return v;return String(+v.toPrecision(15))}
function tb(v){if(typeof v=="boolean")return v;if(typeof v=="number")return v!==0;if(v===null)return false;if(I(v))return v;const s=v.trim().toLowerCase();return s=="true"?true:s=="false"?false:eV}
function nc(v,k,f){const x=tn(v);return I(x)?k(x):f(Math.trunc(x))}
function cp(a,b){
if(a===null)a=rk(b)==0?0:rk(b)==1?"":false;
if(b===null)b=rk(a)==0?0:rk(a)==1?"":false;
const x=rk(a),y=rk(b);
if(x!=y)return x-y;
if(x==1)a=a.toLowerCase(),b=b.toLowerCase();
return(a>b)-(a<b)}
function bo(o,a,b){if(o=="&"){const x=tt(a),y=tt(b);return I(x)?x:I(y)?y:x+y}
if("=<>><=>=".includes(o)){const c=cp(a,b);return o=="="?c==0:o=="<>"?c!=0:o=="<"?c<0:o==">"?c>0:o=="<="?c<=0:c>=0}
const x=tn(a),y=tn(b);if(I(x))return x;if(I(y))return y;
if(o=="/"){if(!y)return eD;const r=x/y;return isFinite(r)?r:eU}
if(o=="^"){if(!x&&!y)return eU;if(!x&&y<0)return eD;const r=Math.pow(x,y);return isNaN(r)||!isFinite(r)?eU:r}
const r={"+":x+y,"-":x-y,"*":x*y}[o];return isFinite(r)?r:eU}
function gv(r){const c=C.get(r);if(!c||!c.f)return c?c.v:null;if("m"in c)return c.m;if(c.cy)return eC;let o;ev(c.a,v=>o=v);c.m=o;return o}
function ev(n,k){const t=n[0];
if("nsb".includes(t))return k(n[1]);
if(t=="N")return k(eN);
if(t=="r")return k(gv(n[1]));
if(t=="R")return k(eV);
if(t=="u")return ev(n[2],v=>{if(I(v))return k(v);if(n[1]=="+")return k(v);const x=tn(v);if(I(x))return k(x);return k(n[1]=="-"?-x||0:isFinite(x/100)?x/100:eU)});
if(t=="o")return ev(n[2],a=>{if(I(a))return k(a);ev(n[3],b=>{if(I(b))return k(b);k(bo(n[1],a,b))})});
return cl(n[1],n[2],k)}
function lk(v,vs,ty){const rv=rk(v);let b=-1;
for(let i=0;i<vs.length;i++){const x=vs[i];if(x===null||I(x)||rk(x)!=rv)continue;const c=cp(v,x);
if(!ty){if(!c)return i;continue}if(ty==1?c<0:c>0)break;b=i}
return b}
function ag(a,md,k){let s=0,c=0,mn=1/0,mx=-1/0,tx="";
const h=(v,rf)=>{if(I(v))return md=="COUNT"?1:v;
if(md=="COUNT"){if(rk(v)==0||!rf&&(rk(v)==2&&v!==null||rk(v)==1&&!I(tn(v))))c++;return 1}
if(md=="CONCAT"){tx+=tt(v);return 1}
if(rf&&rk(v)!=0)return 1;
const x=tn(v);if(I(x))return x;s+=x;c++;if(x<mn)mn=x;if(x>mx)mx=x;return 1};
const st=i=>{if(i>=a.length)return k({COUNT:c,CONCAT:tx,AVERAGE:c?isFinite(s/c)?s/c:eU:eD,MIN:c?mn:0,MAX:c?mx:0,SUM:isFinite(s)?s:eU}[md]);
const n=a[i],cs=n[0]=="r"?[n[1]]:n[0]=="R"?ex(n[1],n[2]):null;
if(cs){for(const r of cs){const e=h(gv(r),1);if(I(e))return k(e)}return st(i+1)}
return ev(n,v=>{const e=h(v,0);if(I(e))return k(e);st(i+1)})};
st(0)}
function evx(as,k,ok){const vs=[];let i=0;const s=()=>{if(i>=as.length)return ok(vs);ev(as[i],v=>{vs.push(v);i++;s()})};s()}
function tb2(a,k,md){const d=a[md=="I"?0:1];if(d[0]!="R"&&d[0]!="r")return k(eV);
const A=rc(d[1]),B=d[0]=="r"?A:rc(d[2]),q=[Math.min(A[1],B[1]),Math.min(A[0],B[0]),Math.max(A[1],B[1]),Math.max(A[0],B[0])],h=q[2]-q[0]+1,w=q[3]-q[1]+1;
const al=(md=="V"?[a[0],a[2],a[3]]:md=="I"?[a[1],a[2]]:[a[0],a[2]]).filter(x=>x);
return evx(al,k,vs=>{
if(md=="I"){const fin=(r,c)=>{if(r<1||c<1)return k(eV);if(r>h||c>w)return k(eR);return k(gv(at(q[1]+c-1,q[0]+r-1)))};
return nc(vs[0],k,R=>{if(vs.length>1)return nc(vs[1],k,W=>fin(R,W));return fin(h==1&&w>1?1:R,h==1&&w>1?R:1)})}
if(md=="M"){const v=vs[0];if(v===null)return k(eA);
const fin=ty=>{if(h>1&&w>1)return k(eA);const rs=d[0]=="r"?[d[1]]:ex(d[1],d[2]);const p=lk(v,rs.map(gv),ty);return k(p<0?eA:p+1)};
if(vs.length>1)return nc(vs[1],k,x=>fin(Math.sign(x)));return fin(1)}
const v=vs[0];if(v===null)return k(eA);
return nc(vs[1],k,col=>{const ap=vs.length>2?tb(vs[2]):true;if(I(ap))return k(ap);
if(col<1)return k(eV);if(col>w)return k(eR);const p=lk(v,ex(at(q[1],q[0]),at(q[1],q[2])).map(gv),ap?1:0);if(p<0)return k(eA);return k(gv(at(q[1]+col-1,q[0]+p)))})})}
function cl(n,a,k){
if(["SUM","AVERAGE","MIN","MAX","COUNT","CONCAT"].includes(n))return ag(a,n,k);
if(n=="IF"){if(a.length<2||a.length>3)return k(eV);return ev(a[0],v=>{const b=tb(v);if(I(b))return k(b);if(b)return ev(a[1],k);return a.length==3?ev(a[2],k):k(false)})}
if(n=="VLOOKUP"){if(a.length<3||a.length>4)return k(eV);return tb2(a,k,"V")}
if(n=="INDEX"){if(a.length<2||a.length>3)return k(eV);return tb2(a,k,"I")}
if(n=="MATCH"){if(a.length<2||a.length>3)return k(eV);return tb2(a,k,"M")}
if(n=="LEFT"||n=="RIGHT"){if(a.length<1||a.length>2)return k(eV);return ev(a[0],v=>{const t=tt(v);if(I(t))return k(t);const d=m=>k(m<0?eV:n=="LEFT"?t.slice(0,m):m?t.slice(-m):"");if(a.length==1)return d(1);return ev(a[1],w=>nc(w,k,x=>d(x)))})}
if(n=="LEN"){if(a.length!=1)return k(eV);return ev(a[0],v=>{const t=tt(v);return k(I(t)?t:t.length)})}
if(n=="DATE"){if(a.length!=3)return k(eV);return evx(a,k,vs=>nc(vs[0],k,y=>nc(vs[1],k,m=>nc(vs[2],k,d=>{if(y<1900||y>9999)return k(eU);const u=Date.UTC(y,m-1,d);if(!isFinite(u))return k(eU);const s=Math.round((u-B0)/864e5);return s<61||s>2958465?k(eU):k(s)}))))}
if(["YEAR","MONTH","DAY"].includes(n)){if(a.length!=1)return k(eV);return ev(a[0],v=>{const x=tn(v);if(I(x))return k(x);const s=Math.floor(x);if(s<61||s>2958465)return k(eU);const d=new Date(B0+s*864e5);return k(n=="YEAR"?d.getUTCFullYear():n=="MONTH"?d.getUTCMonth()+1:d.getUTCDate())})}
return k(eN)}
const IN=process.env.MAKEFUN_INPUT_DIR||"/input",OU=process.env.MAKEFUN_OUTPUT_DIR||"/output";
const fm=v=>v===null?"0":I(v)?v.e:rk(v)==0?""+(v||0):rk(v)==2?v?"TRUE":"FALSE":JSON.stringify(v);
for(const id of readdirSync(IN)){const f=IN+"/"+id+"/workbook.txt";if(!existsSync(f))continue;
C=new Map();
const ls=readFileSync(f,"utf8").split("\n"),od=[];
for(const ln of ls){if(!ln)continue;const[r,ct]=ln.split("\t");
if(ct[0]=="="){RF=[];const a=ps(tk(ct.slice(1)));C.set(r,{f:1,a,rf:RF});od.push(r)}
else C.set(r,{v:ct[0]=="'"?ct.slice(1):ct=="TRUE"?true:ct=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct})}
for(const c of C.values())if(c.f)c.eg=c.rf.filter(x=>C.get(x)?.f);
for(const[r,c]of C){if(!c.f)continue;const s=new Set([r]),q=[r];
while(q.length){const x=q.pop();for(const y of C.get(x).eg||[]){if(y==r){c.cy=1;q.length=0;break}if(!s.has(y)){s.add(y);q.push(y)}}}}
mkdirSync(OU+"/"+id,{recursive:true});writeFileSync(OU+"/"+id+"/values.txt",od.map(r=>r+"\t"+fm(gv(r))).join("\n")+"\n")}
