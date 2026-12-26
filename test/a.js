[{n:'menu',js:'g.draw()'},
{n:'ride',js:'g.play();const p=g.phys,n=g.C.node(8,2),m=g.C.node(8,3);p.reset(n[0]+2,n[1]+12,Math.atan2(m[0]-n[0],m[1]-n[1]));g.chase.reset();g.keys.add("arrowup");g.step(90);g.draw()'},
{n:'drift',js:'g.keys.add("arrowleft");g.keys.add(" ");g.step(26);g.keys.delete(" ");g.step(44);g.draw();return [g.phys.kmh,g.phys.beta*57,g.chase.latOut/g.chase.halfW]'},
{n:'opera',js:'g.keys.delete("arrowleft");const p=g.phys,o=g.C.opera;p.reset(o.o[0]-o.u[0]*32,o.o[1]-o.u[1]*32,Math.atan2(o.v[0],o.v[1]));g.chase.reset();g.step(170);g.draw();return [p.y,p.kmh]'}]
