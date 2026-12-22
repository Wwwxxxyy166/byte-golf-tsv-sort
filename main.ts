// Design notes: stable sort by field two; digit runs compare by stripped
// length then text (any magnitude), other chars by code, prefix first.
import{readFileSync as R,writeFileSync as W,readdirSync as D}from"fs";
let f=D("/input")[0],a=R("/input/"+f,"utf8").split("\n");a.pop();
let n=(c:string)=>c>="0"&&c<="9",k=(r:string)=>r.split("\t")[1];
a.sort((x,y)=>{
 let s=k(x),t=k(y),i=0,j=0;
 while(i<s.length&&j<t.length){
  let c=s[i],d=t[j];
  if(n(c)&&n(d)){
   let p=i,q=j;
   while(i<s.length&&n(s[i]))i++;
   while(j<t.length&&n(t[j]))j++;
   let u=s.slice(p,i).replace(/^0+/,""),v=t.slice(q,j).replace(/^0+/,"");
   if(u.length-v.length)return u.length-v.length;
   if(u!=v)return u<v?-1:1;
  }else{
   if(c!=d)return c<d?-1:1;
   i++;j++;
  }
 }
 return (i<s.length as any)-(j<t.length as any);
});
W("/output/"+f.replace(/\.in$/,".out"),a.join("\n")+"\n");
