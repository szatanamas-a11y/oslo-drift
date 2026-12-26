[{n:'menu',js:'g.draw()'},{n:'tram',js:'g.play();const t=g.traffic.tm[0][0],p=g.phys;const y=t.rotation.y;g.step(1);p.reset(t.position.x-Math.sin(y)*46+Math.cos(y)*-3.4,t.position.z-Math.cos(y)*46+Math.sin(y)*3.4,y);g.chase.reset();g.keys.add("arrowup");g.step(75);g.draw();return g.info()'},
{n:'quay',js:'const o=g.C.opera,W=(a,c,y)=>[o.o[0]+o.u[0]*a+o.v[0]*c,y,o.o[1]+o.u[1]*a+o.v[1]*c];g.setCam(W(-62,9,.5),W(-46,-1,-.8),62)'},
{n:'slope',js:'const o=g.C.opera,W=(a,c,y)=>[o.o[0]+o.u[0]*a+o.v[0]*c,y,o.o[1]+o.u[1]*a+o.v[1]*c];g.setCam(W(10,92,2.6),W(16,104,-1.4),58)'}]
