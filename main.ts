import{readFileSync,readdirSync,mkdirSync,writeFileSync}from"fs";
let C={},RF=[],p;
const E=e=>({e:e}),I=v=>v&&v.e,rk=x=>typeof x=="number"?0:typeof x=="string"?1:2,B0=-22091616e5;
const eV=E("#VALUE!"),eD=E("#DIV/0!"),eR=E("#REF!"),eN=E("#NAME?"),eA=E("#N/A"),eU=E("#NUM!");
const rc=r=>[r.charCodeAt(0)-65,+r.slice(1)-1],at=(c,r)=>String.fromCharCode(65+c)+(r+1);
function ex(a,b){const A=rc(a),B=rc(b),o=[],x=Math.min(A[1],B[1]),y=Math.max(A[1],B[1]),u=Math.min(A[0],B[0]),v=Math.max(A[0],B[0]);for(let r=x;r<=y;r++)for(let c=u;c<=v;c++)o.push(at(c,r));return o}
function tk(s){const t=[],R=/\s*(?:(\d+\.?\d*|\.\d+)|("(?:\"\"|[^\"])*")|(\$?\w\$?\d+)|(\w+)|(<>|<=|>=|.))/g;let m;
while(m=R.exec(s)){if(m[1])t.push(["n",+m[1]]);else if(m[2])t.push(["s",m[2].slice(1,-1).replace(/""/g,'"')]);else if(m[3])t.push(["r",m[3].replace(/\$/g,"").toUpperCase()]);else if(m[4]){const w=m[4].toUpperCase();t.push(w=="TRUE"||w=="FALSE"?["b",w=="TRUE"]:["w",w])}else t.push(["o",m[5]])}return t}
const BP={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5,"%":6};
function ps(t){p=0;
function X(m){let l;
if(t[p][0]=="o"&&"-+".includes(t[p][1])){const o=t[p++][1],C=X(6);l=k=>C(v=>un(o,v,k))}
else{const x=t[p++];
if(x[0]=="w"){if(t[p]?.[1]=="("){t[p++];const a=[];while(t[p][1]!=")"){a.push(X(0));if(t[p][1]==",")t[p++]}t[p++];l=k=>cl(x[1],a,k)}else l=k=>k(eN)}
else if(x[0]=="r"){if(t[p]?.[1]==":"){t[p++];const y=t[p++][1],R=ex(x[1],y);RF.push(...R);l=k=>k(eV);l.r=R}else{RF.push(x[1]);l=k=>k(gv(x[1]));l.r=[x[1]]}}
else if(x[1]=="("){l=X(0);t[p++]}
else l=k=>k(x[1])}
while(BP[t[p]?.[1]]>=m){const o=t[p++][1];if(o=="%"){const C=l;l=k=>C(v=>un("%",v,k));continue}const A=l,B=X(BP[o]+1);
l=k=>A(a=>{if(I(a))return k(a);B(b=>{if(I(b))return k(b);k(bo(o,a,b))})})}
return l}
return X(0)}
const NR=/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?%?$/;
function tn(v){if(I(v))throw v;if(v==null)return 0;if(rk(v)==0)return v;if(typeof v=="boolean")return v?1:0;const s=v.trim();if(!NR.test(s))throw eV;return parseFloat(s)/(s.endsWith("%")?100:1)}
function tt(v){if(I(v))throw v;if(v==null)return"";if(typeof v=="boolean")return v?"TRUE":"FALSE";if(typeof v=="string")return v;return""+(+v.toPrecision(15))}
function tb(v){if(I(v))throw v;if(typeof v=="boolean")return v;if(rk(v)==0)return v!==0;if(v==null)return false;const s=v.trim().toLowerCase();return{true:true,false:false}[s]??(()=>{throw eV})()}
function val(f){let o;f(v=>o=v);return o}
const V=f=>{let o;f(v=>o=v);if(I(o))throw o;return o};
const nc=f=>Math.trunc(tn(V(f)));
function un(o,v,k){if(o=="+")return k(v);const x=tn(v);return k(o=="-"?-x||0:isFinite(x/100)?x/100:eU)}
const df=v=>rk(v)==0?0:rk(v)==1?"":false;
function cp(a,b){a??=df(b);b??=df(a);
if(rk(a)!=rk(b))return rk(a)-rk(b);
if(rk(a)==1)a=a.toLowerCase(),b=b.toLowerCase();
return(a>b)-(a<b)}
function bo(o,a,b){if(o=="&")return tt(a)+tt(b);
if("=<>><=>=".includes(o)){const c=cp(a,b);return{"=":c==0,"<>":c!=0,"<":c<0,">":c>0,"<=":c<=0,">=":c>=0}[o]}
const x=tn(a),y=tn(b);
if(o=="/"&&!y)return eD;
if(o=="^"){if(!x&&!y)return eU;if(!x&&y<0)return eD}
const r={"+":x+y,"-":x-y,"*":x*y,"/":x/y,"^":x**y}[o];return isFinite(r)?r:eU}
function gv(r){const c=C[r];if(!c?.f)return c?c.v:null;if("m"in c)return c.m;let o;try{o=V(c.a)}catch(e){o=e}return c.m=o}
function lk(v,rs,ty){const rv=rk(v);let b=-1;
for(let i=0;i<rs.length;i++){const x=gv(rs[i]);if(x===null||I(x)||rk(x)!=rv)continue;const c=cp(v,x);
if(!ty){if(!c)return i;continue}if(ty==1?c<0:c>0)break;b=i}
return b}
function ag(a,md,k){let s=0,c=0,mn=1/0,mx=-1/0,tx="";
const h=(v,rf)=>{if(I(v)){if(md=="COUNT")return;throw v}
if(md=="COUNT"){if(rk(v)==0||!rf&&(rk(v)==2&&v!=null||rk(v)==1&&NR.test(v.trim())))c++;return}
if(md=="CONCAT"){tx+=tt(v);return}
if(rf&&rk(v)!=0)return;
const x=tn(v);s+=x;c++;if(x<mn)mn=x;if(x>mx)mx=x};
for(const n of a){const cs=n.r;
if(cs){for(const r of cs)h(gv(r),1)}else h(val(n),0)}
return k({COUNT:c,CONCAT:tx,AVERAGE:c?isFinite(s/c)?s/c:eU:eD,MIN:c?mn:0,MAX:c?mx:0,SUM:isFinite(s)?s:eU}[md])}
function tb2(n,a,k){const md=n[0],q=md=="V";if(a.length-q<2||a.length-q>3)return k(eV);
const d=a[md=="I"?0:1];if(!d.r)return k(eV);
const R=d.r,A=rc(R[0]),B=rc(R.at(-1)),h=B[1]-A[1]+1,w=B[0]-A[0]+1;
if(md=="I"){const y=nc(a[1]);let r=y,c=1;
if(a.length==3)c=nc(a[2]);else if(h==1&&w>1){r=1;c=y}
if(r<1||c<1)return k(eV);if(r>h||c>w)return k(eR);return k(gv(at(A[0]+c-1,A[1]+r-1)))}
if(md=="M"){const v=V(a[0]);if(v===null)return k(eA);let ty=1;
if(a.length==3)ty=Math.sign(nc(a[2]));
if(h>1&&w>1)return k(eA);const p=lk(v,d.r,ty);return k(p<0?eA:p+1)}
const v=V(a[0]);if(v===null)return k(eA);
const col=nc(a[2]),ap=a.length==4?tb(V(a[3])):true;
if(col<1)return k(eV);if(col>w)return k(eR);const p=lk(v,d.r.filter((_,i)=>i%w==0),ap?1:0);if(p<0)return k(eA);return k(gv(at(A[0]+col-1,A[1]+p)))}
function cl(n,a,k){
if(["SUM","AVERAGE","MIN","MAX","COUNT","CONCAT"].includes(n))return ag(a,n,k);
if(n=="IF"){if(a.length<2||a.length>3)return k(eV);const b=tb(V(a[0]));if(b)return a[1](k);return a[2]?a[2](k):k(false)}
if(n[0]=="V"||n=="INDEX"||n=="MATCH")return tb2(n,a,k);
if(n[0]=="L"||n=="RIGHT"){if(a.length<1||a.length>2||n=="LEN"&&a.length!=1)return k(eV);const t=tt(V(a[0]));if(n=="LEN")return k(t.length);const d=m=>k(m<0?eV:n=="LEFT"?t.slice(0,m):m?t.slice(-m):"");if(a.length==1)return d(1);return d(nc(a[1]))}
if(n=="DATE"){if(a.length!=3)return k(eV);const[y,m,d]=a.map(nc);if(y<1900||y>9999)return k(eU);const s=Math.round((Date.UTC(y,m-1,d)-B0)/864e5);if(!isFinite(s)||s<61||s>2958465)return k(eU);return k(s)}
if(n[0]=="Y"||n=="MONTH"||n=="DAY"){if(a.length!=1)return k(eV);const s=Math.floor(tn(V(a[0])));if(s<61||s>2958465)return k(eU);const d=new Date(B0+s*864e5);return k({YEAR:d.getUTCFullYear(),MONTH:d.getUTCMonth()+1,DAY:d.getUTCDate()}[n])}
return k(eN)}
const{MAKEFUN_INPUT_DIR:IN="/input",MAKEFUN_OUTPUT_DIR:OU="/output"}=process.env;
const fm=v=>v==null?"0":I(v)?v.e:rk(v)==0?v+"":rk(v)==2?v?"TRUE":"FALSE":JSON.stringify(v);
for(const id of readdirSync(IN)){let ls;try{ls=readFileSync(IN+"/"+id+"/workbook.txt","utf8").split("\n")}catch{continue}ls.pop();
C={};const od=[];
for(const ln of ls){const[r,ct]=ln.split("\t");
if(ct[0]=="="){RF=[];const a=ps(tk(ct.slice(1)));C[r]={f:1,a,rf:RF};od.push(r)}
else C[r]={v:ct[0]=="'"?ct.slice(1):ct=="TRUE"?true:ct=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct}}
for(const r in C){const c=C[r];if(!c.f)continue;const s=[r],q=[r];
while(q.length){const x=q.pop();for(const y of C[x].rf){if(y==r){c.m=E("#CIRC!");q.length=0;break}const d=C[y];if(!d||!d.f||s.includes(y))continue;s.push(y);q.push(y)}}}
const O=OU+"/"+id;mkdirSync(O,{recursive:true});writeFileSync(O+"/values.txt",od.map(r=>r+"\t"+fm(gv(r))+"\n").join(""))}
