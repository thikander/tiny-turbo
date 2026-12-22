if(!process.argv.includes("--force")){ console.log("The sheets now hold the real art. Run with --force to overwrite them with placeholders."); process.exit(0); }
// Draws the placeholder picture sheets of v5: node tools/make-sheets.js
// Each sheet is 512x512, a 4x4 grid of 128 px cells. Better art: see v5/assets/sheets/PROMPT.md.
// WARNING: running this overwrites the three PNG files in v5/assets/sheets.
const fs=require("fs"), zlib=require("zlib"), path=require("path");
const OUT=path.join(__dirname,"../v5/assets/sheets"), S=512, C=128;
let sd=7; const rnd=()=>{ sd=(sd*1664525+1013904223)>>>0; return sd/4294967296; };
const hash=(x,y,k=0)=>{ const v=Math.sin(x*127.1+y*311.7+k*74.7)*43758.5453; return v-Math.floor(v); };
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t), mul=(a,k)=>a.map(v=>v*k);
const CYAN=[0,255,255], MAG=[255,0,255];
let buf, ox, oy;
const px=(x,y,c)=>{ x|=0; y|=0; if(x<0||y<0||x>=C||y>=C) return; const i=((oy+y)*S+ox+x)*3; for(let k=0;k<3;k++) buf[i+k]=Math.max(0,Math.min(255,c[k]))|0; };
const get=(x,y)=>{ const i=((oy+y)*S+ox+x)*3; return [buf[i],buf[i+1],buf[i+2]]; };
const isKey=c=>(c[0]<9&&c[1]>250&&c[2]>250)||(c[0]>250&&c[1]<9&&c[2]>250);
const rect=(x,y,w,h,c,n=0)=>{ for(let j=0;j<h;j++) for(let i=0;i<w;i++) px(x+i,y+j,n?mul(c,1+(hash(x+i,y+j)-0.5)*n):c); };
const frame=(x,y,w,h,c)=>{ rect(x,y,w,1,c); rect(x,y+h-1,w,1,c); rect(x,y,1,h,c); rect(x+w-1,y,1,h,c); };
const ell=(cx,cy,rx,ry,f)=>{ for(let y=Math.floor(cy-ry);y<=cy+ry;y++) for(let x=Math.floor(cx-rx);x<=cx+rx;x++){ const dx=(x-cx)/rx, dy=(y-cy)/ry, d=dx*dx+dy*dy; if(d<=1){ const c=typeof f==="function"?f(dx,dy,d,x,y):f; if(c) px(x,y,c); } } };
const line=(x0,y0,x1,y1,c,w=1)=>{ const n=Math.ceil(Math.hypot(x1-x0,y1-y0)*1.5)||1; for(let i=0;i<=n;i++) rect(Math.round(x0+(x1-x0)*i/n-(w-1)/2),Math.round(y0+(y1-y0)*i/n-(w-1)/2),w,w,c); };
const tn=(x,y,f,k)=>{ const s=C/f, gx=x/s, gy=y/s, x0=Math.floor(gx), y0=Math.floor(gy), u=gx-x0, v=gy-y0, a=u*u*(3-2*u), b=v*v*(3-2*v), h=(i,j)=>hash((i+f)%f,(j+f)%f,k); return (h(x0,y0)*(1-a)+h(x0+1,y0)*a)*(1-b)+(h(x0,y0+1)*(1-a)+h(x0+1,y0+1)*a)*b; };
const fill=f=>{ for(let y=0;y<C;y++) for(let x=0;x<C;x++) px(x,y,f(x,y)); };
const grime=(k=0.25)=>{ for(let y=0;y<C;y++) for(let x=0;x<C;x++){ const c=get(x,y); if(!isKey(c)) px(x,y,mul(c,1-k*Math.pow(tn(x,y,8,3)*0.6+tn(x,y,32,4)*0.4,1.6))); } };
const win=(x,y,w,h,fr,bars=1,sill=true)=>{ rect(x-2,y-2,w+4,h+4,mul(fr,0.55)); rect(x-1,y-1,w+2,h+2,fr); rect(x,y,w,h,CYAN); for(let i=1;i<=bars;i++) rect(x+Math.round(w*i/(bars+1))-1,y,2,h,fr); if(sill){ rect(x-3,y+h+1,w+6,2,mul(fr,1.12)); rect(x-3,y+h+3,w+6,2,[60,56,52]); } };
function sheet(name,cells){ buf=Buffer.alloc(S*S*3); cells.forEach((f,i)=>{ ox=(i%4)*C; oy=(i>>2)*C; f(); });
  const raw=Buffer.alloc(S*(S*3+1)); for(let y=0;y<S;y++) buf.copy(raw,y*(S*3+1)+1,y*S*3,(y+1)*S*3);
  const T=[]; for(let n=0;n<256;n++){ let c=n; for(let k=0;k<8;k++) c=c&1?0xedb88320^(c>>>1):c>>>1; T[n]=c>>>0; }
  const ch=(t,d)=>{ const b=Buffer.concat([Buffer.from(t),d]); let c=~0>>>0; for(const v of b) c=T[(c^v)&255]^(c>>>8); const l=Buffer.alloc(4), e=Buffer.alloc(4); l.writeUInt32BE(d.length); e.writeUInt32BE(~c>>>0); return Buffer.concat([l,b,e]); };
  const h=Buffer.alloc(13); h.writeUInt32BE(S,0); h.writeUInt32BE(S,4); h[8]=8; h[9]=2;
  fs.writeFileSync(path.join(OUT,name),Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch("IHDR",h),ch("IDAT",zlib.deflateSync(raw,{level:9})),ch("IEND",Buffer.alloc(0))])); console.log(name); }

