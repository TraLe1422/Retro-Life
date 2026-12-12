(function(){
// Thuyen Viet, nguoi dong kho, coc Bach Dang 1288 (ban v2, CHUA DUYET)
// He toa do: met, y huong len, y=0 la mat nuoc. g da duoc tinh tien va ti le san.
// Chi dung tham so, khong dung bien global ngoai cac ham v2*.

function v3toi(c,s){const n=parseInt(c.slice(1),16);return"rgb("+Math.round((n>>16&255)*s)+","+Math.round((n>>8&255)*s)+","+Math.round((n&255)*s)+")"}
function v2rnd(n){const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)}
function v2duong(g,pts,fill,net,w){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(net){g.strokeStyle=net;g.lineWidth=w||.03;g.lineJoin="round";g.stroke()}}
function v2net(g,x1,y1,x2,y2,c,w){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.strokeStyle=c;g.lineWidth=w;g.lineCap="round";g.stroke()}
function v2tron(g,x,y,r,f,net,w){g.beginPath();g.arc(x,y,r,0,Math.PI*2);if(f){g.fillStyle=f;g.fill()}if(net){g.strokeStyle=net;g.lineWidth=w||.02;g.stroke()}}
function v2chi(g,pts,c,w){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.strokeStyle=c;g.lineWidth=w;g.lineCap="round";g.lineJoin="round";g.stroke()}
// chi co vien: ve net dam truoc, mau sau
function v2chiVien(g,pts,c,w,vien){v2chi(g,pts,vien||"#24140a",w+.035);v2chi(g,pts,c,w)}
// khop hai doan (khuyu tay): tra ve diem khuyu
function v2khop(a,b,l1,l2,sign){const dx=b[0]-a[0],dy=b[1]-a[1];let d=Math.hypot(dx,dy);d=Math.max(.01,Math.min(d,l1+l2-1e-3));const ca=(l1*l1+d*d-l2*l2)/(2*l1*d);const an=Math.atan2(dy,dx)+sign*Math.acos(Math.max(-1,Math.min(1,ca)));return[a[0]+Math.cos(an)*l1,a[1]+Math.sin(an)*l1]}

// Hinh hoc mot nhip cheo, toa do rieng huong +x, goc la mat ghe ngoi
function v2hinhCheo(pha){
  const s=Math.sin(pha),c=Math.cos(pha),lean=.28+.14*s;
  const hip=[0,.1],vai=[Math.sin(lean)*.55,.1+Math.cos(lean)*.55],dau=[Math.sin(lean)*.76,.1+Math.cos(lean)*.76];
  const T=[vai[0]+.22+.1*c,vai[1]-.08],B=[.45+.55*c,-1.05+.08*s];
  const dx=B[0]-T[0],dy=B[1]-T[1],l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l;
  return{s,c,lean,hip,vai,dau,T,B,ux,uy,L:[T[0]+ux*.5,T[1]+uy*.5],D:[T[0]-ux*.14,T[1]-uy*.14]};
}
// Mai cheo (than + la), mau go moc
function v2veMai(g,h,k){
  const C=c=>v3toi(c,k==null?1:k);
  const ex=h.B[0]-h.ux*.22,ey=h.B[1]-h.uy*.22;
  v2net(g,h.D[0],h.D[1],ex,ey,C("#2a1a0e"),.075);v2net(g,h.D[0],h.D[1],ex,ey,C("#8a6a42"),.042);
  g.save();g.translate(h.B[0],h.B[1]);g.rotate(Math.atan2(h.uy,h.ux));
  g.beginPath();g.ellipse(0,0,.3,.075,0,0,Math.PI*2);g.fillStyle=C("#7a5a36");g.fill();g.strokeStyle="#2a1a0e";g.lineWidth=.025;g.stroke();
  v2net(g,-.26,0,.22,0,C("#5a3f22"),.015);g.restore();
  // tay cam ngang o dau mai
  const px=-h.uy,py=h.ux;v2net(g,h.D[0]-px*.07,h.D[1]-py*.07,h.D[0]+px*.07,h.D[1]+py*.07,C("#5a3f22"),.04);
}

// Nguoi dong kho, cao khoang 1,6 m. (x,y): mat ghe khi ngoi/cheo, ban chan khi dung.
// pha: goc nhip (rad). viec: "cheo" | "giao" | "ngoi". tuy (khong bat buoc): {toi:true} ve lui sau, {cao:true} dau cao.
function veNguoiKhoV4(g,x,y,pha,huong,viec,tuy){
  tuy=tuy||{};pha=pha||0;
  const da=v3toi("#7b4a2b",tuy.toi?.62:1),daT=v3toi("#5a331c",tuy.toi?.62:1),vien="#24140a",kho=v3toi("#4b3423",tuy.toi?.6:1),toc=v3toi("#16100b",tuy.toi?.7:1);
  g.save();g.translate(x,y);g.scale((huong||1)*1.25,1.25);
  const kt=tuy.toi?.55:1;
  let hip,vai,dau,goi,ban,goi2,ban2,tayG,tayX,h=null,giao=null,dung=false;
  if(viec==="cheo"){
    h=v2hinhCheo(pha);hip=h.hip;vai=h.vai;dau=h.dau;
    goi=[.42,.24];ban=[.5,-.32];goi2=[.36,.22];ban2=[.44,-.32];
    tayG=[vai,v2khop(vai,h.L,.3,.3,-1),h.L];tayX=[vai,v2khop(vai,h.T,.3,.3,-1),h.T];
  }else if(viec==="giao"){
    dung=true;const d=.07*Math.sin(pha);
    hip=[0,.86];vai=[.04,1.38];dau=[.06,1.51];
    goi=[.13,.45];ban=[.2,0];goi2=[-.05,.45];ban2=[-.15,0];
    const cam=[.34+d,1.1],a=1.25,ux=Math.cos(a),uy=Math.sin(a);
    giao={a:[cam[0]-ux*1,cam[1]-uy*1],b:[cam[0]+ux*1.45,cam[1]+uy*1.45],ux,uy};
    const cam2=[cam[0]+ux*.4,cam[1]+uy*.4];
    tayG=[vai,v2khop(vai,cam,.3,.3,-1),cam];tayX=[vai,v2khop(vai,cam2,.3,.3,-1),cam2];
  }else{
    const lean=.12;hip=[0,.1];vai=[Math.sin(lean)*.55,.1+Math.cos(lean)*.55];dau=[Math.sin(lean)*.76,.1+Math.cos(lean)*.76];
    goi=[.42,.26];ban=[.5,-.32];goi2=[.36,.24];ban2=[.44,-.32];
    tayG=[vai,v2khop(vai,[.42,.32],.3,.3,-1),[.42,.32]];tayX=[vai,v2khop(vai,[.36,.3],.3,.3,-1),[.36,.3]];
  }
  // tay va chan phia xa
  v2chiVien(g,tayX,daT,.075,vien);
  v2chiVien(g,[hip,goi2,ban2],daT,.12,vien);
  if(giao){v2net(g,giao.a[0],giao.a[1],giao.b[0],giao.b[1],vien,.07);v2net(g,giao.a[0],giao.a[1],giao.b[0],giao.b[1],"#6b4a2a",.04);
    const t=giao.b,px=-giao.uy,py=giao.ux;
    v2duong(g,[[t[0]-giao.ux*.05,t[1]-giao.uy*.05],[t[0]+giao.ux*.1+px*.05,t[1]+giao.uy*.1+py*.05],[t[0]+giao.ux*.3,t[1]+giao.uy*.3],[t[0]+giao.ux*.1-px*.05,t[1]+giao.uy*.1-py*.05]],"#8a8d90",vien,.02)}
  // than
  const ax=vai[0]-hip[0],ay=vai[1]-hip[1],al=Math.hypot(ax,ay),nx=-ay/al,ny=ax/al;
  const P=(p,k,m)=>[p[0]+nx*k+ax*m,p[1]+ny*k+ay*m];
  v2duong(g,[P(hip,.12,0),P(hip,.12,.5),P(vai,.1,0),P(vai,.02,.12),P(vai,-.13,-.05),P(hip,-.13,.45),P(hip,-.13,0)],da,vien,.03);
  v2net(g,P(vai,-.08,-.2)[0],P(vai,-.08,-.2)[1],P(vai,-.02,-.35)[0],P(vai,-.02,-.35)[1],daT,.015);
  // chan phia gan
  v2chiVien(g,[hip,goi,ban],da,.13,vien);
  // kho: dai quanh hong va vat truoc
  v2duong(g,[P(hip,.135,-.04),P(hip,.135,.16),P(hip,-.145,.16),P(hip,-.145,-.04)],kho,vien,.025);
  if(dung)v2duong(g,[P(hip,-.15,.05),[hip[0]-.1*nx+.1,hip[1]-.35],[hip[0]+.02,hip[1]-.36],P(hip,-.02,0)],kho,vien,.025);
  else v2chiVien(g,[hip,[hip[0]+(goi[0]-hip[0])*.45,hip[1]+(goi[1]-hip[1])*.45]],kho,.15,vien);
  // co va dau
  v2net(g,vai[0],vai[1],dau[0],dau[1],vien,.12);v2net(g,vai[0],vai[1],dau[0],dau[1],da,.085);
  v2duong(g,[[dau[0]+.09,dau[1]+.02],[dau[0]+.14,dau[1]-.02],[dau[0]+.09,dau[1]-.04]],da,vien,.015);
  v2tron(g,dau[0],dau[1],.11,da,vien,.025);
  if(tuy.cao){g.globalAlpha*=.35;g.beginPath();g.arc(dau[0],dau[1],.11,.9,3.5);g.closePath();g.fillStyle=toc;g.fill();g.globalAlpha/=.35}
  else{g.beginPath();g.arc(dau[0],dau[1],.118,1,3.6);g.closePath();g.fillStyle=toc;g.fill();v2tron(g,dau[0]-.12,dau[1]-.03,.055,toc)}
  v2tron(g,dau[0]-.01,dau[1]-.01,.025,daT);
  v2tron(g,dau[0]+.065,dau[1]+.02,.014,vien);
  // mai cheo va tay phia gan
  if(h)v2veMai(g,h,tuy.toi?.6:1);
  v2chiVien(g,tayG,da,.08,vien);
  v2tron(g,tayG[2][0],tayG[2][1],.045,da,vien,.02);
  g.restore();
}

// Thuyen Viet nhin ngang. o={x,y,huong,nghieng,dai,gio,cheo,an}
function veThuyenVietV4(g,o){
  o=o||{};const L=o.dai||12,h=L/2,gio=o.gio||0,an=o.an||0,cheo=o.cheo!==false;
  g.save();g.translate(o.x||0,o.y||0);g.rotate(o.nghieng||0);g.scale(o.huong||1,1);g.globalAlpha*=1-an*.65;
  const n=L>=13?7:Math.max(2,Math.round((L-3.2)/1.4)),x0=-h+2.3,dx=(L-4.8)/(n-1);
  const pha=k=>gio*3.2-k*.12,viec=cheo?"cheo":"ngoi";
  // co vai nau dat o duoi thuyen (DOAN)
  const cx=-h+1.6,w=Math.sin(gio*3);
  v2net(g,cx,.5,cx,3.3,"#3a2614",.07);
  g.beginPath();g.moveTo(cx,3.25);g.quadraticCurveTo(cx-.5,3.25+w*.12,cx-1.05,3.15+w*.06);g.lineTo(cx-1.0,2.62+w*.08);g.quadraticCurveTo(cx-.5,2.7-w*.1,cx,2.68);g.closePath();
  g.fillStyle="#7d5634";g.fill();g.strokeStyle="#3f2a17";g.lineWidth=.03;g.stroke();
  // hang cheo ben xa (sau than thuyen)
  for(let k=0;k<n;k++)veNguoiKhoV4(g,x0+k*dx+.57,.63,pha(k),1,viec,{toi:true});
  // nguoi lai ngoi o duoi
  veNguoiKhoV4(g,-h+1.05,.55,0,1,"ngoi");
  // hang cheo ben gan
  for(let k=0;k<n;k++)veNguoiKhoV4(g,x0+k*dx,.3,pha(k),1,viec);
  // than thuyen: dai, hep, thap
  const than=()=>{g.beginPath();g.moveTo(-h-.1,1.15);g.quadraticCurveTo(-h+.6,.62,-h+1.8,.6);g.lineTo(h-1.8,.6);g.quadraticCurveTo(h-.6,.62,h-.1,1.05);
    g.lineTo(h+.05,.95);g.quadraticCurveTo(h-.2,-.25,h-1.6,-.33);g.lineTo(-h+1.6,-.33);g.quadraticCurveTo(-h+.2,-.25,-h-.05,1.0);g.closePath()};
  const gr=g.createLinearGradient(0,1,0,-.35);gr.addColorStop(0,"#a06c3e");gr.addColorStop(.5,"#86562f");gr.addColorStop(1,"#5c3a1d");
  than();g.fillStyle=gr;g.fill();
  g.save();than();g.clip();
  [.36,.1].forEach(yy=>{g.beginPath();g.moveTo(-h+.1,yy+.55);g.quadraticCurveTo(-h+1,yy,-h+2.2,yy);g.lineTo(h-2.2,yy);g.quadraticCurveTo(h-1,yy,h,yy+.5);g.strokeStyle="#4e3018";g.lineWidth=.03;g.stroke()});
  for(let x=-h+1.2;x<h-.8;x+=.8)v2net(g,x,.58,x+.05,.42,"rgba(60,35,15,.5)",.025);
  g.restore();
  than();g.strokeStyle="#2b1a0c";g.lineWidth=.04;g.stroke();
  // man thuyen (go mep)
  g.beginPath();g.moveTo(-h-.1,1.15);g.quadraticCurveTo(-h+.6,.62,-h+1.8,.6);g.lineTo(h-1.8,.6);g.quadraticCurveTo(h-.6,.62,h-.1,1.05);
  g.strokeStyle="#2b1a0c";g.lineWidth=.12;g.stroke();g.strokeStyle="#b07a48";g.lineWidth=.06;g.stroke();
  // duoi cong
  g.beginPath();g.arc(-h-.02,1.27,.12,-.6,3.4);g.strokeStyle="#2b1a0c";g.lineWidth=.1;g.stroke();g.strokeStyle="#9a6a3c";g.lineWidth=.05;g.stroke();
  // mui cham dau rong, go moc (DOAN)
  v2duong(g,[[h-.25,.88],[h-.05,1.45],[h+.15,1.7],[h+.35,1.62],[h+.17,1.35],[h+.1,.92]],"#8f5e33","#2b1a0c",.035);
  v2duong(g,[[h+.05,1.6],[h+.2,1.86],[h+.5,1.92],[h+.85,1.74],[h+.96,1.6],[h+.66,1.6],[h+.86,1.47],[h+.6,1.4],[h+.3,1.45]],"#93603a","#2b1a0c",.035);
  g.beginPath();g.moveTo(h+.25,1.86);g.quadraticCurveTo(h+.12,2.05,h-.05,2.06);g.strokeStyle="#2b1a0c";g.lineWidth=.05;g.stroke();
  [[h-.05,1.2],[h+.02,1.36],[h+.1,1.52]].forEach(([a,b])=>{g.beginPath();g.arc(a,b,.07,-.5,1.6);g.strokeStyle="#4e3018";g.lineWidth=.02;g.stroke()});
  v2net(g,h+.6,1.6,h+.9,1.6,"#2b1a0c",.02);
  v2tron(g,h+.42,1.75,.055,"#c49a62","#2b1a0c",.02);v2tron(g,h+.43,1.75,.025,"#1a0f07");
  for(let i=0;i<4;i++)v2net(g,h-.08+i*.06,1.5+i*.1,h-.2+i*.06,1.58+i*.1,"#2b1a0c",.025);
  // mai lai o duoi
  v2net(g,-h+1.35,.95,-h-1.1,-.7,"#2a1a0e",.09);v2net(g,-h+1.35,.95,-h-1.1,-.7,"#8a6a42",.05);
  g.save();g.translate(-h-.95,-.6);g.rotate(Math.atan2(-1.65,-2.45));g.beginPath();g.ellipse(0,0,.4,.1,0,0,Math.PI*2);g.fillStyle="#7a5a36";g.fill();g.strokeStyle="#2a1a0e";g.lineWidth=.025;g.stroke();g.restore();
  v2tron(g,-h+1.33,.93,.045,"#7b4a2b","#24140a",.02);
  // mai cheo ben gan ve de len man thuyen
  if(cheo)for(let k=0;k<n;k++){const hh=v2hinhCheo(pha(k));g.save();g.translate(x0+k*dx,.3);g.scale(1.25,1.25);v2veMai(g,hh);v2tron(g,hh.L[0],hh.L[1],.045,"#7b4a2b","#24140a",.02);g.restore()}
  g.restore();
}

// Mot coc. o={x,yDay,dai,nghieng,cam,muc,seed}
function veCocV4(g,o){
  const ts=o.toi==null?1:o.toi,D=c=>v3toi(c,ts),sd=o.seed||1,R=i=>v2rnd(sd*97.3+i),dai=o.dai||2.7,cam=o.cam==null?.8:o.cam,muc=o.muc==null?.6:o.muc;
  const r=.1+R(1)*.05,top=dai-cam-muc*.35,yT=-cam,yN=-cam+.55+R(2)*.25;
  g.save();g.translate(o.x||0,o.yDay||0);g.rotate(-(o.nghieng||0));
  const L=[[(R(3)-.5)*.04,yT],[-r*.55,yT+(yN-yT)*.45],[-r,yN]],Rt=[[r,yN],[r*.5,yT+(yN-yT)*.4]];
  for(let y=yN+.3,i=0;y<top-.05;y+=.3,i++){L.push([-r+(R(30+i)-.5)*.02,y]);Rt.unshift([r+(R(50+i)-.5)*.02,y])}
  const J=[],nj=7;
  for(let i=0;i<=nj;i++){const x=-r+2*r*i/nj,hi=i%2?.05+R(10+i)*.3*muc:R(20+i)*.08*muc;J.push([x,top+hi-(i===0||i===nj?.06:0)])}
  const poly=L.concat(J,Rt);
  const gr=g.createLinearGradient(-r,0,r,0);gr.addColorStop(0,D("#3d2615"));gr.addColorStop(.35,D("#7a5333"));gr.addColorStop(.6,D("#6a4529"));gr.addColorStop(1,D("#2e1c0f"));
  v2duong(g,poly,gr);
  g.save();v2duong(g,poly);g.clip();
  // van go doc
  [-.6,-.2,.25,.62].forEach((f,i)=>{g.beginPath();for(let y=yN-.2;y<top+.3;y+=.1){const xx=f*r+Math.sin(y*3+i*2+sd)*.012;y===yN-.2?g.moveTo(xx,y):g.lineTo(xx,y)}g.strokeStyle="rgba(28,14,5,.45)";g.lineWidth=.012;g.stroke()});
  // mat dao deo o dau nhon
  [-.5,.3].forEach(f=>v2net(g,L[0][0],yT,f*r,yN,"rgba(200,160,110,.35)",.012));
  // mat go
  const ky=yN+.3+R(5)*(top-yN-.6);g.beginPath();g.ellipse((R(6)-.5)*r,ky,.025,.06,0,0,Math.PI*2);g.fillStyle="#2a180b";g.fill();
  // dau tren muc, sam den
  const gm=g.createLinearGradient(0,top-.6,0,top+.3);gm.addColorStop(0,"rgba(20,12,6,0)");gm.addColorStop(1,"rgba(20,12,6,"+(.25+.5*muc)+")");g.fillStyle=gm;g.fillRect(-r-.05,top-.6,2*r+.1,1);
  for(let i=0;i<5;i++){const xx=-r*.8+R(60+i)*r*1.6;v2net(g,xx,top-.05-R(70+i)*.1,xx+(R(80+i)-.5)*.03,top+.15,"rgba(170,130,85,.5)",.01)}
  g.restore();
  v2duong(g,poly,null,"#1e1209",.022);
  g.restore();
}

// Khuc go nam ngang giua hang coc
function v2khucGo(g,xa,xb,y,r,sd,ts){
  ts=ts==null?1:ts;const gr=g.createLinearGradient(0,y+r,0,y-r);gr.addColorStop(0,v3toi("#7a5434",ts));gr.addColorStop(1,v3toi("#3a2514",ts));
  g.beginPath();g.moveTo(xa,y+r);g.lineTo(xb,y+r*.95);g.ellipse(xb,y,r*.45,r*.95,0,Math.PI/2,-Math.PI/2,true);g.lineTo(xa,y-r);g.ellipse(xa,y,r*.45,r,0,-Math.PI/2,Math.PI/2,true);g.closePath();
  g.fillStyle=gr;g.fill();g.strokeStyle="#1e1209";g.lineWidth=.02;g.stroke();
  for(let i=0;i<3;i++){const yy=y-r*.5+i*r*.5;v2net(g,xa+.1,yy+(v2rnd(sd+i)-.5)*.02,xb-.1,yy,"rgba(25,12,5,.4)",.01)}
  g.beginPath();g.ellipse(xb,y,r*.4,r*.88,0,0,Math.PI*2);g.fillStyle=v3toi("#8a6440",ts);g.fill();g.stroke();
  g.beginPath();g.ellipse(xb,y,r*.2,r*.45,0,0,Math.PI*2);g.strokeStyle="#4a3019";g.lineWidth=.012;g.stroke();
}

// Bai coc. o={x0,x1,yDay,mat,ngap,seed,gio}
function veBaiCocV4(g,o){
  const sd=o.seed||3,R=i=>v2rnd(sd*331.7+i),x0=o.x0,x1=o.x1,yD=o.yDay||0,gio=o.gio||0;
  const ranh=[0,1,2].map(k=>x0+(x1-x0)*(.18+.32*k)+(R(900+k)-.5));
  const day=x=>yD+Math.sin(x*.9+sd)*.06+Math.sin(x*2.3)*.03-ranh.reduce((s,rx)=>s+.16*Math.exp(-(((x-rx)/.45)**2)),0);
  const xa=x0-1.5,xb=x1+1.5,mau=["#8f7652","#7b6244","#6a5238"];
  const bun=(dy,m)=>{const p=[[xa,yD-1.8]];for(let x=xa;x<=xb;x+=.2)p.push([x,day(x)+dy]);p.push([xb,yD-1.8]);v2duong(g,p,m);
    g.beginPath();for(let x=xa;x<=xb;x+=.2)x===xa?g.moveTo(x,day(x)+dy):g.lineTo(x,day(x)+dy);g.strokeStyle="#3e2f1e";g.lineWidth=.025;g.stroke()};
  [{dx:.5,dy:.14,s:.6},{dx:.22,dy:.07,s:.78},{dx:0,dy:0,s:1}].forEach((row,ri)=>{
    const ds=[];let i=0;
    for(let x=x0+.3+row.dx+R(ri*50)*.3;x<x1;x+=1+(R(ri*50+i)-.5)*.25,i++){ds.push(x);
            veCocV4(g,{x,yDay:day(x)+row.dy,dai:2.6+R(ri*70+i)*.2,nghieng:.1+(R(ri*90+i)-.5)*.14,cam:.8,muc:.3+R(ri*110+i)*.6,seed:sd*10+ri*40+i,toi:row.s});}
    if(ri===1)for(let k=1;k<ds.length-1;k+=3){const yy=day(ds[k]+.5)+row.dy+.04;v2khucGo(g,ds[k]-.15,ds[k]+1.25,yy,.11,sd+k,.85)}
    if(ri===2)for(let k=0;k<ds.length-1;k+=4){v2khucGo(g,ds[k]+.12,ds[k]+.95,day(ds[k]+.5)+.03,.1,sd*3+k)}
    bun(row.dy-(ri===2?0:.02),mau[ri]);
  });
  // hat soi va vet bun, ranh day
  for(let i=0;i<160;i++){const x=xa+R(1000+i)*(xb-xa),y=day(x)-.05-R(1200+i)*1.6;v2tron(g,x,y,.02+R(1400+i)*.04,i%3?"#5a4630":"#a68d66")}
  ranh.forEach((rx,k)=>{for(let j=1;j<4;j++){g.beginPath();g.moveTo(rx-.5,day(rx-.5)-j*.12);g.quadraticCurveTo(rx,day(rx)-j*.12-.04,rx+.5,day(rx+.5)-j*.12);g.strokeStyle="rgba(50,35,20,.35)";g.lineWidth=.02;g.stroke()}});
  if(o.ngap&&o.mat!=null){
    const m=o.mat,p=[];for(let x=xa;x<=xb;x+=.2)p.push([x,m+Math.sin(x*1.7+gio*2)*.05]);for(let x=xb;x>=xa;x-=.2)p.push([x,day(x)]);
    v2duong(g,p,"rgba(62,108,118,.45)");
    g.beginPath();for(let x=xa;x<=xb;x+=.2){const y=m+Math.sin(x*1.7+gio*2)*.05;x===xa?g.moveTo(x,y):g.lineTo(x,y)}g.strokeStyle="rgba(225,240,240,.85)";g.lineWidth=.05;g.stroke();
  }
}
window.veCocV4=veCocV4;window.veThuyenVietV4=veThuyenVietV4;window.veNguoiKhoV4=veNguoiKhoV4;})();
