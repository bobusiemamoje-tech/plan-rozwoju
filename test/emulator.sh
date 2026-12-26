# Test uruchomienia: start, zapis postępu po restarcie, przypomnienie.
set -x
mkdir -p wyniki; W=wyniki; P=pl.planrozwoju.app; D=/data/data/$P/files
shot(){ adb exec-out screencap -p > $W/$1.png; }
adb root; sleep 5; adb wait-for-device
adb install -r PlanRozwoju.apk 2>&1 | tee $W/instalacja.txt
adb shell pm grant $P android.permission.POST_NOTIFICATIONS
sleep 30; adb logcat -c
adb shell am start -W -n $P/.MainActivity | tee $W/start.txt; sleep 25; adb shell am start -n $P/.MainActivity; sleep 5; shot 1-start
cat > /tmp/klik.py <<'P'
import re,subprocess,sys
subprocess.run('adb shell uiautomator dump /sdcard/u.xml',shell=True)
x=subprocess.run('adb shell cat /sdcard/u.xml',shell=True,capture_output=True,text=True).stdout
for n in re.findall(r'<node [^>]*>',x):
    if re.search(sys.argv[1],n):
        a,b,c,d=map(int,re.search(r'bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"',n).groups())
        if c>a and d>b: subprocess.run(f'adb shell input tap {(a+c)//2} {(b+d)//2}',shell=True); print('klik',n[:200]); break
else: print('BRAK',sys.argv[1])
P
python3 /tmp/klik.py 'Power BI, tydzie'; sleep 4; shot 2-tydzien
adb shell input swipe 540 1900 540 500; sleep 2; adb shell input swipe 540 1900 540 500; sleep 2
python3 /tmp/klik.py 'class="android.widget.CheckBox"'; sleep 2; shot 3-odhaczone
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
