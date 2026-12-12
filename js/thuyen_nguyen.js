(function(){
// Thuyen quan Nguyen v2 (ve lai 12/12/2026, CHUA DUYET). Don vi met, truc y huong len, y=0 mat nuoc.
// g da duoc tinh tien/ti le san (scale(s,-s)), ham khong tu scale lai.
// Nguon: SO_DO_1288.md (Bong Lai so 1 phuc dung ~35x6x2,6 m; mon nuoc C gia dinh ~2,5 m; Nguyen su q.209 quan Han, khoan, tan phu),
// quy-chieu/1.jpg, 3.jpg, 5.jpg va hinh Tra gui (chi lay bo cuc, trang phuc).
// DOAN: chieu cao cot, so thanh buom, banh lai, lau lai, mai tron, vach ngan, khoang chua, da dan, mau ao tung nguoi.

function v2duong(g,pts,fill,net,w=.08){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(net){g.strokeStyle=net;g.lineWidth=w;g.lineJoin="round";g.stroke()}}
function v2net(g,x1,y1,x2,y2,c="#3a2a1c",w=.08){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.strokeStyle=c;g.lineWidth=w;g.lineCap="round";g.stroke()}
function v2tron(g,x,y,r,f,net,w=.04){g.beginPath();g.arc(x,y,r,0,Math.PI*2);if(f){g.fillStyle=f;g.fill()}if(net){g.strokeStyle=net;g.lineWidth=w;g.stroke()}}
function v2cong(g,x1,y1,cx,cy,x2,y2,c,w){g.beginPath();g.moveTo(x1,y1);g.quadraticCurveTo(cx,cy,x2,y2);g.strokeStyle=c;g.lineWidth=w;g.lineCap="round";g.stroke()}
function v2vet(g,pts,c,w){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.strokeStyle=c;g.lineWidth=w;g.lineCap="round";g.lineJoin="round";g.stroke()}

// Nguoi dung, cao ~1,7 m, (x,y) la ban chan. kieu: giap | chihuy | ao1 | ao2 | tan. viec: ban | cung | giao | chi | lai. q: huong mat.
function v2nguoi(g,x,y,kieu,viec,q,pha,t){
  const K={giap:{ao:"#7a3b22",giap:"#b08a3e",mu:"giap",ung:"#1e1a17",quan:"#d8cfb8"},
    chihuy:{ao:"#9e2a1e",giap:"#c9a24a",mu:"giap",ung:"#1e1a17",quan:"#e8dcc0",lon:1},
    ao1:{ao:"#3f6b5a",mu:"long",ung:"#1e1a17",quan:"#d8cfb8"},
    ao2:{ao:"#c8742f",mu:"long",ung:"#ece4d0",quan:"#e8dcc0"},
    tan:{ao:"#55657e",mu:"khan",ung:"#2a2622",quan:"#cfc6b0"}}[kieu];
  g.save();
  {const sc=K.lon?1.35:1.25;g.translate(x,y);g.scale(sc,sc);g.translate(-x,-y)}
  x+=Math.sin(t*1.2+pha)*.05;
  const hip=y+.8,vai=y+1.36,dau=y+1.55,da="#d6a77a",vien="#2a1a10",tay=K.ao;
  if(K.giap){v2net(g,x-q*.2,y+1.02,x-q*.32,y+.55,"#5b3a1e",.13);for(let i=0;i<3;i++)v2net(g,x-q*.2,y+1.02,x-q*(.15-i*.04),y+1.2,"#e8dcc0",.03)}
  v2net(g,x-.06,hip,x-.12,y+.06,K.quan,.13);v2net(g,x+.06,hip,x+.12,y+.06,K.quan,.13);
  v2net(g,x-.12,y+.36,x-.12,y+.05,K.ung,.15);v2net(g,x+.12,y+.36,x+.12,y+.05,K.ung,.15);
  v2net(g,x-.12,y+.04,x-.12+q*.13,y+.04,K.ung,.09);v2net(g,x+.12,y+.04,x+.12+q*.13,y+.04,K.ung,.09);
  v2duong(g,[[x-.2,vai],[x+.2,vai],[x+.31,y+.45],[x-.31,y+.45]],K.ao,vien,.03);
  v2net(g,x+q*.02,vai,x+q*.12,y+.5,"rgba(0,0,0,.25)",.03);
  if(K.giap){v2duong(g,[[x-.23,vai+.02],[x+.23,vai+.02],[x+.28,y+.6],[x-.28,y+.6]],K.giap,"#4a3412",.03);
    for(let r=vai-.08;r>y+.63;r-=.085)v2net(g,x-.24,r,x+.24,r,"#6b4f1e",.022);
    for(let c=-.18;c<.2;c+=.09)v2net(g,x+c,vai,x+c*1.15,y+.62,"rgba(70,50,20,.35)",.015)}
  v2net(g,x-.26,y+.9,x+.26,y+.9,"#3a2516",.06);
  v2tron(g,x+q*.02,dau,.14,da);
  if(K.mu==="giap"){g.beginPath();g.arc(x,dau+.02,.16,0,Math.PI);g.fillStyle="#4d4a46";g.fill();
    v2duong(g,[[x-q*.15,dau+.03],[x-q*.21,dau-.17],[x-q*.02,dau-.1]],"#6b5a3a");
    v2net(g,x,dau+.17,x,dau+.28,"#3a3632",.04);
    const s=Math.sin(t*3+pha)*.06,c=K.lon?1.5:1;
    for(const i of [-1,0,1])v2net(g,x,dau+.27,x-q*.14*c+s+i*.04,dau+.27+(.1-Math.abs(i)*.04)*c,"#c62f22",.06)}
  else if(K.mu==="long"){g.beginPath();g.arc(x,dau+.1,.11,0,Math.PI);g.fillStyle="#a8322a";g.fill();
    g.beginPath();g.ellipse(x,dau+.07,.2,.07,0,0,Math.PI*2);g.fillStyle="#6e4b2b";g.fill()}
  else{g.beginPath();g.arc(x,dau+.02,.155,0,Math.PI);g.fillStyle="#2c2723";g.fill();v2tron(g,x-q*.14,dau+.07,.05,"#2c2723")}
  const vx=x,vy=vai-.05;
  if(viec==="ban"){const keo=.5+.5*Math.sin(t*2.2+pha),hx=x+q*.6,hy=vai+.12,px=x-q*(.02+.28*keo);
    v2net(g,vx,vy,px,hy,tay,.11);v2net(g,vx,vy,hx,hy,tay,.11);
    const a=[hx-q*.06,hy+.74],b=[hx-q*.06,hy-.74];
    v2cong(g,a[0],a[1],hx+q*.34,hy,b[0],b[1],"#5a3a1c",.06);
    v2net(g,a[0],a[1],a[0]+q*.09,a[1]+.08,"#5a3a1c",.05);v2net(g,b[0],b[1],b[0]+q*.09,b[1]-.08,"#5a3a1c",.05);
    v2vet(g,[a,[px,hy],b],"#efe6cf",.02);v2net(g,px,hy,hx+q*.42,hy,"#3b2a18",.03);
    v2tron(g,hx,hy,.05,da);v2tron(g,px,hy,.05,da)}
  else if(viec==="cung"){v2net(g,vx,vy,x+q*.22,y+.88,tay,.11);v2cong(g,x+q*.24,y+1.55,x+q*.52,y+.9,x+q*.24,y+.25,"#5a3a1c",.06);
    v2net(g,vx,vy,x-q*.12,y+.86,tay,.11);v2tron(g,x+q*.22,y+.88,.05,da)}
  else if(viec==="giao"){const sx=x+q*.3,s=Math.sin(t*3+pha)*.05;
    v2net(g,vx,vy,sx,y+1.02,tay,.11);v2net(g,sx,y+.15,sx,y+2.75,"#5a3d22",.05);
    v2duong(g,[[sx-.05,y+2.75],[sx+.05,y+2.75],[sx,y+3]],"#8d8f93");v2net(g,sx,y+2.72,sx-q*.12+s,y+2.5,"#c62f22",.09);
    v2net(g,vx,vy,x-q*.12,y+.86,tay,.11);v2tron(g,sx,y+1.02,.05,da)}
  else if(viec==="chi"){const s=Math.sin(t*1.5+pha)*.06;v2net(g,vx,vy,x+q*.5,vai+.35+s,tay,.11);v2net(g,x+q*.5,vai+.35+s,x+q*.95,vai+.78+s,"#c3c7cb",.04);
    v2net(g,vx,vy,x-q*.2,y+.92,tay,.11);v2tron(g,x+q*.5,vai+.35+s,.05,da)}
  else{v2net(g,vx,vy,x+q*.45,y+1.02,tay,.11);v2net(g,vx,vy-.06,x+q*.4,y+.96,tay,.11);v2tron(g,x+q*.45,y+1.02,.05,da)}
  g.restore();
}

// Nguoi ngoi bo goi trong khoang. (x,y) la mong.
function v2nguoiNgoi(g,x,y,kieu,q,pha,t){
  g.save();g.translate(x,y);g.scale(1.25,1.25);g.translate(-x,-y);
  const ao={giap:"#7a3b22",ao1:"#3f6b5a",ao2:"#c8742f",tan:"#55657e"}[kieu],b=Math.sin(t*1.1+pha)*.03,da="#d6a77a";
  v2vet(g,[[x,y+.12],[x+q*.36,y+.5],[x+q*.5,y+.05]],"#cfc6b0",.13);v2net(g,x+q*.46,y+.05,x+q*.62,y+.05,"#2a2622",.1);
  v2net(g,x,y+.12,x-q*.06,y+.7+b,ao,.32);
  v2tron(g,x-q*.03,y+.93+b,.13,da);
  if(kieu==="giap"){g.beginPath();g.arc(x-q*.03,y+.95+b,.15,0,Math.PI);g.fillStyle="#4d4a46";g.fill();v2net(g,x-q*.03,y+1.1+b,x-q*.15,y+1.2+b,"#c62f22",.06)}
  else if(kieu==="tan"){g.beginPath();g.arc(x-q*.03,y+.95+b,.145,0,Math.PI);g.fillStyle="#2c2723";g.fill()}
  else{g.beginPath();g.ellipse(x-q*.03,y+1+b,.18,.06,0,0,Math.PI*2);g.fillStyle="#6e4b2b";g.fill()}
  v2net(g,x-q*.02,y+.62+b,x+q*.34,y+.48,ao,.1);
  g.restore();
}

function veThuyenNguyenV4(g,o){
  const L=o.dai||32,h=L/2,k=L/32,mon=o.mon??2,t=o.gio||0,q=o.huong||1;
  const man=x=>3.5+(x>0?1.5:2.1)*(x/h)**2;
  const chia=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
  const x0=-h+.7,x1=-h+8.8*k,R=man(-h+4*k)+2.3;
  g.save();g.translate(o.x,o.y);g.rotate(o.nghieng||0);g.scale(q,1);g.translate(0,-mon);

  // banh lai: ban lai mong cung mau go than thuyen, treo sat cot lai, hai dai ban le (DOAN hinh dang)
  if(o.banhLai!==false){
    const px=y=>y>=1.9?-h-.05+.67*(5.9-y)/4:-h+.62+.38*(1.9-y)/2.8,hx=y=>-h+.9*Math.max(0,5.6-y)/4;
    v2net(g,px(5.9),5.9,px(-.9),-.9,"#24150a",.3);v2net(g,px(5.9),5.9,px(-.9),-.9,"#7b5232",.22);
    v2duong(g,[[px(3.6),3.6],[px(3.6)-.5,3.5],[px(-.9)-.65,-.9],[px(-.9)+.05,-.9]],"#7b5232","#24150a",.07);
    for(const y of [2.6,1.5,.4])v2net(g,px(y)-.05,y,px(y)-.5+.05*(2.6-y),y-.05,"#3a2210",.04);
    for(const y of [3.2,1.5]){v2net(g,hx(y)+.1,y,px(y)-.5,y,"#222",.11);v2tron(g,px(y)-.05,y,.09,"#3a3a3a","#111",.03)}
  }

  // buom phen tre co thanh ngang
  const cot=[{mx:.1*h,H:19,W:10*k,ph:0},{mx:.58*h,H:13,W:6.5*k,ph:1.7}];
  const buom=({mx,H,W,ph})=>{
    const d=man(mx),yb=d+3.2,yt1=d+H-1.6,yt2=d+H-.2,xl=mx+.22*W,xr=mx-.78*W,n=Math.round(H/1.9),Lp=[],Rp=[];
    for(let i=0;i<=n;i++){const u=i/n,b=Math.sin(t*1.6+ph+i*.6)*.12;Lp.push([xl-.25*u,yb+u*(yt1-yb)]);Rp.push([xr-.12*W*Math.sin(Math.PI*u)+b,yb-.4+u*(yt2-yb+.4)])}
    const poly=[...Lp,...Rp.slice().reverse()];
    v2duong(g,poly,"#cdb784");
    g.save();g.beginPath();poly.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();
    for(let s=-H-W;s<H+W;s+=.45){v2net(g,xr-2+s,yb-1,xr-2+s+H+2,yb+H+1,"rgba(110,85,45,.22)",.04);v2net(g,xl+2+s,yb-1,xl+s-H,yb+H+1,"rgba(110,85,45,.14)",.04)}
    for(let i=1;i<=n;i++)v2duong(g,[Lp[i],Rp[i],[Rp[i][0],Rp[i][1]-.4],[Lp[i][0],Lp[i][1]-.4]],"rgba(60,40,20,.16)");
    g.restore();
    v2duong(g,poly,null,"#5b4426",.08);
    const sx=xr-1.3,sy=yb-1.7,sey=sx<x1?R+.35:man(sx)+.85;
    for(let i=0;i<n-1;i++)v2net(g,Rp[i][0],Rp[i][1],sx,sy,"#3a2a1a",.03);
    v2net(g,sx,sy,sx+.5,sey,"#3a2a1a",.04);
    for(let i=0;i<=n;i++){const a=Lp[i],b=Rp[i];v2cong(g,a[0]+.3,a[1],(a[0]+b[0])/2,(a[1]+b[1])/2-.15+Math.sin(t*1.6+ph+i)*.08,b[0]-.25,b[1],"#4a3420",.13)}
    v2net(g,mx,d-.4,mx,d+H+.6,"#5a3b20",.1+.34*H/19);
    for(let y=d+2;y<d+H;y+=3)v2net(g,mx-.2,y,mx+.2,y,"#2e1d0e",.08);
    v2net(g,mx,d+H+.4,Lp[n][0],Lp[n][1],"#3a2a1a",.04);
  };
  cot.forEach(buom);
  // day thung
  const m0=cot[0],m1=cot[1],top0=[m0.mx,man(m0.mx)+m0.H+.5],top1=[m1.mx,man(m1.mx)+m1.H+.5];
  v2net(g,...top0,h-.4,man(h-.4),"#3a2a1a",.04);v2net(g,...top0,...top1,"#3a2a1a",.04);
  v2net(g,...top1,h-.1,man(h)+.1,"#3a2a1a",.04);v2net(g,...top0,x0+.5,R+.9,"#3a2a1a",.04);
  for(const c of [top0,top1])for(const dx of [-2.3,2.3])v2net(g,...c,c[0]+dx,man(c[0]+dx)+.85,"#3a2a1a",.035);
  // co
  const co=(x,y,w,hh,ph,mau,dia)=>{const tp=[],bt=[];for(let j=0;j<=10;j++){const u=j/10,s=Math.sin(t*4+ph-u*4)*.35*u;tp.push([x-u*w,y+s]);bt.push([x-u*w,y-hh*(1-.35*u)+s])}
    v2duong(g,[...tp,...bt.reverse()],mau,"#3d150c",.05);
    if(dia){const u=.42,s=Math.sin(t*4+ph-u*4)*.35*u;v2tron(g,x-u*w,y-hh*(1-.35*u)/2+s,hh*.27,dia)}};
  co(top0[0],top0[1]+.4,3.2,1.8,0,"#b3261e","#1c1714");
  co(top1[0],top1[1]+.4,3.8,.8,1.3,"#d9732b","#f2ead8");

  // lau lai, mai phang bang van (DOAN kich thuoc)
  v2duong(g,[[x0,man(x0)],[x1,man(x1)],[x1,R-.25],[x0,R]],"#9b6b3d","#2f1c0d",.08);
  for(let x=x0+.45;x<x1;x+=.45)v2net(g,x,man(x),x,R-.25*(x-x0)/(x1-x0),"#7a5130",.035);
  for(let j=1;j<4;j++){const wx=x0+j*(x1-x0)/4;v2duong(g,[[wx-.5,R-1.7],[wx+.5,R-1.7],[wx+.5,R-.9],[wx-.5,R-.9]],"#3a2414","#2a180b",.05);
    for(const dx of [-.17,.17])v2net(g,wx+dx,R-1.7,wx+dx,R-.9,"#b98b55",.04);v2net(g,wx-.5,R-1.3,wx+.5,R-1.3,"#b98b55",.04)}
  const mai=[[x0-.7,R],[x1+.6,R-.32],[x1+.6,R-.02],[x0-.7,R+.3]];
  v2duong(g,mai,"#b9935f","#2f1c0d",.07);
  for(const x of chia(x0-.5,x1+.4,22)){const u=(x-x0+.7)/(x1-x0+1.3);v2net(g,x,R-.32*u,x,R+.3-.32*u,"#8a6a3e",.025)}
  const maiY=x=>R+.3-.32*(x-x0+.7)/(x1-x0+1.3);
  v2net(g,-h+.5,R+1,-h+2.2,R+1.05,"#4a2f18",.12);
  v2nguoi(g,x0+2.4,maiY(x0+2.4),"tan","lai",-1,2.1,t);
  v2nguoi(g,x0+4.6*k,maiY(x0+4.6*k),"chihuy","chi",1,.7,t);
  for(const x of chia(x0-.4,x1+.3,7))v2net(g,x,maiY(x),x,maiY(x)+.75,"#5a3a1c",.07);
  v2vet(g,[[x0-.4,maiY(x0-.4)+.75],[x1+.3,maiY(x1+.3)+.75]],"#5a3a1c",.09);

  // mai tron do (DOAN do dai)
  const ra=-.44*h,rb=-.14*h,rt=man(ra)+2.1;
  const gr=g.createLinearGradient(0,rt,0,man(rb));gr.addColorStop(0,"#d85c42");gr.addColorStop(1,"#86251a");
  g.beginPath();g.moveTo(ra,man(ra));g.lineTo(ra,rt-.5);g.quadraticCurveTo(ra,rt,ra+.5,rt);g.lineTo(rb-.5,rt);g.quadraticCurveTo(rb,rt,rb,rt-.5);g.lineTo(rb,man(rb));g.closePath();
  g.fillStyle=gr;g.fill();g.strokeStyle="#4a120a";g.lineWidth=.08;g.stroke();
  for(let x=ra+.8;x<rb-.3;x+=.8)v2net(g,x,man(x),x,rt-.03,"#6e1c12",.06);
  v2net(g,ra+.4,rt-.32,rb-.4,rt-.32,"rgba(255,225,200,.35)",.12);
  v2duong(g,[[rb-.2,man(rb)],[rb,man(rb)],[rb,rt-.6],[rb-.2,rt-.5]],"#2a120c");

  // guong go o dau thuyen (1.jpg)
  const wx=h-1.7*k,wy=man(wx)+1.2;
  v2net(g,wx-.5,man(wx-.5),wx,wy,"#4a2f18",.12);v2net(g,wx+.5,man(wx+.5),wx,wy,"#4a2f18",.12);
  v2tron(g,wx,wy,.75,null,"#4a2f18",.1);
  for(let i=0;i<4;i++){const a=t*.2+i*Math.PI/4;v2net(g,wx-Math.cos(a)*.95,wy-Math.sin(a)*.95,wx+Math.cos(a)*.95,wy+Math.sin(a)*.95,"#5a3a1c",.07)}
  v2tron(g,wx,wy,.16,"#3a2414");
  v2vet(g,[[wx,wy],[h+.2,man(h)-.2],[h+1.4,mon-.3]],"#5a4630",.06);

  // nguoi tren boong: tron cung thu giap la, linh ao dai, tan phu
  const DS=[[-.36,"giap","ban",1],[-.25,"ao1","giao",1],[-.08,"giap","ban",-1],[.03,"tan","giao",1],[.2,"giap","ban",1],[.3,"ao2","ban",1],[.42,"tan","giao",-1],[.52,"giap","ban",1],[.66,"ao1","ban",-1],[.76,"giap","cung",1]];
  DS.forEach(([f,kieu,viec,qq],i)=>{const x=f*h;v2nguoi(g,x,man(x)-.1,kieu,viec==="ban"&&!o.tanCong?"cung":viec,qq,i*1.3,t)});

  // rao van chan hai man
  const xs=chia(x1,h-2.4*k,30);
  v2duong(g,[...xs.map(x=>[x,man(x)+.85]),...xs.slice().reverse().map(x=>[x,man(x)-.02])],"#a8774a","#2f1c0d",.06);
  for(let x=x1+.4;x<h-2.5*k;x+=.4)v2net(g,x,man(x),x,man(x)+.85,"#7d5532",.03);
  for(const x of chia(x1,h-2.4*k,12))v2net(g,x,man(x)-.05,x,man(x)+1,"#4a2f18",.12);
  v2vet(g,xs.map(x=>[x,man(x)+.73]),"#b8452a",.06);
  v2vet(g,xs.map(x=>[x,man(x)+.88]),"#3a2414",.14);

  // than thuyen, van ghep xep lop
  const vo=()=>{g.beginPath();g.moveTo(-h,man(-h));g.lineTo(-h+.9,1.6);g.quadraticCurveTo(-h+1.7,.1,-h+5*k,0);g.lineTo(h-7*k,0);g.quadraticCurveTo(h-2*k,.2,h,man(h));for(const x of chia(h,-h,64))g.lineTo(x,man(x));g.closePath()};
  vo();g.fillStyle="#7b5232";g.fill();
  g.save();vo();g.clip();
  g.fillStyle="rgba(30,20,10,.22)";g.fillRect(-h-2,-2,L+4,mon+2);
  const X=chia(-h,h,64);
  for(let i=1;i<14;i++){const off=i*.4,f=x=>man(x)-off*(1-.38*Math.abs(x/h)**3);
    v2vet(g,X.map(x=>[x,f(x)]),"#3a2210",.06);v2vet(g,X.map(x=>[x,f(x)-.08]),"rgba(190,140,90,.35)",.04)}
  const dai=(a,b,m)=>v2duong(g,[...X.map(x=>[x,man(x)-a]),...X.slice().reverse().map(x=>[x,man(x)-b])],m);
  dai(.2,.55,"#1d1612");dai(.55,.8,"#b8452a");
  for(let x=-h+1;x<h;x+=.9)v2tron(g,x,man(x)-1.05,.06,"#2a1a0e");
  g.restore();
  vo();g.strokeStyle="#24150a";g.lineWidth=.14;g.stroke();

  // mai cheo chem dai ~9 m, nghieng 35-50 do, tay cam tren man, la mai ngap ~1,5 m duoi nuoc (DOAN so luong, chieu dai)
  if(o.cheo)for(let i=0;i<9;i++){const px=-.35*h+i*.85*h/8,py=man(px)+.75,th=(42+7*Math.sin(t*2.2-i*.3))*Math.PI/180,ux=-Math.cos(th),uy=-Math.sin(th),nx=-uy,ny=ux,at=(u,w)=>[px+ux*u+nx*w,py+uy*u+ny*w];
    v2net(g,px,man(px)+.2,px,py+.25,"#4a2f18",.14);
    v2duong(g,[at(-2.9,-.1),at(-2.9,.1),at(5.1,.13),at(5.1,-.13)],"#d0a468","#3a2210",.04);
    v2duong(g,[at(5,-.13),at(5,.13),at(6.1,.3),at(6.1,-.3)],"#dcb479","#3a2210",.04);
    v2net(g,...at(5.2,0),...at(6,0),"#a87c44",.04);
    v2net(g,...at(-3,-.28),...at(-3,.28),"#3a2210",.12);
    v2tron(g,px,py,.1,"#3a2210")}
  g.restore();
}

// Mat cat ngang than thuyen, nhin tu dau thuyen. o = {x,y,rong,mon,cao(day den mep man),gio,tanCong}. Phan lon la DOAN.
function veMatCatThuyenNguyenV4(g,o){
  const B=(o.rong||6.6)/2,mon=o.mon??2,C=o.cao||3.6,t=o.gio||0,sx=B/3.3,sy=C/3.6;
  const P0=[[.2,-.02],[1.2,.12],[2.2,.45],[2.85,1],[3.15,1.7],[3.28,2.5],[3.3,3.6]].map(([x,y])=>[x*sx,y*sy]);
  const seg=[];let tot=0;for(let i=1;i<P0.length;i++){const l=Math.hypot(P0[i][0]-P0[i-1][0],P0[i][1]-P0[i-1][1]);seg.push(l);tot+=l}
  const n=13,P=[];for(let j=0;j<=n;j++){let d=tot*j/n,i=0;while(i<seg.length-1&&d>seg[i]){d-=seg[i];i++}const u=Math.min(1,d/seg[i]);P.push([P0[i][0]+(P0[i+1][0]-P0[i][0])*u,P0[i][1]+(P0[i+1][1]-P0[i][1])*u])}
  g.save();g.translate(o.x,o.y-mon);
  g.fillStyle="#9cc0c8";g.fillRect(-B-5,-1.2,2*B+10,mon+1.2);
  // vach ngan kin nuoc o phia sau mat cat
  const trong=[...P0.map(p=>[-p[0],p[1]]).reverse(),...P0];
  v2duong(g,trong,"#c49a66");
  g.save();g.beginPath();trong.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();
  for(let y=.3;y<C;y+=.32)v2net(g,-B,y,B,y,"#94703f",.035);
  g.restore();
  g.beginPath();g.arc(0,.08,.13,0,Math.PI);g.fillStyle="#2a1a0e";g.fill();
  // da dan duoi san khoang
  for(let i=0;i<46;i++){const x=Math.sin(i*12.9898)*1.7*sx,y=.12+Math.abs(Math.sin(i*78.233))*.32;if(Math.abs(x)<.3+y*4)v2tron(g,x,y,.07,i%2?"#7d776c":"#5f5a52")}
  const fy=.55*sy,fx=2.18*sx,dy=C-.15;
  v2duong(g,[[-fx,fy-.1],[fx,fy-.1],[fx,fy],[-fx,fy]],"#8a5d33","#3a2414",.03);
  // xa ngang va boong
  v2duong(g,[[-B+.1,dy-.32],[B-.1,dy-.32],[B-.1,dy-.1],[-B+.1,dy-.1]],"#6b4526","#2a180b",.03);
  v2duong(g,[[-B+.05,dy-.1],[B-.05,dy-.1],[B-.05,dy+.05],[-B+.05,dy+.05]],"#a07045","#2a180b",.03);
  // khoang chua: vo, bao, nguoi ngoi
  for(const x of [1.25*sx,1.8*sx]){g.beginPath();g.ellipse(x,fy+.38,.24,.36,0,0,Math.PI*2);g.fillStyle="#5e4a32";g.fill();v2duong(g,[[x-.09,fy+.7],[x+.09,fy+.7],[x+.09,fy+.82],[x-.09,fy+.82]],"#4a3a28")}
  for(const [x,y] of [[-2.15*sx,fy],[-1.85*sx,fy],[-2.0*sx,fy+.36]]){g.beginPath();g.ellipse(x,y+.18,.2,.17,0,0,Math.PI*2);g.fillStyle="#cdb88a";g.fill();g.strokeStyle="#7a6a48";g.lineWidth=.02;g.stroke()}
  v2nguoiNgoi(g,-1.25*sx,fy,"tan",1,0,t);v2nguoiNgoi(g,-.2,fy,"ao1",1,1.7,t);v2nguoiNgoi(g,.75*sx,fy,"giap",-1,3.1,t);
  // van ghep xep lop hai ben
  const van=()=>{for(let i=0;i<n;i++){const a=P[i],b=P[i+1],ddx=b[0]-a[0],ddy=b[1]-a[1],l=Math.hypot(ddx,ddy),d=[ddx/l,ddy/l],m=[d[1],-d[0]],T=.13,lap=.09;
      const A=[a[0]-d[0]*.12+m[0]*lap,a[1]-d[1]*.12+m[1]*lap];
      v2duong(g,[A,b,[b[0]-m[0]*T,b[1]-m[1]*T],[A[0]-m[0]*T,A[1]-m[1]*T]],i%2?"#7b5232":"#86593a","#24150a",.03);
      v2tron(g,a[0]+m[0]*.05,a[1]+m[1]*.05,.035,"#1a1008")}
    v2duong(g,[[B-.12,C],[B+.03,C],[B+.03,C+.85],[B-.12,C+.85]],"#a8774a","#2f1c0d",.03);
    v2net(g,B-.22,dy,B-.22,C+.95,"#4a2f18",.1);v2net(g,B-.3,C+.9,B+.08,C+.9,"#3a2414",.1)};
  van();g.save();g.scale(-1,1);van();g.restore();
  v2duong(g,[[-.22,-.45],[.22,-.45],[.22,.05],[-.22,.05]],"#4a2f18","#1a1008",.03);
  // mai tron do nhin tu dau mai
  const bm=dy+.05;
  g.beginPath();g.ellipse(0,bm,1.55,1.85,0,0,Math.PI);g.fillStyle="rgba(40,20,12,.5)";g.fill();
  g.beginPath();g.ellipse(0,bm,1.7,2,0,0,Math.PI);g.ellipse(0,bm,1.55,1.85,0,Math.PI,0,true);g.closePath();g.fillStyle="#b23a26";g.fill();g.strokeStyle="#4a120a";g.lineWidth=.03;g.stroke();
  v2nguoi(g,.35,bm,"chihuy","cung",-1,.4,t);v2nguoiNgoi(g,-.7,bm,"ao2",1,2.3,t);
  v2nguoi(g,B-.6,bm,"giap",o.tanCong?"ban":"cung",1,1.1,t);v2nguoi(g,-B+.6,bm,"ao1",o.tanCong?"ban":"giao",-1,2.6,t);
  // mat nuoc ngoai man
  v2net(g,-B-5,mon,-B+.05,mon,"#4f7f8c",.06);v2net(g,B-.05,mon,B+5,mon,"#4f7f8c",.06);
  g.restore();
}

// Vet thung day thuyen do coc dam, nhin tu ben canh. o={x,y(tam vet),rong(1.4),gio}. Cung mau go va nuoc voi than thuyen. DOAN hinh dang.
function veVetThungV4(g,o){
  const w=(o.rong||1.4)/2,t=o.gio||0,go="#7b5232",go2="#a06b40",toi="#3a2210",nuoc="#9cc0c8";
  g.save();g.translate(o.x||0,o.y||0);
  const lo=[[-w,.02],[-w*.78,.3],[-w*.45,.26],[-w*.2,.38],[w*.1,.25],[w*.42,.33],[w*.8,.22],[w,-.04],[w*.72,-.26],[w*.35,-.2],[w*.05,-.34],[-w*.3,-.22],[-w*.7,-.28]];
  v2duong(g,lo,"#2a1a0e");
  v2duong(g,lo.map(p=>[p[0]*.8,p[1]*.7]),"#1d1209");
  for(const [x0,x1,x2,h1,c] of [[-w*.78,-w*.62,-w*.55,.5,go],[-w*.2,-w*.02,.0,.42,go2],[w*.42,w*.5,w*.7,.55,go],[-w*.45,-w*.55,-w*.9,-.38,go2],[w*.35,w*.55,w*.78,-.4,go]]){
    const d=h1>0?1:-1;v2duong(g,[[x0,d*.26],[x1+d*0,d*.26+h1*.55],[x2,d*(.26+Math.abs(h1))],[x1+.1,d*.3]],c,toi,.03)}
  v2vet(g,lo.concat([lo[0]]),toi,.03);
  for(let i=0;i<10;i++){const u=(t*.9+i*.19)%1,d=(i%2?1:-1)*(.1+(i%5)*.1),x=d*(.4+u*1.2)*w*1.6,y=-.3-u*.5+Math.sin(u*Math.PI)*.3;v2tron(g,x,y,.04*(1-u*.5),nuoc)}
  v2vet(g,[[-w*.3,-.3],[-w*.55,-.5],[-w*.9,-.55]],nuoc,.035);v2vet(g,[[w*.3,-.3],[w*.55,-.5],[w*.9,-.55]],nuoc,.035);
  g.restore();
}
window.veThuyenNguyenV4=veThuyenNguyenV4;window.veMatCatThuyenNguyenV4=veMatCatThuyenNguyenV4;window.veVetThungV4=veVetThungV4;})();