/* ---- sheet 1: walls, roofs and ground ---- */
const floor2=f=>{ f(0); f(64); };
sheet("walls.png",[
 ()=>{ rect(0,0,C,C,[214,204,184],0.05); floor2(y=>{ rect(0,y,C,5,[186,174,152]); rect(0,y+5,C,1,[120,110,96]); for(const x of [9,41,73,105]) win(x,y+17,15,27,[128,92,62],1); rect(28,y+48,72,2,[150,140,122]); for(let x=28;x<100;x+=4) rect(x,y+50,1,9,[96,92,88]); }); for(const x of [0,63,126]) rect(x,0,2,C,[178,166,146]); rect(96,24,14,9,[200,202,204]); rect(98,26,8,5,[120,124,128]); grime(0.3); },
 ()=>{ rect(0,0,C,C,[205,206,204],0.03); floor2(y=>{ for(const x of [4,68]){ rect(x,y+12,56,40,[150,152,156]); rect(x+4,y+14,48,30,[90,94,102]); rect(x+6,y+16,20,28,CYAN); rect(x+29,y+16,20,28,CYAN); rect(x,y+38,56,14,[232,234,234]); for(let i=x+3;i<x+54;i+=5) rect(i,y+41,2,9,[168,174,180]); rect(x,y+52,56,3,[110,112,116]); } rect(0,y+60,C,4,[178,180,180]); rect(61,y,6,60,[188,146,98]); }); grime(0.18); },
 ()=>{ rect(0,0,C,C,[72,86,104]); for(let y=0;y<C;y+=32) for(let x=0;x<C;x+=16){ rect(x+1,y+2,14,20,CYAN); rect(x+1,y+24,14,7,mix([58,74,96],[92,112,138],hash(x,y))); } for(let x=0;x<C;x+=32) rect(x,0,2,C,[150,162,176]); },
 ()=>{ fill((x,y)=>mul([168,162,150],0.86+0.24*tn(x,y,16,9))); floor2(y=>{ rect(0,y,C,3,[132,126,116]); for(const x of [8,50,92]){ win(x,y+16,26,22,[108,112,112],2); rect(x-2,y+12,30,3,[142,136,126]); } rect(37,y+24,9,14,[188,190,188]); rect(39,y+27,5,8,[90,94,98]); }); for(let i=0;i<9;i++){ const x=rnd()*C|0,y=rnd()*90|0; for(let j=0;j<34;j++) if(!isKey(get(x%C,y+j))) px(x,y+j,mul(get(x,y+j),0.72)); } grime(0.42); },
 ()=>{ rect(0,0,C,C,[150,140,126],0.06); rect(0,0,C,26,[178,52,46]); rect(0,24,C,2,[90,28,26]); rect(64,0,64,26,[34,104,150]); for(let i=0;i<7;i++){ rect(8+i*7,8,5,10,[248,232,190]); rect(74+i*6,9,4,8,[240,244,250]); } rect(4,34,56,94,[70,66,62]); for(let y=34;y<128;y+=5) rect(4,y,56,3,[158,162,166]); rect(68,34,56,94,[52,48,46]); rect(71,38,24,60,CYAN); rect(98,38,23,86,CYAN); rect(71,100,24,24,[126,84,52],0.1); for(let i=0;i<4;i++) rect(72+i*6,92,4,6,[[230,120,40],[80,160,70],[220,60,50],[240,200,70]][i]); rect(60,26,8,102,[196,188,172],0.05); grime(0.24); },
 ()=>{ rect(0,0,C,C,[226,228,230]); rect(0,0,C,30,[20,120,96]); rect(0,22,C,4,[250,186,52]); rect(38,6,52,12,[250,250,246]); for(let i=0;i<5;i++) rect(43+i*9,9,6,6,[20,120,96]); for(const x of [4,35,66,97]){ rect(x,36,27,84,[88,96,104]); rect(x+2,38,23,80,CYAN); } for(const x of [38,69]) rect(x+12,76,2,14,[230,230,230]); rect(0,120,C,8,[96,98,102]); },
 ()=>{ fill((x,y)=>mul([238,228,206],0.95+0.07*tn(x,y,16,5))); rect(0,118,C,10,[150,120,96]); for(const x of [12,82]) win(x,34,34,40,[250,250,248],1); rect(54,46,20,72,[122,78,50]); rect(56,48,16,68,[146,96,62],0.08); rect(69,84,2,3,[230,200,110]); rect(0,0,C,6,[206,192,168]); grime(0.16); },
 ()=>{ for(let y=0;y<C;y++) for(let x=0;x<C;x++){ const b=(y/10)|0, e=y%10; px(x,y,mul([142,92,56],(0.8+0.3*hash(b,(x+b*37)>>6))*(e<1?0.5:e<2?1.14:1)*(0.92+0.14*hash(x>>3,y,2)))); } for(const x of [14,80]){ win(x,38,32,36,[98,60,36],1); rect(x-11,38,9,36,[112,70,42]); rect(x+34,38,9,36,[112,70,42]); for(let k=0;k<36;k+=4){ rect(x-10,38+k,7,1,[70,42,26]); rect(x+35,38+k,7,1,[70,42,26]); } } },
 ()=>{ for(let y=0;y<C;y++) for(let x=0;x<C;x++){ const r=(y/16)|0, xx=(x+(r&1)*8)%C, u=(xx%16)/16-0.5, v=(y%16)/16; px(x,y,mul(mix([176,84,52],[206,112,70],hash((xx/16)|0,r)),(0.66+0.5*v)*(1-u*u*1.3)*(v>0.93?0.55:1))); } },
 ()=>{ fill((x,y)=>{ const s=0.78+0.26*Math.sin(x/8*Math.PI*2), ru=Math.max(0,tn(x,y,8,11)-0.56)*2.6; return mix(mul([150,162,170],s),mul([150,84,48],s),Math.min(1,ru)); }); for(const y of [0,64]) rect(0,y,C,2,[92,98,104]); },
 ()=>{ fill((x,y)=>{ const n=tn(x,y,4,1)*0.45+tn(x,y,8,2)*0.3+tn(x,y,32,3)*0.25, c=Math.abs(tn(x,y,8,6)-0.5)<0.035?0.55:1, st=0.9+0.12*Math.sin(y*0.4+tn(x,y,4,8)*9); let q=mul([136,124,108],(0.55+0.85*n)*c*st); if(tn(x,y,8,12)>0.68) q=mix(q,[84,104,58],0.55); return q; }); },
 ()=>{ fill(()=>[24,48,26]); for(let i=0;i<330;i++){ const x=rnd()*C, y=rnd()*C, r=5+rnd()*9, t=rnd(); for(const dx of [-C,0,C]) for(const dy of [-C,0,C]) if(x+dx>-16&&x+dx<C+16&&y+dy>-16&&y+dy<C+16) ell(x+dx,y+dy,r,r*0.85,(u,v,d,X,Y)=>hash(X,Y,i)<0.12?null:mul(mix([42,88,40],[92,136,58],t),0.62-u*0.26-v*0.44+0.12*hash(X,Y))); } },
 ()=>{ fill((x,y)=>mul([150,148,142],0.88+0.2*tn(x,y,16,2)*(0.7+0.3*tn(x,y,64,4)))); for(const x of [0,64]) rect(x,0,2,C,[88,86,82]); rect(0,0,C,2,[96,94,90]); rect(0,84,C,2,[104,102,98]); rect(0,86,C,42,[208,204,190],0.04); rect(0,88,C,4,[214,160,44]); for(let x=0;x<C;x+=16) rect(x,94,1,34,[160,156,146]); rect(0,111,C,1,[160,156,146]); grime(0.4); },
 ()=>{ for(let y=0;y<C;y++) for(let x=0;x<C;x++){ const r=(y/16)|0, xx=(x+(r&1)*16)%C, e=xx%32<2||y%16<2; px(x,y,e?[84,78,70]:mul(mix([162,150,130],[186,174,152],hash((xx/32)|0,r)),(xx%32<4||y%16<4?1.12:1)*(0.86+0.2*tn(x,y,32,7)))); } grime(0.3); },
 ()=>{ for(let y=0;y<C;y++) for(let x=0;x<C;x++){ const r=(y/16)|0,q=(x/16)|0,e=x%16<1||y%16<1; px(x,y,e?[104,102,98]:mul((q+r)%8===0?[176,120,98]:[172,168,160],0.86+0.16*hash(q,r)+0.08*tn(x,y,64,3))); } grime(0.24); },
 ()=>{ for(let y=0;y<C;y++) for(let x=0;x<C;x++){ const r=(y/8)|0, xx=(x+(r&1)*4)%C, v=(y%8)/8, a=y%64; px(x,y,mul(a<8?[224,176,62]:a<16?[34,116,66]:[206,86,34],(0.7+0.4*v)*(xx%8<1?0.7:1)*(0.92+0.14*hash((xx/8)|0,r)))); } }
]);

