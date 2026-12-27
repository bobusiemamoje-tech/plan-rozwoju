# Test uruchomienia: start, zapis postępu po restarcie, przypomnienie.
set -x
mkdir -p wyniki; W=wyniki; P=pl.planrozwoju.app; D=/data/data/$P/files
shot(){ adb exec-out screencap -p > $W/$1.png; }
adb root; sleep 5; adb wait-for-device
# najpierw poprzednie wydanie z zapisanym postępem, potem aktualizacja
adb install -r Stara.apk 2>&1 | tee $W/instalacja.txt
adb shell am start -W -n $P/.MainActivity; sleep 15; adb shell am force-stop $P
U=$(adb shell stat -c %u /data/data/$P | tr -d '\r')
echo '{"state/plan":{"start":"2027-01-04","order":[],"hidden":[]},"progress/pbi":{"id":"pbi","done":{"0-0":true,"0-1":true},"notes":{},"extra":{},"fb":{}}}' > /tmp/d.json
adb push /tmp/d.json $D/dane.json; adb shell chown $U:$U $D/dane.json; adb shell restorecon $D/dane.json
adb install -r PlanRozwoju.apk 2>&1 | tee -a $W/instalacja.txt
adb shell pm grant $P android.permission.POST_NOTIFICATIONS
sleep 30; adb logcat -c
adb shell am start -W -n $P/.MainActivity | tee $W/start.txt; sleep 25; adb shell am start -n $P/.MainActivity; sleep 5; shot 1-start
# otwiera lekcję, zakładkę ćwiczeń i odhacza pierwsze ćwiczenie
adb shell input tap 540 640; sleep 3; shot 2-lekcja
adb shell input tap 540 760; sleep 3; adb shell input tap 85 965; sleep 2; shot 3-cwiczenia
adb shell input keyevent BACK; sleep 2; shot 3b-wstecz
adb shell input keyevent HOME; sleep 3; adb shell cat $D/dane.json | tee $W/dane.txt; adb shell cat $D/przypomnienie.json | tee $W/przypomnienie.txt
adb shell am force-stop $P; adb shell am start -W -n $P/.MainActivity; sleep 8; shot 4-po-restarcie
U=$(adb shell stat -c %u /data/data/$P | tr -d '\r')
echo '{"on":true,"time":"18:00","days":[1,2,3,4,5,6,7],"body":"Power BI: Model danych"}' > /tmp/p.json
adb push /tmp/p.json $D/przypomnienie.json; adb shell chown $U:$U $D/przypomnienie.json; adb shell restorecon $D/przypomnienie.json
adb shell am broadcast -n $P/.AlarmReceiver -a android.intent.action.TIME_SET; sleep 3
adb shell dumpsys alarm | grep -A6 "$P" | head -30 > $W/alarmy.txt
adb shell am broadcast -n $P/.AlarmReceiver -a pl.planrozwoju.app.NAUKA; sleep 4
adb shell dumpsys notification --noredact | grep -E "pkg=$P|android.title=|android.text=" | head > $W/powiadomienie.txt
adb shell cmd statusbar expand-notifications; sleep 3; shot 5-powiadomienie; adb shell cmd statusbar collapse
adb shell cmd uimode night yes; adb shell am force-stop $P; adb shell am start -n $P/.MainActivity; sleep 8; shot 6-ciemny
adb logcat -d | grep -E "FATAL EXCEPTION|AndroidRuntime|chromium.*(CONSOLE|Error)" | head -40 > $W/bledy.txt; cat $W/bledy.txt
