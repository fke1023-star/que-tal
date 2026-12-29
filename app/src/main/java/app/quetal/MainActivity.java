package app.quetal;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.speech.*;
import android.webkit.*;
import java.io.*;
import java.util.*;
import org.json.JSONArray;

/** Shows the offline web app in assets/www. Pages come only from the APK; the network is used only for accounts.
 *  Speech is turned into text by the phone's own recogniser (class Ear); nothing is stored. */
public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final int MIC = 1, EAR = 2;
    private WebView web;
    private PermissionRequest pending;
    private final Ear ear = new Ear();

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        setContentView(web);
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
        web.addJavascriptInterface(ear, "EAR"); // only pages from this APK are ever loaded
        web.loadUrl("https://" + HOST + "/index.html");
    }

    private static void grant(PermissionRequest r) { r.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE}); }

    @Override public void onRequestPermissionsResult(int code, String[] p, int[] res) {
        if (code == EAR) {
            if (res.length > 0 && res[0] == PackageManager.PERMISSION_GRANTED) ear.listen(); else ear.tell("err", "9");
            return;
        }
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

    @Override public void onBackPressed() {
        web.evaluateJavascript("goBack()", v -> { if (!"true".equals(v)) finish(); });
    }
    @Override protected void onPause() { super.onPause(); ear.quiet(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onDestroy() { ear.close(); web.destroy(); super.onDestroy(); }

    /** Speech to text for hear.js. Calls back window.EARS(kind, value): "part" and "final" with a list of texts, "err" with a code. */
    private class Ear implements RecognitionListener {
        private SpeechRecognizer rec;
        private boolean asking; // the permission question pauses the activity

        @JavascriptInterface public boolean ok() { return SpeechRecognizer.isRecognitionAvailable(MainActivity.this); }
        @JavascriptInterface public void start() {
            runOnUiThread(() -> {
                if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) listen();
                else { asking = true; requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, EAR); }
            });
        }
        @JavascriptInterface public void stop() { runOnUiThread(() -> { if (rec != null) rec.stopListening(); }); }
        @JavascriptInterface public void cancel() { runOnUiThread(() -> { if (rec != null) rec.cancel(); }); }

        void listen() {
            asking = false;
            try {
                if (rec == null) { rec = SpeechRecognizer.createSpeechRecognizer(MainActivity.this); rec.setRecognitionListener(this); }
                Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
                i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
                i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "es-ES");
                i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, "es-ES");
                i.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, getPackageName());
                i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
                i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 3);
                i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 2500L); // time to think
                rec.startListening(i);
            } catch (RuntimeException e) { tell("err", "0"); }
        }
        void quiet() { if (rec != null && !asking) { rec.cancel(); tell("err", "5"); } }
        void close() { if (rec != null) { rec.destroy(); rec = null; } }
        void tell(String kind, Object value) {
            String v = value instanceof JSONArray ? value.toString() : "'" + value + "'";
            web.evaluateJavascript("window.EARS&&EARS('" + kind + "'," + v + ")", null);
        }
        private JSONArray texts(Bundle b) {
            JSONArray out = new JSONArray();
            List<String> l = b == null ? null : b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
            if (l != null) for (String t : l) if (t != null && !t.trim().isEmpty()) out.put(t.trim());
            return out;
        }
        @Override public void onPartialResults(Bundle b) { tell("part", texts(b)); }
        @Override public void onResults(Bundle b) { tell("final", texts(b)); }
        @Override public void onError(int e) { tell("err", String.valueOf(e)); }
        @Override public void onReadyForSpeech(Bundle b) { }
        @Override public void onBeginningOfSpeech() { }
        @Override public void onRmsChanged(float v) { }
        @Override public void onBufferReceived(byte[] b) { }
        @Override public void onEndOfSpeech() { }
        @Override public void onEvent(int t, Bundle b) { }
    }
}
