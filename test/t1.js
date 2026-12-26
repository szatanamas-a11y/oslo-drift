[{n:'menu',js:'g.draw();return g.info()'},
{n:'side',js:'const p=g.phys;const f=[Math.sin(p.yaw),Math.cos(p.yaw)];g.setCam([p.x-f[1]*2.6,1.0,p.z+f[0]*2.6],[p.x,.72,p.z],42);document.getElementById("menu").style.display="none"'},
{n:'sideL',js:'const p=g.phys;const f=[Math.sin(p.yaw),Math.cos(p.yaw)];g.setCam([p.x+f[1]*2.3+f[0]*1.2,1.1,p.z-f[0]*2.3+f[1]*1.2],[p.x,.72,p.z],42)'},
{n:'ride',js:'document.getElementById("menu").style.display="";g.play();g.keys.add("arrowup");g.step(200);g.draw();return [g.phys.kmh,g.info()]'},
{n:'drift',js:'g.keys.add("arrowright");g.keys.add(" ");g.step(28);g.keys.delete(" ");g.step(30);g.draw();return [g.phys.kmh,g.phys.beta,g.chase.latOut/g.chase.halfW]'}]
