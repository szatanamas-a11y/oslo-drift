package pl.oslodrift;

import android.app.Activity;
import android.content.Context;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.os.Vibrator;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import java.io.IOException;
import java.lang.reflect.Method;

/** Pełnoekranowa powłoka gry: pliki leżą w aplikacji, sieć nie jest potrzebna. */
public class MainActivity extends Activity {
    static final String HOST = "oslodrift.game";
    private FrameLayout root;
    private WebView web;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON | WindowManager.LayoutParams.FLAG_FULLSCREEN);
        if (Build.VERSION.SDK_INT >= 28) {
            // obraz także pod wycięciem na aparat (LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES)
            try {
                WindowManager.LayoutParams lp = getWindow().getAttributes();
                WindowManager.LayoutParams.class.getField("layoutInDisplayCutoutMode").setInt(lp, 1);
                getWindow().setAttributes(lp);
            } catch (Exception e) { /* zostaje czarny pasek przy wycięciu */ }
        }
        root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(13, 17, 20));
        setContentView(root);
        getWindow().getDecorView().setOnSystemUiVisibilityChangeListener(new View.OnSystemUiVisibilityChangeListener() {
            @Override public void onSystemUiVisibilityChange(int v) { if ((v & View.SYSTEM_UI_FLAG_FULLSCREEN) == 0) hideBars(); }
        });
        openGame();
        hideBars();
    }

    private void openGame() {
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(13, 17, 20));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        web.setHapticFeedbackEnabled(false);
        web.setLongClickable(false);
        web.setOnLongClickListener(new View.OnLongClickListener() { @Override public boolean onLongClick(View v) { return true; } });
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Bridge(this), "OsloApp");
        web.setWebViewClient(new Client());
        root.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        web.loadUrl("https://" + HOST + "/index.html");
    }

    private void hideBars() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override public void onWindowFocusChanged(boolean focus) { super.onWindowFocusChanged(focus); if (focus) hideBars(); }

    @Override protected void onPause() {
        if (web != null) { web.evaluateJavascript("window.__back&&window.__back()", null); web.onPause(); }
        super.onPause();
    }

    @Override protected void onResume() { super.onResume(); if (web != null) web.onResume(); hideBars(); }

    @Override protected void onDestroy() { if (web != null) { root.removeView(web); web.destroy(); web = null; } super.onDestroy(); }

    /** Wstecz: w czasie jazdy pauza, w menu wyjście. */
    @Override public void onBackPressed() {
        if (web == null) { finish(); return; }
        web.evaluateJavascript("!!(window.__back&&window.__back())", new ValueCallback<String>() {
            @Override public void onReceiveValue(String paused) { if (!"true".equals(paused)) finish(); }
        });
    }

    private class Client extends WebViewClient {
        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            if (!HOST.equals(r.getUrl().getHost())) return null;
            String path = r.getUrl().getPath();
            if (path == null || path.length() < 2) path = "/index.html";
            try { return new WebResourceResponse(mime(path), path.endsWith(".woff2") || path.endsWith(".png") ? null : "utf-8", getAssets().open("www" + path)); }
            catch (IOException e) { return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", null, new java.io.ByteArrayInputStream(new byte[0])); }
        }
        @SuppressWarnings("deprecation")
        @Override public boolean shouldOverrideUrlLoading(WebView v, String url) { return !url.startsWith("https://" + HOST + "/"); }
        /** API 26+: gdy system zabije proces grafiki, gra otwiera się od nowa zamiast zamknąć aplikację. */
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            if (v == web) { root.removeView(web); web.destroy(); web = null; openGame(); }
            return true;
        }
    }

    static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".woff2")) return "font/woff2";
        if (p.endsWith(".png")) return "image/png";
        return "application/octet-stream";
    }

    /** Most wibracji: czas w ms i siła 1-255. */
    public static class Bridge {
        private final Vibrator vib;
        private Method oneShot, play;
        private boolean amp;
        Bridge(Context c) {
            vib = (Vibrator) c.getSystemService(Context.VIBRATOR_SERVICE);
            try {
                Class<?> fx = Class.forName("android.os.VibrationEffect");
                oneShot = fx.getMethod("createOneShot", long.class, int.class);
                play = Vibrator.class.getMethod("vibrate", fx);
                amp = (Boolean) Vibrator.class.getMethod("hasAmplitudeControl").invoke(vib);
            } catch (Exception e) { oneShot = null; }
        }
        @SuppressWarnings("deprecation")
        @JavascriptInterface public void vibrate(int ms, int strength) {
            if (vib == null || !vib.hasVibrator()) return;
            int a = Math.max(1, Math.min(255, strength));
            // silnik bez regulacji siły: słabszy impuls to krótszy impuls
            long t = Math.max(5, Math.min(500, amp ? ms : Math.round(ms * (0.3 + 0.7 * a / 255.0))));
            try { if (oneShot != null) play.invoke(vib, oneShot.invoke(null, t, amp ? a : -1)); else vib.vibrate(t); }
            catch (Exception e) { vib.vibrate(t); }
        }
    }
}