/* ---- sheet 2: plants and roadside things on magenta ---- */
const leaf=(cx,cy,rx,ry,pal,k)=>ell(cx,cy,rx,ry,(u,v,d,x,y)=>d+Math.sin(x*1.7+y*2.3+k)*0.2>1?null:pal[Math.max(0,Math.min(pal.length-1,((0.56-u*0.36-v*0.44+(hash(x,y,k)-0.5)*0.3)*pal.length)|0))]);
const G1=[[22,52,30],[36,84,44],[56,120,56],[84,152,72],[122,188,92]], bg=()=>rect(0,0,C,C,MAG);
const crown=(pal,k)=>{ bg(); for(let y=66;y<128;y++){ const w=3+(y-66)*0.05; rect(64-w,y,w*2,1,[92,64,44]); rect(64+w*0.2,y,w*0.8,1,[60,40,28]); } line(64,76,40,56,[84,58,40],3); line(64,74,90,54,[70,48,34],3); for(const [x,y,a,b] of [[64,44,44,30],[34,52,26,20],[94,50,27,21],[52,28,28,20],[78,26,26,18]]) leaf(x,y,a,b,pal,k+x); };
const ad=(a,b,c,f)=>{ rect(0,0,C,C,a); rect(0,0,C,8,b); rect(0,120,C,8,b); f(); };
sheet("props.png",[
 ()=>{ bg(); for(const [a,l] of [[-2.7,46],[-2.2,58],[-1.75,62],[-1.35,60],[-0.95,58],[-0.4,46]]) for(let k=6;k<l;k++){ const t=k/l, x=64+Math.cos(a)*k*1.05, y=88+Math.sin(a)*k*1.25+t*t*28, w=Math.sin(t*3.1)*8+1; for(let i=-w;i<=w;i++) px(x+i*0.6,y+i,(k+(i|0))%5===0?[50,104,42]:i<0?[122,184,74]:[78,144,56]); px(x,y,[186,212,120]); } rect(58,84,12,44,[134,150,84],0.12); rect(66,84,4,44,[92,108,60]); },
 ()=>crown([[136,92,10],[196,146,20],[236,190,40],[250,214,70],[255,236,130]],3),
 ()=>{ bg(); for(let i=0;i<11;i++){ const x0=42+i*4.4, lean=(i-5)*5, col=i%2?[124,160,70]:[96,136,58]; for(let y=127;y>14+Math.abs(i-5)*5;y--){ const t=(127-y)/113, x=x0+lean*t*t; rect(x,y,2,1,y%13===0?[60,84,40]:col); if(t>0.3&&hash(i,y)<0.34) for(let k=0;k<8;k++) px(x+(hash(y,i)<0.5?-k:k),y+k*0.5,k%2?[104,158,66]:[72,124,50]); } } },
 ()=>crown([[112,20,12],[166,38,18],[212,62,24],[238,94,36],[70,130,52]],8),
 ()=>{ bg(); for(let i=0;i<150;i++){ const x=14+rnd()*100, h=26+rnd()*60*(1-Math.abs(x-64)/74), l=(rnd()-0.5)*26; line(x,127,x+l,127-h,[[84,128,48],[122,160,62],[160,176,84],[60,100,40]][(rnd()*4)|0]); } },
 ()=>{ bg(); leaf(64,98,54,30,G1,2); leaf(38,90,28,22,G1,5); leaf(92,92,28,22,G1,7); for(let i=0;i<70;i++){ const x=16+rnd()*96,y=70+rnd()*46, c=get(x|0,y|0); if(!isKey(c)) rect(x,y,3,3,i%3?[250,206,60]:[244,244,236]); } },
 ()=>{ bg(); rect(56,76,16,52,[236,232,222],0.04); rect(66,76,6,52,[186,180,168]); rect(40,68,48,9,[214,170,60]); rect(46,40,36,28,[206,60,44]); rect(52,46,24,22,[250,214,110]); rect(60,50,8,18,[120,40,30]); for(let i=0;i<24;i++) rect(64-(30-i*1.15),40-i,(30-i*1.15)*2,1,i%6<2?[230,186,70]:[36,116,72]); rect(62,4,4,14,[240,200,80]); for(let i=0;i<9;i++) rect(42+i*5,72,3,5,i%2?[250,190,40]:[250,250,240]); },
 ()=>{ bg(); for(let i=0;i<20;i++) rect(12+i*0.5,28+i,104-i,1,(i>>2)%2?[230,70,50]:[250,246,236]); rect(20,46,3,46,[150,154,160]); rect(104,46,3,46,[150,154,160]); rect(14,80,100,30,[196,204,212],0.05); rect(14,80,100,4,[234,238,242]); rect(24,56,56,24,[190,216,226]); for(let i=0;i<6;i++) rect(28+i*9,62,6,14,[[224,120,50],[230,180,70],[190,70,40]][i%3]); for(const x of [34,94]){ ell(x,114,13,13,[34,34,38]); ell(x,114,7,7,[150,154,160]); } rect(36,90,50,10,[220,60,50]); },
 ()=>ad([250,196,60],[196,46,40],0,()=>{ ell(40,68,28,28,[250,246,236]); ell(40,68,21,21,[214,110,40]); for(let i=0;i<9;i++) line(26+i*3,58,30+i*3,80,[250,220,130],2); rect(74,30,44,12,[196,46,40]); rect(74,50,36,7,[90,40,30]); rect(74,64,42,7,[90,40,30]); rect(74,84,30,18,[36,140,80]); }),
 ()=>ad([30,64,120],[250,250,250],0,()=>{ for(let y=8;y<120;y++) rect(0,y,C,1,mix([24,40,92],[230,120,90],(y-8)/112)); ell(92,74,18,18,[255,214,120]); rect(0,92,C,28,[26,48,80]); for(let i=0;i<5;i++) rect(10+i*24,70-hash(i,3)*30,16,60,[18,30,58]); rect(12,20,72,12,[250,250,250]); rect(12,38,48,7,[250,214,110]); }),
 ()=>{ rect(0,0,C,C,[190,30,44]); frame(4,4,120,120,[255,226,140]); frame(6,6,116,116,[255,226,140]); for(let k=0;k<3;k++){ const y=16+k*36; rect(40,y,48,6,[255,244,214]); rect(60,y,8,28,[255,244,214]); rect(44,y+14,40,5,[255,244,214]); rect(40,y+24,48,5,[255,244,214]); } },
 ()=>{ bg(); rect(6,34,116,8,[44,104,160]); rect(6,42,116,3,[28,64,104]); rect(12,45,4,83,[130,136,144]); rect(112,45,4,83,[130,136,144]); rect(18,50,92,46,[168,200,214]); rect(18,50,92,2,[90,96,104]); rect(22,54,34,38,[240,206,90]); rect(26,60,26,8,[180,50,44]); rect(20,100,88,6,[150,96,58]); rect(26,106,4,22,[90,94,100]); rect(98,106,4,22,[90,94,100]); },
 ()=>{ bg(); const c=(u,v)=>mul([84,80,84],1.05-u*0.12-v*0.4); ell(70,88,40,22,c); ell(26,78,16,12,c); rect(38,72,16,18,[82,78,82]); for(const x of [40,54,86,98]) rect(x,100,8,28,[58,55,60]); line(20,68,6,52,[190,184,170],3); line(30,67,44,54,[190,184,170],3); rect(14,80,3,3,[20,18,20]); rect(10,86,8,4,[120,110,112]); line(109,84,116,108,[58,55,60],2); },
 ()=>{ bg(); ell(64,92,46,60,(u,v,d,x,y)=>y>127?null:mul([214,176,92],0.78-u*0.3+0.28*hash(x>>1,y>>3)-(y>100?0.12:0))); rect(62,20,4,18,[120,84,50]); },
 ()=>{ bg(); const c=[196,142,84]; rect(38,82,52,20,c,0.08); rect(38,96,52,6,[240,224,200]); ell(32,74,15,13,c); rect(16,76,12,9,[232,210,180]); rect(15,76,4,4,[30,24,24]); rect(28,70,3,3,[30,24,24]); line(26,64,22,54,[140,92,52],5); line(38,63,42,54,[140,92,52],5); for(const x of [40,50,74,83]) rect(x,100,6,28,mul(c,0.88)); line(90,84,104,66,c,5); },
 ()=>{ bg(); for(let i=0;i<4;i++){ const x=18+i*31; rect(x-11,100,22,28,[[178,92,58],[90,120,140],[196,150,90],[150,76,56]][i],0.06); rect(x-13,97,26,5,[210,130,90]); leaf(x,80,15,22,G1,i*3); } }
]);

