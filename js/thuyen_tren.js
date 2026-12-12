// Bạch Đằng 1288 • CHƯA DUYỆT. Mét, +x về mũi, +y xuống.
// Màu và mô típ theo hai bản v4, quy-chieu/1,3,5 và hình Trà gửi.
// DOAN cho cả hai mẫu: đường hình mặt bằng, vị trí, tỉ lệ và số chi tiết
// không ghi trong đề, mối ghép, vân, dây, ánh sáng, nhịp chèo, gió và bọt.
// DOAN: cờ chàm, kiểu búi thấp và sắc xám khi bắt theo chỉ dẫn bản thử.
(() => {
  'use strict';
  const ink='#2b1a0c', skin='#7b4a2b', shade='rgba(35,19,9,.34)', cache=new Map();
  function paint(g,f,c,w){
    if(f){g.fillStyle=f;g.fill()}
    if(c){g.strokeStyle=c;g.lineWidth=w;g.stroke()}
  }
  function line(g,c,w,...p){
    g.beginPath();g.moveTo(p[0],p[1]);
    for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);
    paint(g,null,c,w)
  }
  function shape(g,d,f,c=ink,w=.05){
    const p=new Path2D(d);
    if(f){g.fillStyle=f;g.fill(p)}
    if(c){g.strokeStyle=c;g.lineWidth=w;g.stroke(p)}
    return p
  }
  function oval(g,x,y,r,h,f,c,w=.035){
    g.beginPath();g.ellipse(x,y,r,h,0,0,Math.PI*2);paint(g,f,c,w)
  }
  function box(g,x,y,a,b,f,c,w=.05){
    g.fillStyle=f;g.fillRect(x,y,a,b);
    if(c){g.strokeStyle=c;g.lineWidth=w;g.strokeRect(x,y,a,b)}
  }
  function grad(g,h,...colors){
    const z=g.createLinearGradient(0,-h,0,h);
    colors.forEach((c,i)=>z.addColorStop(i/(colors.length-1),c));return z
  }
  function sides(g,fn){
    for(const s of [-1,1]){g.save();g.scale(1,s);fn(s);g.restore()}
  }
  // Ba mức phân giải dùng chung cho mọi thuyền.
  function layer(g,key,w,h,draw){
    const m=g.getTransform(), px=Math.hypot(m.a,m.b);
    const r=px<10?12:px<34?40:90;
    key+= '/'+r;
    let a=cache.get(key);
    if(!a){
      a=document.createElement('canvas');a.width=Math.ceil(w*r);a.height=Math.ceil(h*r);
      const b=a.getContext('2d');b.translate(a.width/2,a.height/2);b.scale(a.width/w,a.height/h);
      b.lineJoin=b.lineCap='round';draw(b);cache.set(key,a)
    }
    g.drawImage(a,-w/2,-h/2,w,h)
  }
  function deck(g,d,v,gold){
    g.save();g.translate(v?.065:.16,v?.12:.32);shape(g,d,'#18362f55',null);g.restore();
    const path=shape(g,d,v?'#86562f':'#7b5232',ink,v?.105:.2);
    g.save();g.clip(path);
    const h=v?.9:3.3,l=v?6:16,b=v?.18:.33;
    box(g,-l,-h,2*l,2*h,v?grad(g,h,'#5c3a1d',gold?'#e7b869':'#a06c3e','#86562f','#5c3a1d'):
      grad(g,h,'#53321e','#b9935f','#c49b68','#9b6b3d','#58331e'));
    for(let i=0;i<2*h/b;i++){
      const y=i*b-h;
      line(g,'#4e3018',b*.1,-l,y,l,y);
      line(g,'#ffe1a566',b*.065,-l,y+.035,l,y+.035);
      for(let x=-l+i*1.67%4;x<l;x+=4){
        line(g,'#503015aa',b*.1,x,y,x,y+b);
        oval(g,x+.09,y+b*.55,b*.07,b*.07,ink);
        for(let j=1;j<=3;j++){
          const u=x+.22+j*.15;
          line(g,'#61381766',b*.047,u,y+b*j/5,u+1,y+b*(j+.24)/5,u+2.2+.6*Math.sin(x+j),y+b*j/5)
        }
        oval(g,x+1.3,y+b*.72,b*.53,b*.095,null,'#734322',b*.05)
      }
    }
    for(const [w,c] of v?[[.35,ink],[.25,gold?'#edbf73':'#b07a48'],[.065,ink]]:
      [[1.49,ink],[1.32,'#a8774a'],[1.04,'#1d1612'],[.61,'#b8452a'],[.16,ink]]){
      g.strokeStyle=c;g.lineWidth=w;g.stroke(path)
    }
    g.restore()
  }
  function soldier(g,x,y,type,angle){
    g.save();g.translate(x,y);g.rotate(angle);
    if(type===2)g.scale(1.35,1.35);
    const coat=['#3f6b5a','#7a3b22','#9e2a1e'][type];
    oval(g,-.06,.12,.45,.51,shade);
    oval(g,-.09,0,.29,.39,coat,ink);
    sides(g,()=>{
      line(g,ink,.21,0,.32,.29,.37,.45,.17);
      line(g,coat,.15,0,.32,.29,.37,.45,.17);
      oval(g,.46,.15,.072,.068,'#d6a77a',ink,.02);
      if(type){
        box(g,-.21,.13,.39,.29,type===2?'#c9a24a':'#b08a3e',ink,.028);
        for(let i=1;i<4;i++)line(g,'#6b4f1e',.021,-.21,.13+i*.07,.18,.13+i*.07);
        for(let i=0;i<4;i++)oval(g,-.16+i*.095,.17,.014,.014,'#ffe19b')
      }
    });
    oval(g,.15,0,.18,.16,'#d6a77a',ink);
    oval(g,.04,0,.23,.225,type?'#4d4a46':'#6e4b2b',ink);
    oval(g,.05,-.04,.15,.14,type?'#857c6c':'#a8322a',ink,.022);
    if(type){
      line(g,'#e3bd74',.029,.23,0,-.14,0);
      shape(g,'M.08 0 Q-.12 -.21 -.52 -.04 L-.33 0 L-.45 .09 Q-.1 .17 .08 0','#c62f22','#642114',.022);
      oval(g,.04,0,.05,.05,'#ffcb70')
    }
    g.restore()
  }
  function junk(g,bat){
    shape(g,'M-15 0L-17.6 -.29V.29Z','#7b5232',ink,.09);
    line(g,ink,.13,-16.5,-.19,-16.5,.19);
    deck(g,'M-16 -2.32C-10 -3.65 5 -3.56 10 -2.55Q13.4 -1.83 16 0Q13.4 1.83 10 2.55C5 3.56 -10 3.65 -16 2.32Z',false);
    sides(g,s=>{
      for(let i=0;i<=48;i++){
        const x=-14.8+.53*i,y=2.7-.0038*(x+2)**2;
        line(g,ink,i%4?.04:.14,x,y-.21,x,y+.2);
        if(!(i%4))oval(g,x,y,.085,.085,'#d7a361',ink)
      }
      for(let i=0;i<9;i++)soldier(g,-8.55+i*2.06,1.83,i%3?1:0,.36*s);
      soldier(g,10.5,1.08,1,-.5);
      for(const x of [-5.8,6.4])for(const q of [-1,1])
        line(g,'#392512',.045,x,0,x+q*3.5,2.57);
      if(bat)for(let i=0;i<3;i++)line(g,'#d0a468',.085,-8,2.29+i*.1,1,2.29+i*.1)
    });
    box(g,-15.3,-1.66,5.3,3.96,shade);
    box(g,-15.55,-1.97,5.22,3.94,'#b9935f',ink,.13);
    for(let x=-15.3;x<-10.35;x+=.32){
      line(g,'#75502d',.04,x,-1.95,x,1.95);
      line(g,'#e1be86',.03,x+.05,-1.95,x+.05,1.95)
    }
    sides(g,()=>{
      line(g,ink,.14,-15.55,1.62,-10.33,1.62);
      for(let x=-15.4;x<-10.3;x+=.66)oval(g,x,1.62,.106,.106,'#b77e43',ink);
      soldier(g,-14.45,1,1,.32)
    });
    soldier(g,-12.66,0,2,0);
    box(g,-2.38,-1.03,5.14,2.7,shade);
    box(g,-2.6,-1.29,5.2,2.58,grad(g,1.29,'#86251a','#d85c42','#ec8059','#ba3827','#701b11'),ink,.105);
    for(let i=-3;i<=3;i++){
      const y=i*.37;
      line(g,'#782316',.047,-2.58,y,2.58,y);
      line(g,'#ffac7666',.034,-2.58,y+.05,2.58,y+.05)
    }
    for(let x=-2.45;x<2.6;x+=.82)line(g,'#6e1c12',.064,x,-1.28,x,1.28);
    g.translate(12.44,0);
    oval(g,.14,.15,1,1,shade);
    oval(g,0,0,.88,.88,'#81512e',ink,.1);
    oval(g,0,0,.71,.71,'#442918','#d7a161',.06);
    for(let i=0;i<8;i++){
      g.rotate(Math.PI/4);line(g,ink,.17,0,0,1.13,0);line(g,'#b98548',.09,0,0,1.12,0)
    }
    oval(g,0,0,.23,.23,'#d0a468',ink,.08);oval(g,0,0,.09,.09,ink)
  }
  function sail(g){
    box(g,-4.42,-1.04,9,2.69,shade);
    box(g,-4.55,-1.35,9.1,2.7,grad(g,1.35,'#ab905d','#e1ce9f','#cdb784','#a38955'),ink,.12);
    for(let i=-54;i<=54;i++){
      const x=i*.082;
      line(g,i%2?'#80623770':'#fff0c575',.022,x,-1.32,x,1.32)
    }
    for(let i=-3;i<=3;i++){
      const y=i*.435;
      line(g,'#4a3420',.105,-4.66,y,0,y+.08,4.66,y);
      line(g,'#b18a51',.026,-4.62,y-.03,0,y+.05,4.62,y-.03);
      for(const x of [-4.32,-1.86,1.86,4.32])line(g,'#72542e',.048,x-.05,y-.09,x+.05,y+.15)
    }
    line(g,ink,.25,0,-1.49,0,1.49);line(g,'#996235',.13,0,-1.48,0,1.48);
    for(const y of [-1.33,1.33])line(g,'#48301d',.038,-4.54,y,0,0,4.54,y)
  }
  function rower(g,x,y){
    g.save();g.translate(x,y);
    oval(g,.09,.05,.44,.29,shade);
    sides(g,()=>{
      line(g,ink,.134,0,.1,.39,.12,.5,.15);
      line(g,skin,.096,0,.1,.39,.12,.5,.15);
      oval(g,.51,.15,.086,.053,'#a36a42',ink,.018)
    });
    oval(g,-.06,0,.22,.186,'#4b3423',ink);
    line(g,'#977052',.029,-.19,-.136,-.15,.14);
    oval(g,.066,0,.16,.274,skin,ink);
    oval(g,.095,0,.12,.226,'#ac6d43');
    oval(g,.17,0,.138,.132,skin,ink,.02);
    oval(g,.111,0,.139,.135,'#16100b',ink,.018);
    oval(g,-.027,0,.073,.065,'#16100b','#59361f',.014);
    line(g,'#60422c',.017,.036,-.076,.119,-.102,.177,-.078);
    g.restore()
  }
  function boat(g,gold){
    deck(g,'M-6 0 Q-5.33 -.91 -2.87 -.89 Q3.85 -1.02 5.65 0 Q3.85 1.02 -2.87 .89 Q-5.33 .91 -6 0',true,gold);
    for(let i=0;i<7;i++){
      const x=-3.48+i*1.1;
      box(g,x-.2,-.745,.29,1.49,gold?'#efc579':'#b07a48',ink,.036);
      sides(g,()=>{
        oval(g,x-.06,.699,.032,.032,ink);
        rower(g,x,.365)
      })
    }
    line(g,ink,.105,-4.38,.16,-6.47,1.05);
    line(g,'#8a6a42',.061,-4.38,.16,-6.47,1.05);
    shape(g,'M-5.9 .81 Q-6.43 .86 -6.69 1.14 Q-6.25 1.15 -5.9 .81','#7a5a36',ink,.03);
    rower(g,-4.8,0);
    line(g,skin,.081,-4.75,.21,-4.43,.18);
    // DOAN: mặt trên mõm rồng và cặp sừng chạm đối xứng.
    shape(g,'M4.36 0L4.91 -.24 5.43 -.29 5.72 -.16 5.96 -.18 Q6.12 0 5.96 .18 L5.72 .16 5.43 .29 4.91 .24Z','#93603a',ink,.049);
    sides(g,()=>{
      shape(g,'M5.48 .2 Q5.11 .44 4.74 .35L4.94 .27 4.64 .18Q5.1 .21 5.27 .09','#b07a48',ink,.035);
      oval(g,5.47,.154,.099,.064,'#c49a62',ink,.024);
      oval(g,5.51,.15,.037,.042,ink);
      oval(g,5.9,.09,.048,.028,ink);
      line(g,'#d1995c',.028,5.05,.05,5.35,.063,5.73,.04)
    });
    for(let i=0;i<4;i++)line(g,'#4e3018',.026,4.59+i*.14,-.12,4.7+i*.14,0,4.59+i*.14,.12)
  }
  function flag(g,x,y,t,len,h,color,disk){
    g.save();g.translate(x,y);
    const wave=u=>u*(.34+.22*Math.sin(6*u-4*t));
    g.beginPath();
    for(const s of [-1,1])for(let j=0;j<=14;j++){
      const u=s<0?j/14:1-j/14;
      g.lineTo(-len*u,h*(wave(u)+s*(.5-.31*u)))
    }
    g.closePath();paint(g,color,ink,h*.052);
    line(g,'#fff3bb77',h*.047,-len*.045,-h*.41,-len*.045,h*.41);
    if(disk)oval(g,-len*.21,h*wave(.21),h*.259,h*.259,disk);
    oval(g,0,0,h*.128,h*.128,'#c99c55',ink,h*.05);g.restore()
  }
  // DOAN: trục chèo mỗi mạn và độ dài phần cán trong lòng thuyền.
  function oars(g,v,t,moving){
    const a=moving?.39*Math.sin(t*3.5):-.49;
    const u=Math.sin(a),c=Math.cos(a),step=v?1.1:2.06,n=v?7:9;
    const pivot=v?.75:2.69,base=v?-3.12:-8.22;
    sides(g,()=>{
      g.translate(base,pivot);
      g.transform(1,0,u,c,0,0);
      const w=(n-1)*step;
      g.translate(w/2,v?.62:3.3);
      layer(g,v?'dam':'cheo',w+(v?.4:.88),v?2.7:9.6,b=>{
        b.translate(-w/2,v?-.62:-3.3);
        for(let i=0;i<n;i++){
          b.save();b.translate(i*step,0);
          const end=v?1.66:7.8;
          line(b,ink,v?.086:.21,0,v?-.62:-1.2,0,end);
          line(b,v?'#8a6a42':'#d0a468',v?.048:.13,0,v?-.62:-1.2,0,end);
          shape(b,v?'M0 1.06 Q-.143 1.37 -.048 1.66H.048Q.143 1.37 0 1.06':
            'M-.08 6.22L-.272 7.56L-.21 7.8H.21L.272 7.56L.08 6.22Z',v?'#7a5a36':'#dcb479',ink,v?.026:.07);
          line(b,'#5a3f22',v?.018:.045,0,v?1.14:6.3,0,end-.06);
          oval(b,0,0,v?.058:.148,v?.044:.109,'#cda36b',ink);
          b.restore()
        }
      });
      g.translate(-w/2,v?-.62:-3.3);
      if(moving){
        g.beginPath();
        for(let i=0;i<n;i++){
          const x=i*step,y=(v?1.59:7.63)+.06*Math.cos(t*3.5);
          const r=v?.17:.43;
          g.moveTo(x+r,y);g.ellipse(x,y,r,r*.56,0,0,Math.PI*1.54)
        }
        paint(g,null,'#f6ffebbb',v?.036:.104)
      }
    });
    if(v)sides(g,()=>{
      for(const [dx,y] of [[0,.16],[.005,.57]]){
        const d=(y-pivot)/c;
        g.beginPath();
        for(let i=0;i<n;i++){
          const x=base+i*step;
          g.moveTo(x-.285,y);
          g.lineTo(x-.169+d*u*.45,y+(y>.36?.073:-.065));
          g.lineTo(x+d*u+dx,y)
        }
        paint(g,null,ink,.119);paint(g,null,skin,.084);paint(g,null,'#bc8051',.032)
      }
    })
  }
  function wake(g,v,t){
    g.save();if(v)g.scale(.375,.29);
    sides(g,()=>{
      const k=.22*Math.sin(3*t);
      shape(g,'M16 0Q13 3 8 3.58T-17 4.48Q-7 3.28 4 3.27Q11 3.28 16 0','#efffea75',null);
      g.translate(0,k);
      shape(g,'M15.88 .53Q12.7 3.7 5 3.94M2 4Q-5 4.15 -13 4.6M-10 5L-18 5.52',null,'#fcffefac',.105);
      for(let i=0;i<9;i++)oval(g,10-i*3.2,4.2+.42*Math.sin(i*13+t*3),.26,.078,'#f8ffec96')
    });g.restore()
  }
  function veThuyenNguyenTren(g,o={}){
    const t=o.gio||0,k=(o.dai||32)/32,bat=!!o.bat,move=o.cheo&&!bat;
    g.save();g.scale(k,k);g.lineJoin=g.lineCap='round';
    if(move)wake(g,false,t);
    layer(g,bat?'bat':'nguyen',36,8,b=>{
      junk(b,bat);
      if(bat){
        b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='source-atop';
        box(b,0,0,b.canvas.width,b.canvas.height,'#c4ccca80')
      }
    });
    if(!bat)oars(g,false,t,move);
    for(const x of [-5.8,6.4]){
      g.save();g.translate(x,0);g.rotate(-.43+.048*Math.sin(t*1.4+x));
      if(x>0)g.scale(.85,.88);
      layer(g,'phen',9.8,3.6,sail);g.restore();
      const rear=x<0;
      flag(g,x,0,t+x,rear?3.2:3.8,rear?1.63:.89,bat?'#233f64':rear?'#b3261e':'#d9732b',bat?null:rear?'#1c1714':'#f2ead8')
    }
    g.restore()
  }
  function veThuyenVietTren(g,o={}){
    const t=o.gio||0,k=(o.dai||12)/12;
    g.save();g.scale(k,k);g.lineJoin=g.lineCap='round';
    if(o.cheo)wake(g,true,t);
    layer(g,o.vang?'vang':'viet',14,2.6,b=>boat(b,o.vang));
    oars(g,true,t,o.cheo);
    if(o.co!==false)flag(g,-5.03,-.13,t,1.48,.54,'#293e59');
    g.restore()
  }
  function veThuyenBatTren(g,o){veThuyenNguyenTren(g,{...o,bat:true})}
  window.THUYEN_TREN={veThuyenNguyenTren,veThuyenVietTren,veThuyenBatTren};
  Object.assign(window,window.THUYEN_TREN)
})();
