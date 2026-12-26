#!/bin/bash
# Buduje: app/www (gra w jednym folderze, bez sieci), dist/oslo-drift.apk (Android), dist/pwa (strona do dodania na ekran początkowy)
set -e; cd "$(dirname "$0")/.."; unset JAVA_TOOL_OPTIONS
W=app/www; O=app/out; rm -rf $W $O dist/pwa; mkdir -p $W $O/classes $O/stubs dist
node_modules/.bin/esbuild js/main.js --bundle --minify --external:./jolt.js --format=iife --target=chrome80,safari15 --outfile=$W/game.js --log-level=warning
cp app/web/*.woff2 app/web/OFL.txt $W/
cp js/jolt.js $W/jolt.js
python3 - <<'PY'
import re
s=open('index.html').read()
face=''.join("@font-face{font-family:'Familjen Grotesk';font-weight:%s;font-display:block;src:url(familjen-grotesk-%s-%s-normal.woff2) format('woff2');unicode-range:%s}"%(w,n,w,u) for w in ('500','700') for n,u in (('latin','U+0000-00FF,U+0131,U+2000-206F,U+20AC,U+2122'),('latin-ext','U+0100-02BA,U+1E00-1EFF')))
face+="@font-face{font-family:'Big Shoulders Display';font-weight:900;font-display:block;src:url(big-shoulders-display-latin-900-normal.woff2) format('woff2')}"
s=re.sub(r'<link rel="(preconnect|stylesheet)"[^>]*>\n','',s); s=re.sub(r'<script type="importmap">.*?</script>\n','',s); s=re.sub(r'<meta name="claude:search"[^>]*>\n','',s)
s=s.replace('<style>','<style>'+face,1).replace('<script type="module" src="js/main.js"></script>','<script src="game.js"></script>')
assert 'https://' not in s
open('app/www/index.html','w').write(s)
pwa='<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icon-180.png">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="Oslo Drift">\n<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<style>'
import os,shutil; shutil.copytree('app/www','dist/pwa')
open('dist/pwa/index.html','w').write(s.replace('<style>',pwa,1).replace('<script src="game.js">',"<script>(s=>{if(!s)return;const had=!!s.controller,again=()=>document.body.className==='play'?setTimeout(again,1500):location.reload();let done=0;s.addEventListener('controllerchange',()=>{if(had&&!done){done=1;again()}});s.register('sw.js',{updateViaCache:'none'}).then(r=>document.addEventListener('visibilitychange',()=>document.hidden||r.update().catch(()=>{}))).catch(()=>{})})(navigator.serviceWorker)</script>\n<script src=\"game.js\">"))
open('dist/pwa/manifest.webmanifest','w').write('{"name":"Oslo Drift","short_name":"Oslo Drift","lang":"pl","start_url":"./","scope":"./","display":"fullscreen","orientation":"landscape","background_color":"#0d1114","theme_color":"#0d1114","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]}')
import hashlib
v=hashlib.sha256(open('app/www/game.js','rb').read()+s.encode()).hexdigest()[:10]
files=sorted(f for f in os.listdir('app/www') if f!='OFL.txt')
open('dist/pwa/sw.js','w').write("const V='oslo-%s',F=%r.concat('./');addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});"%(v,files))
from PIL import Image
I=Image.open('app/web/icon.png').convert('RGB')
for n in (180,192,512): I.crop([int(I.width*k) for k in (.10,.10,.90,.90)]).resize((n,n),Image.LANCZOS).save(f'dist/pwa/icon-{n}.png')
for d,k in (('mdpi',1),('hdpi',1.5),('xhdpi',2),('xxhdpi',3),('xxxhdpi',4)):
    p=f'app/android/res/mipmap-{d}'; os.makedirs(p,exist_ok=True); I.resize((int(108*k),)*2,Image.LANCZOS).save(p+'/icon_bg.png')
PY
[ -z "$PWA" ] || { ls dist/pwa; exit 0; } # PWA=1: tylko strona, bez Androida
J=/usr/lib/android-sdk/platforms/android-23/android.jar
javac -nowarn --release 8 -cp $J -d $O/stubs app/android/stubs/android/webkit/*.java 2>&1 | grep -v "warning\|^$" || true
javac -Xlint:-options --release 8 -cp $J:$O/stubs -d $O/classes app/android/src/pl/oslodrift/*.java
dalvik-exchange --dex --min-sdk-version=26 --output=$O/classes.dex $O/classes
mkdir -p $O/assets; cp -r $W $O/assets/www
aapt package -f -M app/android/AndroidManifest.xml -S app/android/res -A $O/assets -I $J -F $O/u.apk
(cd $O && aapt add -k u.apk classes.dex >/dev/null)
zipalign -f -p 4 $O/u.apk $O/a.apk
K=app/key/oslo.p12; [ -f $K ] || { mkdir -p app/key; keytool -genkeypair -storetype PKCS12 -keystore $K -storepass oslodrift -alias oslo -keyalg RSA -keysize 2048 -validity 12000 -dname "CN=Oslo Drift" 2>/dev/null; }
apksigner sign --ks $K --ks-pass pass:oslodrift --ks-key-alias oslo --min-sdk-version 26 --out dist/oslo-drift.apk $O/a.apk
rm -f dist/*.idsig; apksigner verify --min-sdk-version 26 --verbose dist/oslo-drift.apk | head -5; ls -la dist $W
