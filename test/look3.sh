# plansza projektu 3: bash test/look3.sh
ONLY=4 DPR=2 bash test/looks.sh
sed -n '/^<!doctype/,/^H$/p' test/looks.sh | sed '$d' | sed '/^<div class=c/d; s/repeat(3,auto)/auto/' > shots/look3.html
echo '<div class=c><div class=p><div class=i style="background-image:url(lk4-f.png)"></div><div class=i style="background-image:url(lk4-s.png)"></div><div class=i style="background-image:url(lk4-b.png)"></div></div><h2>3. Lakierowana czerń, od nowa</h2></div>' >> shots/look3.html
node -e "const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1228,height:1000},deviceScaleFactor:2});await p.goto('file://$PWD/shots/look3.html');await p.waitForTimeout(400);await p.screenshot({path:'shots/postac-3.jpg',quality:92,type:'jpeg',fullPage:true});await b.close()})()"
