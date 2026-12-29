package app.quetal;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowInsets;
import android.webkit.*;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;
import java.io.*;
import java.util.*;

/** Shows the offline web app in assets/www. Pages come only from the APK; the network is used only for accounts. */
public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final int MIC = 1;
    private WebView web;
    private PermissionRequest pending;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(0xff1d1a3a);
        root.addView(web);
        setContentView(root);
        // Android 15+ draws apps under the system bars: keep the page clear of the bars, camera cutout and keyboard.
        if (Build.VERSION.SDK_INT >= 35) root.setOnApplyWindowInsetsListener((v, in) -> {
            Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            v.setPadding(i.left, i.top, i.right, i.bottom);
            return WindowInsets.CONSUMED;
        });
        // Android 13+ delivers Back here; Android 16 no longer calls onBackPressed.
        if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!"https".equals(u.getScheme())) return null; // blob: and data:
                if (u.getHost() != null && u.getHost().endsWith(".supabase.co") && u.getPath() != null
                        && u.getPath().startsWith("/rest/v1/rpc/qt_")) return null; // account sign-in and progress
                if (HOST.equals(u.getHost()) && u.getPath() != null) {
                    try {
                        return new WebResourceResponse(mime(u.getPath()), "utf-8", getAssets().open("www" + u.getPath()));
                    } catch (IOException ignored) { }
                }
                return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found",
                        new HashMap<String, String>(), new ByteArrayInputStream(new byte[0]));
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (HOST.equals(r.getUrl().getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (Exception ignored) { }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public void onPermissionRequest(PermissionRequest req) {
                if (!Arrays.asList(req.getResources()).contains(PermissionRequest.RESOURCE_AUDIO_CAPTURE)) { req.deny(); return; }
                if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) grant(req);
                else { pending = req; requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, MIC); }
            }
        });
        web.loadUrl("https://" + HOST + "/index.html");
    }

    private static void grant(PermissionRequest r) { r.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE}); }

    @Override public void onRequestPermissionsResult(int code, String[] p, int[] res) {
        if (code != MIC || pending == null) return;
        if (res.length > 0 && res[0] == PackageManager.PERMISSION_GRANTED) grant(pending); else pending.deny();
        pending = null;
    }

    private static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".jpg")) return "image/jpeg";
        if (p.endsWith(".woff2")) return "font/woff2";
        return "application/octet-stream";
    }

    @Override public void onBackPressed() { back(); } // Android 12 and older
    private void back() {
        web.evaluateJavascript("goBack()", v -> { if (!"true".equals(v)) finish(); });
    }
    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
}
