package pl.planrozwoju.app;

import android.Manifest;
import android.app.Activity;
import android.content.*;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.*;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import java.nio.charset.StandardCharsets;
import org.json.JSONObject;

public class MainActivity extends Activity {
    private static final int OPEN = 1, SAVE = 2;
    private WebView web;
    private String toSave;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        web = new WebView(this);
        setContentView(web);
        web.setBackgroundColor(getColor(R.color.tlo));
        web.getSettings().setJavaScriptEnabled(true);
        web.addJavascriptInterface(new Bridge(), "PlanAndroid");
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                // Obce strony otwieramy w przeglądarce: tu działa most do danych aplikacji.
                if (r.getUrl().toString().startsWith("file:///android_asset/")) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (ActivityNotFoundException e) { say("Brak aplikacji, która to otworzy"); }
                return true;
            }
        });
        web.loadUrl("file:///android_asset/index.html");
        AlarmReceiver.next(this);
    }

    @Override protected void onPause() {
        web.evaluateJavascript("window.planFlush&&planFlush()", null);
        super.onPause();
    }

    @Override public void onBackPressed() {
        web.evaluateJavascript("window.planBack&&planBack()", r -> { if (!"true".equals(r)) moveTaskToBack(true); });
    }

    @Override protected void onActivityResult(int req, int res, Intent d) {
        super.onActivityResult(req, res, d);
        Uri u = res == RESULT_OK && d != null ? d.getData() : null;
        if (u == null) return;
        if (req == SAVE && toSave != null) {
            try (OutputStream o = getContentResolver().openOutputStream(u, "wt")) {
                o.write(toSave.getBytes(StandardCharsets.UTF_8));
                say("Plik zapisany");
            } catch (IOException | RuntimeException e) { say("Nie udało się zapisać pliku"); }
            toSave = null;
        } else if (req == OPEN) {
            try (InputStream i = getContentResolver().openInputStream(u)) {
                web.evaluateJavascript("planRestore(" + JSONObject.quote(Files.all(i)) + ")", null);
            } catch (IOException | RuntimeException e) { say("Nie udało się odczytać pliku"); }
        }
    }

    private void say(String s) { runOnUiThread(() -> Toast.makeText(this, s, Toast.LENGTH_LONG).show()); }

    /** Funkcje telefonu dostępne dla strony z planem. */
    private class Bridge {
        @JavascriptInterface public String load() { String s = Files.read(MainActivity.this, "dane.json"); return s == null ? "" : s; }

        @JavascriptInterface public boolean save(String json) {
            try { Files.write(MainActivity.this, "dane.json", json); return true; } catch (IOException e) { return false; }
        }

        @JavascriptInterface public String reminder() { return AlarmReceiver.load(MainActivity.this).toString(); }

        @JavascriptInterface public void remind(String json) {
            try { Files.write(MainActivity.this, AlarmReceiver.FILE, json); AlarmReceiver.next(MainActivity.this); } catch (IOException e) { say("Nie udało się ustawić przypomnienia"); }
        }

        /** Prosi o zgodę na powiadomienia, dopiero gdy użytkownik włącza przypomnienie. */
        @JavascriptInterface public void notifications() {
            runOnUiThread(() -> {
                if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
                    requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 1);
            });
        }

        @JavascriptInterface public void test() { AlarmReceiver.show(MainActivity.this, "Tak będzie wyglądać przypomnienie."); }

        /** Wysyła polecenie do wybranej aplikacji, np. Claude. Trafia też do schowka. */
        @JavascriptInterface public void share(String title, String text) {
            runOnUiThread(() -> {
                getSystemService(ClipboardManager.class).setPrimaryClip(ClipData.newPlainText(title, text));
                startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text), title));
            });
        }

        @JavascriptInterface public String clip() {
            ClipData d = getSystemService(ClipboardManager.class).getPrimaryClip();
            CharSequence t = d == null || d.getItemCount() == 0 ? null : d.getItemAt(0).coerceToText(MainActivity.this);
            return t == null ? "" : t.toString();
        }

        @JavascriptInterface public void file(String name, String text) {
            runOnUiThread(() -> {
                toSave = text;
                Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(name.endsWith(".csv") ? "text/csv" : "application/json").putExtra(Intent.EXTRA_TITLE, name);
                try { startActivityForResult(i, SAVE); } catch (ActivityNotFoundException e) { say("Nie udało się otworzyć wyboru miejsca"); }
            });
        }

        @JavascriptInterface public void open() {
            runOnUiThread(() -> {
                try { startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), OPEN); } catch (ActivityNotFoundException e) { say("Nie udało się otworzyć wyboru pliku"); }
            });
        }
    }
}
