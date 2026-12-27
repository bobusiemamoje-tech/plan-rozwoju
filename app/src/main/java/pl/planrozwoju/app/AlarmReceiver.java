package pl.planrozwoju.app;

import android.app.*;
import android.content.*;
import android.os.Build;
import java.util.Calendar;
import org.json.*;

/** Przypomnienie o nauce w wybrane dni tygodnia. Zawsze ustawiony jest jeden alarm: na najbliższy termin. */
public class AlarmReceiver extends BroadcastReceiver {
    static final String FILE = "przypomnienie.json", CHANNEL = "nauka", RING = "pl.planrozwoju.app.NAUKA";

    @Override public void onReceive(Context c, Intent i) {
        // Inne sygnały (włączenie telefonu, zmiana czasu) tylko ustawiają alarm od nowa.
        if (RING.equals(i.getAction())) {
            JSONObject o = load(c);
            if (o.optBoolean("on")) show(c, o.optString("body", "Czas na naukę"));
        }
        next(c);
    }

    static JSONObject load(Context c) {
        try { String s = Files.read(c, FILE); return new JSONObject(s == null ? "{}" : s); } catch (JSONException e) { return new JSONObject(); }
    }

    static void next(Context c) {
        AlarmManager m = c.getSystemService(AlarmManager.class);
        PendingIntent pi = PendingIntent.getBroadcast(c, 1, new Intent(c, AlarmReceiver.class).setAction(RING), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        m.cancel(pi);
        JSONObject o = load(c);
        JSONArray days = o.optJSONArray("days");
        String[] t = o.optString("time").split(":");
        if (!o.optBoolean("on") || days == null || t.length < 2) return;
        try {
            Calendar at = Calendar.getInstance();
            at.set(Calendar.HOUR_OF_DAY, Integer.parseInt(t[0]));
            at.set(Calendar.MINUTE, Integer.parseInt(t[1]));
            at.set(Calendar.SECOND, 0);
            at.set(Calendar.MILLISECOND, 0);
            for (int k = 0; k < 8; k++, at.add(Calendar.DATE, 1)) {
                if (at.getTimeInMillis() <= System.currentTimeMillis()) continue;
                int day = (at.get(Calendar.DAY_OF_WEEK) + 5) % 7 + 1; // 1 = poniedziałek
                for (int d = 0; d < days.length(); d++) if (days.optInt(d) == day) {
                    if (Build.VERSION.SDK_INT < 31 || m.canScheduleExactAlarms()) m.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at.getTimeInMillis(), pi);
                    else m.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at.getTimeInMillis(), pi);
                    return;
                }
            }
        } catch (NumberFormatException ignored) { }
    }

    static void show(Context c, String body) {
        NotificationManager n = c.getSystemService(NotificationManager.class);
        n.createNotificationChannel(new NotificationChannel(CHANNEL, "Nauka", NotificationManager.IMPORTANCE_HIGH));
        PendingIntent open = PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        n.notify(1, new Notification.Builder(c, CHANNEL).setSmallIcon(R.drawable.powiadomienie).setColor(0xFF5B2EE0)
                .setContentTitle("Czas na naukę").setContentText(body).setStyle(new Notification.BigTextStyle().bigText(body))
                .setContentIntent(open).setAutoCancel(true).build());
    }
}
