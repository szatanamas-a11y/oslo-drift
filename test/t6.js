[{n:'1',js:'g.play();g.keys.add("arrowup");g.step(150);g.draw();'},
{n:'2',js:'g.keys.add("arrowright");g.keys.add(" ");g.step(24);g.keys.delete(" ");g.step(26);g.draw();return [g.phys.kmh,g.phys.beta*57,g.chase.latOut/g.chase.halfW,g.info()]'},
{n:'3',js:'const p=g.phys,n=g.C.node(7,4),m=g.C.node(6,4);p.reset(n[0]-8,n[1]+2.5,Math.atan2(m[0]-n[0],m[1]-n[1]));g.chase.reset();g.keys.delete("arrowright");g.step(190);g.draw()'},
{n:'4',js:'const p=g.phys,n=g.C.node(6,3),m=g.C.node(5,3);p.reset(n[0]-8,n[1]-3,Math.atan2(m[0]-n[0],m[1]-n[1]));g.chase.reset();g.step(120);g.keys.add("arrowleft");g.keys.add(" ");g.step(30);g.draw()'},
{n:'5',js:'g.setTime("night");g.keys.delete("arrowleft");g.keys.delete(" ");const p=g.phys,n=g.C.node(3,4),m=g.C.node(4,4);p.reset(n[0]+8,n[1]+2,Math.atan2(m[0]-n[0],m[1]-n[1]));g.chase.reset();g.step(200);g.draw()'},
{n:'6',js:'g.setTime("dawn");const p=g.phys,n=g.C.node(1,3),m=g.C.node(3,3);p.reset(n[0]+8,n[1]+2,Math.atan2(m[0]-n[0],m[1]-n[1]));g.chase.reset();g.step(150);g.draw()'}]
