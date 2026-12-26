# zrzuty interfejsu: bash test/ui.sh <nazwa> <w> <h>
D="for(const k of ['w'])g.keys.add(k);g.step(170);g.keys.add('d');g.step(30);g.keys.delete('w');g.step(8);g.keys.add('w');g.step(55);g.draw()"
node test/shot.cjs $1 "[{n:'menu',js:\`g.step(3);g.draw()\`},{n:'jazda',js:\`g.setTime('dusk');g.play();g.keys.add('w');g.step(130);g.draw()\`},{n:'drift',js:\`$D;return [g.phys.beta*57,g.phys.sliding,g.phys.kmh]\`},{n:'kolko',js:\`g.step(280);g.draw();return [g.phys.donut,g.phys.spun]\`}]" $2 $3 1 2