/* ---- sheet 3: garage part pictures on magenta ---- */
const met=[186,196,208], dk=[58,66,80], ring=(x,y,R,r,c)=>ell(x,y,R,R,(u,v,d)=>d*R*R<r*r?null:mul(c,1-u*0.2-v*0.3));
sheet("parts.png",[
 ()=>{ bg(); rect(24,50,80,56,[150,158,170],0.05); rect(20,32,88,20,[196,48,44]); rect(20,32,88,4,[236,92,82]); for(let i=0;i<4;i++) ell(34+i*20,42,5,5,dk); rect(30,60,68,5,dk); rect(30,72,68,5,dk); rect(30,84,68,5,dk); ell(22,90,13,13,dk); ell(22,90,7,7,met); rect(34,106,60,10,[96,104,116]); },
 ()=>{ bg(); ring(60,66,46,0,met); ring(60,66,33,0,[126,136,150]); ell(60,66,22,22,[30,34,44]); for(let i=0;i<8;i++){ const a=i/8*6.283; line(60,66,60+Math.cos(a)*19,66+Math.sin(a+0.3)*19,[226,232,240],3); } ell(60,66,5,5,[220,170,70]); rect(84,20,32,24,met,0.04); rect(112,16,6,32,[120,130,144]); },
 ()=>{ bg(); rect(10,36,20,60,met,0.04); rect(98,36,20,60,met,0.04); rect(30,40,68,52,[96,106,120]); for(let y=42;y<92;y+=6) rect(30,y,68,3,[206,214,224]); rect(4,48,8,18,[50,110,190]); rect(116,66,8,18,[50,110,190]); },
 ()=>{ bg(); rect(6,56,58,12,met); rect(6,66,58,4,[120,130,144]); ell(82,64,32,24,(u,v)=>mul(met,1-v*0.45)); ell(112,64,13,15,(u,v)=>mul([150,160,174],1-v*0.4)); ell(115,64,9,11,[24,24,30]); },
 ()=>{ bg(); rect(22,34,84,62,[60,74,96],0.05); frame(22,34,84,62,[130,150,180]); rect(40,48,48,34,[34,120,84]); rect(54,56,20,18,[20,24,30]); for(let i=0;i<9;i++) rect(28+i*9,96,5,12,[224,180,80]); for(let i=0;i<5;i++) rect(44+i*9,50,3,3,[230,190,90]); },
 ()=>{ bg(); for(const [x,y,r,c] of [[46,52,30,met],[86,84,28,[214,166,72]]]){ for(let i=0;i<12;i++){ const a=i/12*6.283; ell(x+Math.cos(a)*r,y+Math.sin(a)*r,5,5,mul(c,0.86)); } ring(x,y,r,0,c); ell(x,y,r*0.5,r*0.5,mul(c,0.6)); ell(x,y,7,7,[30,34,44]); } },
 ()=>{ bg(); ell(64,66,52,52,[34,36,42]); for(let i=0;i<24;i++){ const a=i/24*6.283; line(64+Math.cos(a)*44,66+Math.sin(a)*44,64+Math.cos(a+0.12)*51,66+Math.sin(a+0.12)*51,[14,15,20],2); } ell(64,66,34,34,met); for(let i=0;i<5;i++){ const a=i/5*6.283+0.6; ell(64+Math.cos(a)*22,66+Math.sin(a)*22,8,8,[40,44,54]); } ell(64,66,6,6,[90,98,112]); },
 ()=>{ bg(); rect(58,8,12,30,met); rect(52,86,24,34,[60,70,88]); rect(56,30,16,60,[150,158,170]); for(let i=0;i<7;i++) line(40,34+i*9,88,30+i*9,[220,60,50],5); rect(44,18,40,8,dk); },
 ()=>{ bg(); ring(58,66,46,0,[176,184,194]); for(let i=0;i<20;i++){ const a=i*2.4, r=24+(i%4)*5; ell(58+Math.cos(a)*r,66+Math.sin(a)*r,2,2,[70,76,88]); } ell(58,66,16,16,[84,92,106]); rect(84,38,28,54,[214,46,42],0.05); rect(84,38,6,54,[246,90,80]); },
 ()=>{ bg(); ell(64,84,42,34,(u,v)=>mul([104,116,134],1-v*0.4-u*0.2)); rect(48,34,32,10,[104,116,134]); rect(48,40,8,14,[104,116,134]); rect(72,40,8,14,[80,90,106]); rect(44,78,40,14,[240,244,250]); rect(50,82,28,3,dk); },
 ()=>{ bg(); ell(64,70,50,50,[24,28,38]); ring(64,70,50,45,met); for(let i=0;i<11;i++){ const a=2.4+i*0.44; line(64+Math.cos(a)*36,70+Math.sin(a)*36,64+Math.cos(a)*43,70+Math.sin(a)*43,i>7?[240,60,50]:[230,236,244],2); } line(64,70,92,48,[255,90,60],3); ell(64,70,6,6,met); },
 ()=>{ bg(); rect(40,26,46,26,met,0.04); rect(18,30,24,12,[120,130,144]); rect(62,50,16,44,[96,106,122]); rect(56,8,26,20,[226,60,50]); for(let i=0;i<40;i++) rect(4+rnd()*16,24+rnd()*24,2,2,[240,190,60]); rect(66,94,8,16,dk); },
 ()=>{ bg(); rect(28,22,50,94,[214,52,46]); rect(34,30,38,24,[230,236,244]); rect(28,110,56,8,dk); line(80,46,98,58,dk,4); line(98,58,98,96,dk,4); line(98,96,86,96,dk,4); },
 ()=>{ bg(); rect(30,50,62,60,[232,178,56]); rect(30,50,62,6,[255,214,110]); rect(44,34,24,16,dk); line(92,60,112,38,[232,178,56],7); rect(42,72,38,22,[120,60,30]); },
 ()=>{ bg(); ell(64,40,16,16,met); rect(56,40,16,60,met); ell(64,100,14,14,met); ell(64,34,9,9,MAG); ell(64,102,6,6,dk); },
 ()=>{ bg(); ell(64,64,46,46,[42,60,92]); rect(30,58,68,12,[240,244,250]); rect(58,30,12,68,[240,244,250]); }
]);
