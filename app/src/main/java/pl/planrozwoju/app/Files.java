package pl.planrozwoju.app;

import android.content.Context;
import java.io.*;
import java.nio.charset.StandardCharsets;

/** Zapis do prywatnego katalogu aplikacji. Podmiana pliku jest atomowa, więc przerwany zapis nie psuje danych. */
final class Files {
    static synchronized void write(Context c, String name, String text) throws IOException {
        File tmp = new File(c.getFilesDir(), name + ".tmp");
        try (FileOutputStream o = new FileOutputStream(tmp)) {
            o.write(text.getBytes(StandardCharsets.UTF_8));
            o.getFD().sync();
        }
        if (!tmp.renameTo(new File(c.getFilesDir(), name))) throw new IOException("rename " + name);
    }

    static synchronized String read(Context c, String name) {
        File f = new File(c.getFilesDir(), name);
        if (!f.exists()) return null;
        try (InputStream i = new FileInputStream(f)) { return all(i); } catch (IOException e) { return null; }
    }

    static String all(InputStream i) throws IOException {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        byte[] buf = new byte[8192];
        for (int n; (n = i.read(buf)) > 0; ) b.write(buf, 0, n);
        return new String(b.toByteArray(), StandardCharsets.UTF_8);
    }
}
