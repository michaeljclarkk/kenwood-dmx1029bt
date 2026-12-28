"use strict";
(() => {
if(self!==top)document.body.classList.add("embedded");
// Liberty STi V5 browser simulator. Touch and drawing coordinates use the 800 × 480 LCD.
const data={"meta":{"v5":{"phase":"complete","shortcuts":true,"displayOff":true,"resume":true,"revision":"V5 demo","clockPages":["bt","usb","radio","settings","files"],
  "media":{"rects":{"1115":[215,124,34,42],
  "1095":[215,190,34,42],
  "1096":[215,256,34,42],
  "1116":[215,190,34,42],
  "1131":[310,438,46,20],
  "1144":[310,438,46,20],
  "1100":[453,438,46,20],
  "1143":[453,438,46,20],
  "1113":[453,438,46,20],
  "1151":[576,438,46,20],
  "1133":[576,438,46,20],
  "1136":[699,424,68,48],
  "1105":[699,424,68,48],
  "651":[249,348,47,18],
  "639":[249,348,47,18],
  "627":[594,348,47,18],
  "625":[594,348,47,18],
  "699":[713,342,37,30],
  "693":[713,342,37,30],
  "1146":[34,424,68,48],
  "1099":[34,424,68,48],
  "1147":[34,424,68,48],
  "1140":[34,424,68,48],
  "1138":[34,424,68,48],
  "1098":[34,424,68,48],
  "1106":[166,424,68,48],
  "1109":[166,424,68,48],
  "1101":[166,424,68,48],
  "1142":[166,424,68,48],
  "1130":[166,424,68,48],
  "1128":[166,424,68,48],
  "1132":[166,424,68,48],
  "1135":[166,424,68,48],
  "619":[0,412,133,68],
  "672":[133,412,133,68],
  "628":[266,412,133,68],
  "675":[399,412,133,68],
  "624":[532,412,133,68],
  "659":[665,412,133,68],
  "freq-56":[272,158,26,48],
  "freq-8":[272,158,26,48],
  "freq-29":[272,158,26,48],
  "freq-4":[272,158,26,48],
  "freq-16":[272,158,26,48],
  "freq-19":[272,158,26,48],
  "freq-57":[272,158,26,48],
  "freq-52":[272,158,26,48],
  "freq-21":[272,158,26,48],
  "freq-33":[272,158,26,48],
  "freq-12":[272,158,26,48],
  "78":[15,123,174,148],
  "112":[15,123,174,148],
  "115":[15,123,174,148],
  "150":[1,412,133,68],
  "play-150":[400,412,133,68],
  "radio-150":[0,412,133,68],
  "199":[1,412,133,68],
  "play-199":[400,412,133,68],
  "radio-199":[0,412,133,68],
  "234":[1,412,133,68],
  "play-234":[400,412,133,68],
  "radio-234":[0,412,133,68],
  "687":[335,335,102,44],
  "635":[335,335,102,44],
  "652":[335,335,102,44],
  "1114":[0,401,800,8],
  "1112":[0,401,4,8],
  "header-bt":[15,73,770,36],
  "header-radio":[15,73,770,36],
  "header-usb":[15,73,770,36]}},
  "remaining":{"rects":{"0":[0,0,16,30],
  "1":[0,0,16,30],
  "2":[0,0,16,30],
  "3":[0,0,16,30],
  "4":[0,0,16,30],
  "5":[0,0,16,30],
  "6":[0,0,16,30],
  "7":[0,0,16,30],
  "8":[0,0,16,30],
  "9":[0,0,16,30],
  "colon":[0,0,9,30],
  "minus":[0,0,14,30],
  "sample-0":[0,0,132,30],
  "sample-59":[0,0,132,30],
  "sample-60":[0,0,132,30],
  "sample-102":[0,0,132,30],
  "sample-3599":[0,0,132,30],
  "sample-3600":[0,0,132,30],
  "sample-65534":[0,0,132,30]}},
  "library":{"rects":{"movie-1131":[45,436,46,20],
  "movie-1100":[178,436,46,20],
  "movie-1143":[178,436,46,20],
  "movie-1151":[311,435,46,20],
  "movie-1136":[431,422,68,48],
  "usb-tabs-music":[8,69,726,402],
  "usb-tabs-movies":[8,69,726,402]}},
  "status":{"rects":{"0-0":[638,73,80,36],
  "0-1":[638,73,80,36],
  "0-2":[638,73,80,36],
  "0-3":[638,73,80,36],
  "0-4":[638,73,80,36],
  "0-5":[638,73,80,36],
  "0-6":[638,73,80,36],
  "0-7":[638,73,80,36],
  "0-8":[638,73,80,36],
  "0-9":[638,73,80,36],
  "0-10":[638,73,80,36],
  "0-11":[638,73,80,36],
  "0-12":[638,73,80,36],
  "0-13":[638,73,80,36],
  "0-14":[638,73,80,36],
  "0-15":[638,73,80,36],
  "0-16":[638,73,80,36],
  "0-17":[638,73,80,36],
  "0-18":[638,73,80,36],
  "0-19":[638,73,80,36],
  "0-20":[638,73,80,36],
  "0-21":[638,73,80,36],
  "0-22":[638,73,80,36],
  "0-23":[638,73,80,36],
  "0-24":[638,73,80,36],
  "0-25":[638,73,80,36],
  "0-26":[638,73,80,36],
  "0-27":[638,73,80,36],
  "0-28":[638,73,80,36],
  "0-29":[638,73,80,36],
  "0-30":[638,73,80,36],
  "0-31":[638,73,80,36],
  "0-32":[638,73,80,36],
  "0-33":[638,73,80,36],
  "0-34":[638,73,80,36],
  "0-35":[638,73,80,36],
  "0-36":[638,73,80,36],
  "0-37":[638,73,80,36],
  "0-38":[638,73,80,36],
  "0-39":[638,73,80,36],
  "0-40":[638,73,80,36],
  "0-255":[638,73,80,36],
  "1-0":[638,73,80,36],
  "1-1":[638,73,80,36],
  "1-2":[638,73,80,36],
  "1-3":[638,73,80,36],
  "1-4":[638,73,80,36],
  "1-5":[638,73,80,36],
  "1-6":[638,73,80,36],
  "1-7":[638,73,80,36],
  "1-8":[638,73,80,36],
  "1-9":[638,73,80,36],
  "1-10":[638,73,80,36],
  "1-11":[638,73,80,36],
  "1-12":[638,73,80,36],
  "1-13":[638,73,80,36],
  "1-14":[638,73,80,36],
  "1-15":[638,73,80,36],
  "1-16":[638,73,80,36],
  "1-17":[638,73,80,36],
  "1-18":[638,73,80,36],
  "1-19":[638,73,80,36],
  "1-20":[638,73,80,36],
  "1-21":[638,73,80,36],
  "1-22":[638,73,80,36],
  "1-23":[638,73,80,36],
  "1-24":[638,73,80,36],
  "1-25":[638,73,80,36],
  "1-26":[638,73,80,36],
  "1-27":[638,73,80,36],
  "1-28":[638,73,80,36],
  "1-29":[638,73,80,36],
  "1-30":[638,73,80,36],
  "1-31":[638,73,80,36],
  "1-32":[638,73,80,36],
  "1-33":[638,73,80,36],
  "1-34":[638,73,80,36],
  "1-35":[638,73,80,36],
  "1-36":[638,73,80,36],
  "1-37":[638,73,80,36],
  "1-38":[638,73,80,36],
  "1-39":[638,73,80,36],
  "1-40":[638,73,80,36],
  "1-255":[638,73,80,36]}},
  "cabin":{"rects":{"settings":[100,17,446,36],
  "frame":[8,69,726,402],
  "row-0":[98,75,630,78],
  "row-1":[98,153,630,78],
  "row-2":[98,231,630,78],
  "row-3":[98,309,630,78],
  "row-4":[98,387,630,78],
  "pressed-0":[98,75,630,78],
  "pressed-1":[98,153,630,78],
  "pressed-2":[98,231,630,78],
  "pressed-3":[98,309,630,78],
  "pressed-4":[98,387,630,78],
  "other-cycle-0":[98,75,630,78],
  "other-cycle-1":[98,75,630,78],
  "other-arrow-0":[98,75,630,78],
  "other-arrow-1":[98,75,630,78],
  "other-on-0":[98,75,630,78],
  "other-on-1":[98,75,630,78],
  "other-off-0":[98,75,630,78],
  "other-off-1":[98,75,630,78],
  "audio":[108,17,607,36],
  "phone":[194,17,344,36],
  "call":[80,148,180,150],
  "call-down":[80,148,180,150]}},
  "mixer":{"rects":{"eq":[0,0,800,480],
  "effects":[0,0,800,480],
  "crossover":[0,0,800,480],
  "delay":[0,0,800,480],
  "level":[0,0,800,480],
  "balance":[0,0,800,480],
  "listening":[0,0,800,480]},
  "layout":{"eq":{"labels":[["-6",[98,250,134,273],
  5],
  ["Pops",[28,352,170,408],
  14],
  ["Easy",[178,352,320,408],
  14],
  ["Top40",[328,352,470,408],
  14],
  ["Jazz",[478,352,620,408],
  14],
  ["Powerful",[628,352,770,408],
  14],
  ["Flat",[28,416,170,472],
  14],
  ["Rock",[178,416,320,472],
  14],
  ["User1",[328,416,470,472],
  14],
  ["User2",[478,416,620,472],
  14],
  ["User3",[628,416,770,472],
  14]],
  "hits":[[8,8,92,62,0],
  [678,14,108,51,1],
  [737,76,58,56,2],
  [737,248,58,56,3],
  [48,82,52,234,4],
  [100,82,52,234,5],
  [152,82,52,234,6],
  [204,82,52,234,7],
  [256,82,52,234,8],
  [308,82,52,234,9],
  [360,82,52,234,10],
  [412,82,52,234,11],
  [464,82,52,234,12],
  [514,82,52,234,13],
  [568,82,52,234,14],
  [620,82,52,234,15],
  [672,82,52,234,16],
  [28,352,142,56,17],
  [178,352,142,56,18],
  [328,352,142,56,19],
  [478,352,142,56,20],
  [628,352,142,56,21],
  [28,416,142,56,22],
  [178,416,142,56,23],
  [328,416,142,56,24],
  [478,416,142,56,25],
  [628,416,142,56,26]],
  "assets":[]},
  "effects":{"labels":[["OFF",[28,396,120,452],
  14],
  ["1",[116,396,204,452],
  14],
  ["2",[204,396,292,452],
  14],
  ["3",[292,396,380,452],
  14],
  ["ON",[596,396,772,452],
  14],
  ["OFF",[420,396,596,452],
  14],
  ["Bass Boost",[24,68,384,96],
  12],
  ["Loudness",[416,68,776,96],
  12]],
  "hits":[[8,8,92,62,0],
  [678,14,108,51,1],
  [28,396,88,56,2],
  [116,396,88,56,3],
  [204,396,88,56,4],
  [292,396,88,56,5],
  [420,396,176,56,7],
  [596,396,176,56,6]],
  "assets":[]},
  "balance":{"labels":[["Fader Balance",[24,376,275,420],
  14],
  ["Listening Position",[24,428,275,472],
  14],
  ["Fader",[20,200,153,250],
  12],
  ["Front 3",[155,200,257,250],
  14],
  ["Balance",[20,126,153,176],
  12],
  ["Left 4",[155,126,257,176],
  14]],
  "hits":[[8,8,92,62,0],
  [678,14,108,51,1],
  [24,376,251,44,2],
  [24,428,251,44,3],
  [393,126,265,297,4],
  [486,77,80,44,5],
  [486,428,80,44,6],
  [297,253,80,44,7],
  [674,253,80,44,8]],
  "assets":[]},
  "listening":{"labels":[["Fader Balance",[24,376,275,420],
  14],
  ["Listening Position",[24,428,275,472],
  14],
  ["Front Left",[40,126,270,176],
  12]],
  "hits":[[8,8,92,62,0],
  [678,14,108,51,1],
  [24,376,251,44,2],
  [24,428,251,44,3],
  [454,199,47,47,9],
  [572,199,47,47,10],
  [513,199,47,47,11],
  [513,250,47,47,12]],
  "assets":[]},
  "delay":{"labels":[["Delay",[604,365,744,409],
  14],
  ["Level",[604,417,744,461],
  14],
  ["0.11",[102,149,158,171],
  1],
  ["33",[102,125,158,147],
  5],
  ["Front L",[56,102,248,122],
  14],
  ["0.52",[598,149,654,171],
  1],
  ["112",[598,125,654,147],
  5],
  ["Front R",[552,102,744,122],
  14],
  ["1.43",[102,269,158,291],
  1],
  ["145",[102,245,158,267],
  5],
  ["Rear L",[56,222,248,242],
  14],
  ["4.68",[598,269,654,291],
  1],
  ["221",[598,245,654,267],
  5],
  ["Rear R",[552,222,744,242],
  14],
  ["2.45",[350,439,406,461],
  1],
  ["168",[350,415,406,437],
  5],
  ["Subwoofer",[304,392,496,412],
  14]],
  "hits":[[8,8,92,62,0],
  [678,14,108,51,1],
  [604,365,140,44,2],
  [604,417,140,44,3],
  [55,121,50,56,4],
  [199,121,50,56,5],
  [551,121,50,56,6],
  [695,121,50,56,7],
  [55,241,50,56,8],
  [199,241,50,56,9],
  [551,241,50,56,10],
  [695,241,50,56,11],
  [301,411,50,56,12],
  [447,411,50,56,13]],
  "assets":[[615,58,127],
  [629,202,127],
  [615,554,127],
  [629,698,127],
  [615,58,247],
  [629,202,247],
  [615,554,247],
  [629,698,247],
  [615,306,417],
  [629,450,417]]},
  "level":{"labels":[["Delay",[604,365,744,409],
  14],
  ["Level",[604,417,744,461],
  14],
  ["-3",[102,125,158,171],
  13],
  ["Front L",[56,102,248,122],
  14],
  ["-2",[598,125,654,171],
  13],
  ["Front R",[552,102,744,122],
  14],
  ["-1",[102,245,158,291],
  13],
  ["Rear L",[56,222,248,242],
  14],
  ["1",[598,245,654,291],
  13],
  ["Rear R",[552,222,744,242],
  14],
  ["2",[350,415,406,461],
  13],
  ["Subwoofer",[304,392,496,412],
  14]],
  "hits":[[8,8,92,62,0],
  [678,14,108,51,1],
  [604,365,140,44,2],
  [604,417,140,44,3],
  [55,121,50,56,4],
  [199,121,50,56,5],
  [551,121,50,56,6],
  [695,121,50,56,7],
  [55,241,50,56,8],
  [199,241,50,56,9],
  [551,241,50,56,10],
  [695,241,50,56,11],
  [301,411,50,56,12],
  [447,411,50,56,13]],
  "assets":[[615,58,127],
  [629,202,127],
  [615,554,127],
  [629,698,127],
  [615,58,247],
  [629,202,247],
  [615,554,247],
  [629,698,247],
  [615,306,417],
  [629,450,417]]},
  "crossover":{"labels":[["Mode",[259,296,381,321],
  14],
  ["ON",[269,321,371,365],
  14],
  ["OFF",[269,427,371,471],
  14],
  ["Slope",[394,296,494,321],
  14],
  ["24dB",[404,371,484,421],
  14],
  ["Frequence",[529,296,629,321],
  14],
  ["30Hz",[539,371,619,421],
  14],
  ["Level",[664,296,764,321],
  14],
  ["-3",[674,371,754,421],
  14]],
  "hits":[[8,8,92,62,0],
  [678,14,108,51,1],
  [8,86,237,80,2],
  [8,235,237,80,3],
  [8,384,237,80,4],
  [269,321,102,44,5],
  [269,427,102,44,6],
  [404,321,80,44,7],
  [404,427,80,44,8],
  [539,321,80,44,9],
  [539,427,80,44,10],
  [674,321,80,44,11],
  [674,427,80,44,12],
  [519,18,150,40,13]],
  "assets":[]}},
  "banks":[[2,2,1,0,0,0,1,2,2,3,3,2,1],
  [1,2,2,1,0,-1,-1,-1,0,2,3,2,1],
  [0,0,0,1,2,3,4,3,2,0,0,0,0],
  [4,4,3,1,0,-1,0,0,2,3,3,3,2],
  [3,3,2,1,1,1,1,2,3,3,2,2,1],
  [0,0,0,0,0,0,0,0,0,0,0,0,0],
  [1,2,2,2,1,2,3,3,3,2,2,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0]]},
  "trim":{"rects":{"1283":[0,0,221,395],
  "1232":[0,0,265,297],
  "1252":[0,0,265,297],
  "1185":[0,0,70,95],
  "1230":[0,0,189,116],
  "1254":[0,0,189,116],
  "1269":[0,0,70,96],
  "1275":[0,0,70,96],
  "1279":[0,0,70,95],
  "1171":[0,0,67,22],
  "1189":[0,0,22,34],
  "1200":[0,0,22,34],
  "1201":[0,0,67,22],
  "1238":[0,0,22,34],
  "1257":[0,0,22,34],
  "1220":[0,0,539,213],
  "1271":[0,0,749,277]}}},
  "carbon":true},
  "tiles":["radio","usb","av","phone","bt","aa","timer","fuel","sound","system"],
  "labels":["Radio","USB","AV-IN","Phone","Bluetooth Audio","Android Auto","Stopwatch","Fuel Cost","Audio","System","Home","Apps"],
  "sprites":{"radio":[72,72],
  "usb":[72,72],
  "av":[72,72],
  "phone":[72,72],
  "bt":[72,72],
  "aa":[72,72],
  "timer":[72,72],
  "fuel":[72,72],
  "sound":[72,72],
  "system":[72,72],
  "obd":[72,72],
  "gear":[26,26],
  "house":[26,26],
  "apps":[26,26],
  "sun":[26,26],
  "speaker":[26,26],
  "mute":[26,26],
  "status":[26,26],
  "back":[26,26],
  "word":[238,24],
  "sti":[88,34],
  "compact":[174,24],
  "label_radio":[62,24],
  "label_usb":[48,24],
  "label_av":[66,24],
  "label_phone":[68,24],
  "label_bt":[168,24],
  "label_aa":[138,24],
  "label_timer":[112,24],
  "label_fuel":[100,24],
  "label_sound":[62,24],
  "label_system":[80,24],
  "label_house":[56,22],
  "label_apps":[48,22],
  "label_obd":[50,24]},
  "walls":[13,15,16,12],
  "messages":{"1013":"Connect a USB drive first","3027":"This demo cannot play that file.","7009":"Show a simulated upgrade?","7013":"Preview only.","8001":"Loading…","12048":"Unable to pair","12051":"No device connected","12064":"Connecting to phone…","12066":"Reset the demo settings?","12071":"Restore the original values for these controls?","12074":"Parking brake released","12102":"Reset the steering button assignments?","12106":"Use the original startup image?","12108":"Use this sample as the startup image?","12139":"Video unavailable while driving","12181":"USB drive removed","12213":"Update & Info","12258":"Agree","12265":"Please use the controls only when safely parked. Keep your attention on the road and follow local traffic laws. This interactive demo does not control a vehicle.","12266":"WARNING","12267":"Dismiss automatically after 10 seconds","12271":"Change the Bluetooth name to","12278":"Use the default Bluetooth name?","12285":"Software update","12296":"Leave the simulated update and restart the preview?","12297":"Simulating a file transfer…","12298":"No files will be written.","13014":"Incoming call","13016":"Call in progress","13018":"Load the sample contacts?","13020":"Disconnected","13033":"No saved contacts","13034":"No recent calls","13035":"Waiting for a voice command…","13036":"No microphone in this demo","13037":"Cancel","13038":"Decline","13042":"Pair the sample phone?"}};
const captions={"radio":"Radio","usb":"USB","av":"AV-IN","phone":"Phone","bt":"Bluetooth Audio","aa":"Android Auto","timer":"Stopwatch","fuel":"Fuel Cost","sound":"Audio","system":"System","house":"Home","apps":"Apps","obd":"OBD"};
const icons={
  radio:[80.0,80.0,[["path",0,0,3.8,"M11 25 65 7"],["rect",0,0,3.8,[7.0,25.0,66.0,44.0,7.0]],["path",1,0,3.8,"M18 39H62M31 34V44"],["circle",0,0,3.8,[56.0,55.0,6.5]],["path",0,0,3.8,"M18 53H35M18 60H31"]]],
  usb:[80.0,80.0,[["path",0,0,3.8,"M40 60V16M40 55 23 42Q19 39 19 35V31M40 46 57 33Q61 30 61 25V22"],["circle",0,0,3.8,[40.0,67.0,7.0]],["circle",0,0,3.8,[19.0,26.0,5.0]],["path",1,1,0,"M40 4 30 20H50ZM55 12H67V24H55Z"]]],
  av:[80.0,80.0,[["rect",0,0,3.8,[6.0,13.0,68.0,46.0,7.0]],["path",0,0,3.8,"M27 68H53M40 59V68"],["path",1,1,2.0,"M34 26 50 36 34 46Z"]]],
  phone:[80.0,80.0,[["path",0,0,3.8,"M15 10 22 9Q26 8 28 13L34 26Q35 29 32 32L26 37Q31 48 43 54L49 47Q51 45 55 46L68 52Q72 54 71 59L69 66Q67 73 59 71C36 68 12 44 9 21Q8 14 15 10Z"],["path",1,0,3.8,"M46 11A25 25 0 0 1 69 34M46 22A14 14 0 0 1 58 34"]]],
  bt:[80.0,80.0,[["path",0,0,3.8,"M18 22 55 54 35 72V8L55 26 18 58"],["path",1,0,3.8,"M60 35Q64 40 60 45M68 28Q78 40 68 52"]]],
  timer:[80.0,80.0,[["circle",0,0,3.8,[40.0,45.0,26.0]],["path",0,0,3.8,"M33 7H47M40 7V19M64 16 58 24"],["path",1,0,3.8,"M40 29V45L50 51"]]],
  fuel:[80.0,80.0,[["path",0,0,3.8,"M14 68V16Q14 10 20 10H43Q49 10 49 16V68M8 68H54M49 39H53Q59 39 59 46V55A6 6 0 0 0 71 55V28L60 17M63 21V30L71 35"],["rect",1,0,3.8,[23.0,20.0,17.0,13.0,1.0]]]],
  sound:[80.0,80.0,[["path",0,0,3.8,"M16 12V30M16 42V68M40 12V45M40 57V68M64 12V22M64 34V68"],["circle",1,0,3.8,[16.0,36.0,6.0]],["circle",1,0,3.8,[40.0,51.0,6.0]],["circle",1,0,3.8,[64.0,28.0,6.0]]]],
  system:[80.0,80.0,[["rect",0,0,3.8,[17.0,17.0,46.0,46.0,5.0]],["rect",1,0,3.8,[29.0,29.0,22.0,22.0,2.0]],["path",0,0,3.8,"M28 9V17M40 9V17M52 9V17M28 63V71M40 63V71M52 63V71M9 28H17M9 40H17M9 52H17M63 28H71M63 40H71M63 52H71"]]],
  gear:[24.0,24.0,[["circle",0,0,1.9,[12.0,12.0,3.2]],["path",0,0,1.9,"M10 2H14L15 5 17 6 20 5.8 22 9.4 19.7 12 22 14.6 20 18.2 17 18 15 19 14 22H10L9 19 7 18 4 18.2 2 14.6 4.3 12 2 9.4 4 5.8 7 6 9 5Z"]]],
  house:[24.0,24.0,[["path",0,0,1.9,"M3 11 12 3 21 11V21H15V14H9V21H3Z"]]],
  apps:[24.0,24.0,[["rect",0,0,1.9,[3.0,3.0,7.0,7.0,1.3]],["rect",0,0,1.9,[14.0,3.0,7.0,7.0,1.3]],["rect",0,0,1.9,[3.0,14.0,7.0,7.0,1.3]],["rect",0,0,1.9,[14.0,14.0,7.0,7.0,1.3]]]],
  sun:[24.0,24.0,[["circle",0,0,1.9,[12.0,12.0,5.0]],["path",0,0,1.9,"M12 1V3M12 21V23M1 12H3M21 12H23M4 4 5.5 5.5M18.5 18.5 20 20M4 20 5.5 18.5M18.5 5.5 20 4"]]],
  speaker:[24.0,24.0,[["path",0,0,1.9,"M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 6Q25 12 19 18"]]],
  mute:[24.0,24.0,[["path",0,0,1.9,"M3 9H7L12 5V19L7 15H3ZM16 9 22 15M22 9 16 15"]]],
  status:[24.0,24.0,[["path",0,0,1.9,"M5 6 17 17 11 22V2L17 7 5 18"]]],
  back:[24.0,24.0,[["path",0,0,1.9,"M21 12H4L11 5M4 12 11 19"]]],
  obd:[80.0,80.0,[["path",0,0,3.8,"M13 62C-1 40 14 13 40 13C66 13 81 40 67 62H13"],["path",0,0,3.8,"M16 42h5M24 27l4 4M40 22v5M64 42h-5"],["path",1,0,3.8,"M43 44L57 28"],["circle",1,0,3.8,[40.0,47.0,5.0]]]]
};
const letterForms={"L":"M0 0H5V14H22V18H0Z","I":"M0 0H5V18H0Z","B":"M0 0H16.5Q22.4 0 22.4 4.7Q22.4 7.75 19.5 8.7Q23 9.45 23 13Q23 18 17 18H0ZM5 3.6V7.2H15.6Q17.5 7.2 17.5 5.4Q17.5 3.6 15.6 3.6ZM5 10.5V14.4H16Q18 14.4 18 12.5Q18 10.5 16 10.5Z","E":"M0 0H22V3.8H5V7H20.5V10.6H5V14.2H22V18H0Z","R":"M0 0H16Q22.7 0 22.7 6Q22.7 10.6 18 11.6L23.2 18H17L12.4 12H5V18H0ZM5 3.8V8.3H15.1Q17.6 8.3 17.6 6Q17.6 3.8 15.1 3.8Z","T":"M0 0H22V4H13.5V18H8.5V4H0Z","Y":"M0 0H6L12 7.5L18 0H24L14.5 11.4V18H9.5V11.4Z","3":"M0 0H14.5Q20.6 0 20.6 4.7Q20.6 7.6 17.6 8.7Q21 9.4 21 12.9Q21 18 14.6 18H0V14.1H13.9Q16 14.1 16 12.35Q16 10.6 13.9 10.6H1.1V7H13.6Q15.7 7 15.7 5.4Q15.7 3.8 13.6 3.8H0Z",".":"M0 14H4V18H0Z","0":"M0 9C0 1.6 2.4 0 11 0C19.6 0 22 1.6 22 9C22 16.4 19.6 18 11 18C2.4 18 0 16.4 0 9ZM5 9C5 13.35 5.8 14.2 11 14.2C16.2 14.2 17 13.35 17 9C17 4.65 16.2 3.8 11 3.8C5.8 3.8 5 4.65 5 9Z"};
const $=id=>document.getElementById(id), g=$("lcd").getContext("2d",{alpha:false});
const screen=$("screen"), glass=$("touch"), catalog=$("catalog");
const colours=["#11b2fd","#ff2855","#ffffff"], white="#ffffff", muted="#a8afb9", base="#0b0d10";
const modes=[["Liberty STi","Liberty STi"],["Carbon","Red wave","Red mesh","Blue wave"],
  ["Blue","Red","White"],["White","STi Red"],["Off","On"]];
const labels=["Theme","Wallpaper","Accent colour","Clock colour","Disable Startup Warning","Startup logo","Bluetooth name","AA mic gain"];
const gains=[1,2,4,8,16];
const titles={obd:"OBD",obdCodes:"Fault codes",home:"Home",apps:"Apps",night:"Night Clock",timer:"Stopwatch",fuel:"Fuel Cost",
  settings:"Settings",system:"System",bluetooth:"Bluetooth",screen:"Screen",info:"Information",other:"Other",
  calendar:"Time/Date",phoneBook:"Phone book",contact:"Phone book",historyList:"Recent calls",logos:"User Update Logo",
  security:"Security",logo:"Opening Logo",name:"Bluetooth name",devices:"Select Device",wheel:"Steering Remote",
  radio:"Radio",usb:"USB",movie:"USB Video",files:"USB music",av:"AV-IN",phone:"Phone",bt:"Bluetooth Audio",aa:"Android Auto",
  sound:"Audio",eq:"Equalizer",effect:"Sound Effect",balance:"Fader / Balance",dta:"Position DTA",
  xover:"Speaker / X’over",warning:"Startup warning",tune:"Radio settings",receiving:data.messages[12285]};
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
const cycle=(v,n)=>((v%n)+n)%n;
const pad=n=>String(n).padStart(2,"0");
const now=()=>Math.floor(performance.now()/10);
const storage="headunit-hacking.preview.v1";
const defaults=()=>({v:[1,0,1,1,0],explicit:false,half:false,dimmer:0,auto:false,consumption:176,price:1899,gain:4});
const valid=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
let writable=true,clockUntouched=true;
function load(){
  try{
    const saved=localStorage.getItem(storage);
    if(saved===null)return defaults();
    const p=JSON.parse(saved);
    if(Array.isArray(p.v)&&p.v.length===5&&p.v.every((n,i)=>valid(n,0,modes[i].length-1))&&
       [p.explicit,p.half,p.auto].every(v=>typeof v==="boolean")&&(p.explicit||p.v[2]===p.v[0])&&valid(p.dimmer,0,2)&&
       valid(p.consumption,1,999)&&valid(p.price,1,9999)&&gains.includes(p.gain)){
      p.v[0]=1;clockUntouched=false;return p;
    }
  }catch(e){if(e.name==="SecurityError")writable=false}
  return defaults();
}
let prefs=load();
function save(){try{localStorage.setItem(storage,JSON.stringify(prefs));writable=true}catch{writable=false}}
const liberty=()=>prefs.v[0]===1, accent=()=>colours[prefs.v[2]], clockColour=()=>prefs.v[3]?colours[1]:liberty()?"#f7f7f9":white;
const wallpaper=()=>liberty()&&prefs.v[1]===0&&data.meta.carbon?17:data.walls[prefs.v[1]];
const textValue=i=>modes[i][prefs.v[i]];
let page="home",offset=0,history=[],port="aa",bluetooth=false,profile="both",source="radio",volume=12,mute=false;
let aaActive=false,paired=true,priorSource="",retainedSource="";
function canReturn(){
  return data.meta.v5?.resume&&writable&&!aaActive&&!callOpen()&&!displayOff&&isLaunch()&&liberty()&&
    retainedSource===source&&["radio","bt","usb"].includes(source)&&available(source)&&
    (source!=="usb"||!face?.videoList());
}
const title=()=>page==="receiving"?data.messages[12213]:
  page==="files"?(source==="bt"?"Bluetooth tracks":face?.videoList()?"USB Video":folder?"USB   /   Road Trip":"USB music"):titles[page];
let ready=false,pressed="",finger=null,targets=[],modal=null,volumeUntil=0,until=0,deviceGeneration=0;
let flash="",flashUntil=0,slider=null,displayOff=false;
const hasQuick=!!data.meta.v5?.shortcuts;
function displaySleep(){
  if(!data.meta.v5?.displayOff||modal||page==="warning"||page==="receiving"||page==="aa")return;
  cancelPress();volumeUntil=0;displayOff=true;
}
function wakeDisplay(){displayOff=false;cancelPress()}
const isLaunch=()=>page==="home"||page==="apps", isUtility=()=>page==="obd"||page==="obdCodes"||page==="timer"||page==="fuel";
function status(text){if($("status").textContent!==text)$("status").textContent=text}
function note(message){flash=message;flashUntil=now()+270}
function describe(){
  if(displayOff)return "Display Off  ·  Tap the screen to wake  ·  Playback continues in the simulation";
  if(!writable)return "Browser storage unavailable. Choices last only until this page closes.";
  if(modal?.kind==="voice")return "Receiver prompt example only  ·  No microphone access or speech input";
  if(callOpen())return modal.outgoing?"Simulated outgoing call  ·  No device or network access":!modal.answered?"Simulated incoming call  ·  Answer or decline":
    "Simulated call  ·  "+(modal.pad?"Keypad entry is local and silent":modal.handset?"Phone":"Hands-free")+
    (modal.silent?"  ·  Muted":"")+"  ·  End to return";
  if(modal)return "Simulated dialogue  ·  "+modal.title+
    (["loading","disconnected","notice"].includes(modal.kind)?"  ·  Tap the message to dismiss":"  ·  No device action");
  if(page==="warning")return until?"Automatic dismissal in "+Math.max(0,Math.ceil((until-now())/100))+" s":"Startup warning  ·  Tap Agree to continue";
  if(now()<flashUntil)return flash;
  if(canReturn())return "Tap the waveform for Now Playing or the time for Night Clock";
  if(page==="home")return "Swipe left for Apps or tap the clock for Night Clock";
  if(page==="obd"||page==="obdCodes")return elm.description();
  if(page==="apps")return "Apps  ·  Swipe right for Home or tap the clock for Night Clock";
  if(page==="calendar")return "Time/Date  ·  Each adjustment changes the simulated receiver clock only";
  if(page==="radio"&&face?.hasEditors)return "Radio  ·  Tap to recall or hold to store a frequency in the simulated bank";
  if(page==="usb"&&face?.hasEditors&&available("usb"))return "USB  ·  Drag the position bar or hold Previous and Next to seek";
  if(page==="night")return "Night Clock  ·  Tap anywhere to return";
  if(page==="receiving")return "Software Update  ·  Static example only  ·  No file transfer, update or restart";
  if(page==="fuel")return "Fuel Cost  ·  Australian cents per litre  ·  One decimal place per input";
  if(page==="timer")return "Stopwatch  ·  The timer continues when you leave this page";
  if(page==="other"&&offset>=5&&aaActive)return "AA mic gain  ·  Disconnect Android Auto before changing gain";
  if(page==="other")return "Other  ·  "+prefs.v.map((_,i)=>textValue(i)).slice(0,4).join("  /  ");
  if(page==="aa")return "Android Auto  ·  Projection is phone-controlled. This screen shows a simulated connection.";
  if(["security","logo","name"].includes(page))return "Native control preview  ·  The startup logo and Bluetooth name stay unchanged";
  return title()+"  ·  Simulated controls and sample values";
}
function fit(){
  const fallback=document.body.classList.contains("full");
  const full=document.fullscreenElement===$("fit")||fallback;
  document.querySelector("main").style.zoom=full?1:Math.min(1,document.documentElement.clientWidth/932);
  const flat=full;
  $("fit").classList.toggle("flat",flat);
  const w=flat?800:932,h=flat?480:522;
  let scale=full?Math.min(innerWidth/w,innerHeight/h):1;
  const nav=$("fullNav"),vertical=full&&innerWidth-w*scale>=150;
  // Use the letterbox only. A touchscreen without the Fullscreen API needs
  // its own exit button even at an exact 5:3 aspect ratio.
  const reserve=fallback&&!vertical&&innerHeight-h*scale<104?52:0;
  if(reserve)scale=Math.min(innerWidth/w,Math.max(1,innerHeight-reserve)/h);
  const left=full?(innerWidth-w*scale)/2:0,top=full?(innerHeight-reserve-h*scale)/2:0;
  nav.hidden=!full||(!vertical&&!reserve&&top<52);
  nav.classList.toggle("vertical",vertical);
  nav.style.left=(vertical?innerWidth-left/2-31:(innerWidth-132)/2)+"px";
  nav.style.top=(vertical?(innerHeight-88)/2:innerHeight-(reserve+top)/2-20)+"px";
  $("fit").style.width=(w*scale)+"px";$("fit").style.height=(h*scale)+"px";
  $("unit").style.transform="translate("+left+"px,"+top+"px) scale("+scale+")";
}
async function fullscreen(){
  if(document.fullscreenElement){await document.exitFullscreen();return}
  if(document.body.classList.contains("full"))document.body.classList.remove("full");
  else try{await $("fit").requestFullscreen()}catch{document.body.classList.add("full")}
  fit();
}
function refit(){cancel();fit()}
document.addEventListener("fullscreenchange",refit);
window.addEventListener("resize",refit);
fit();
function surface(w,h){
  const c=document.createElement("canvas");c.width=w;c.height=h;return c;
}
function rgb(hex){return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))}
function mix(a,b,t){const c=rgb(a);return "#"+rgb(b).map((v,i)=>Math.round(c[i]+(v-c[i])*t).toString(16).padStart(2,"0")).join("")}
// Draw the Liberty icons from their editable geometry at the original design scale.
// No font files, pixel masks, firmware resources or static screen captures.
const iconCache=new Map(), backgrounds=new Map();
const cssColour=v=>typeof v==="number"?"#"+v.toString(16).padStart(6,"0"):v;
function sprite(key,fg=white,lit=accent()){
  const id=[key,fg,lit].join("/");
  if(iconCache.has(id))return iconCache.get(id).image;
  const [w,h]=data.sprites[key],image=surface(w,h),ctx=image.getContext("2d");
  fg=cssColour(fg);lit=cssColour(lit);
  if(key.startsWith("label_")){
    const caption=captions[key.slice(6)];
    ctx.font="600 "+(h===24?23:20)+"px Bahnschrift, Arial, sans-serif";
    ctx.fillStyle=fg;ctx.textBaseline="middle";ctx.textAlign="center";
    ctx.fillText(caption,w/2,h/2+1,w-1);
  }else if(key==="word"){
    const positions=[0,24,31,56,80,105,128,161,184,190,214];
    const sheen=ctx.createLinearGradient(0,3,0,21);
    for(const [p,a] of [[0,1],[.4,.64],[.5,.41],[.61,.85],[.93,1],[1,.6]])
      sheen.addColorStop(p,fg+Math.round(255*a).toString(16).padStart(2,"0"));
    [..."LIBERTY3.0R"].forEach((letter,i)=>{
      ctx.save();ctx.translate(positions[i],3);ctx.fillStyle=i===10?lit:sheen;
      ctx.fill(new Path2D(letterForms[letter]),"evenodd");ctx.restore();
    });
  }else if(key==="sti"){
    // Plain italic lettering in the same position as my car badge.
    ctx.strokeStyle=lit;ctx.lineWidth=1.8;ctx.lineJoin="round";
    ctx.font='italic bold 37px Arial,sans-serif';
    ctx.save();ctx.transform(1.43,0,-.13,1,1,0);ctx.strokeText("STi",3,30,57);ctx.restore();
  }else if(key==="compact"){
    ctx.drawImage(sprite("sti",fg,"#ff2855"),0,2,42,19);
    ctx.fillStyle="#505156";ctx.fillRect(48,5,1,14);
    ctx.drawImage(sprite("word",fg,lit),56,5,118,14);
  }else if(key==="aa"){
    // Navigation pointer drawn for the browser demo.
    ctx.lineJoin="round";ctx.strokeStyle=fg;ctx.fillStyle=fg;ctx.lineWidth=4;
    const arrow=new Path2D("M36 7L66 61H54L36 32L18 61H6Z");
    ctx.stroke(arrow);ctx.fill(arrow);
    ctx.fillStyle=lit;ctx.fill(new Path2D("M36 41L47 65L36 60L25 65Z"));
  }else{
    const [vw,vh,paths]=icons[key],scale=Math.min(w/vw,h/vh);
    ctx.translate((w-vw*scale)/2,(h-vh*scale)/2);ctx.scale(scale,scale);
    ctx.lineCap=ctx.lineJoin="round";
    for(const [cmd,hot,fill,line,coords] of paths){
      const p=cmd==="path"?new Path2D(coords):new Path2D();
      if(cmd==="circle")p.arc(...coords,0,2*Math.PI);
      if(cmd==="rect")p.roundRect(...coords);
      ctx.fillStyle=ctx.strokeStyle=hot?lit:fg;
      if(fill)ctx.fill(p);
      if(line){ctx.lineWidth=line;ctx.stroke(p)}
    }
  }
  iconCache.set(id,{image,rgba:ctx.getImageData(0,0,w,h).data});
  return image;
}
function stamp(out,key,x,y,fg,lit){
  const id=[key,fg,lit].join("/");
  const {width:w,height:h}=sprite(key,fg,lit);
  const rgba=iconCache.get(id).rgba, target=out.data;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const k=4*(j*w+i),a=rgba[k+3]; if(!a)continue;
    const t=4*((y+j)*out.width+x+i);
    for(let b=0;b<3;b++)target[t+b]=(rgba[k+b]*a+target[t+b]*(255-a))/255;
    target[t+3]=255;
  }
}
function blitOther(key,x,y,w=800,h=480){
  if(!backgrounds.has(key)){
    const c=surface(800,480),ctx=c.getContext("2d"),out=ctx.createImageData(800,480);
    const blue=key==="paper16";
    for(let j=0;j<480;j++)for(let i=0;i<800;i++){
      let colour=weave(i,j);
      if(key!=="paper17"){
        const r=j-310+95*Math.sin(i*.006-1.75);
        const line=Math.exp(-Math.abs(r)/5)*90+Math.exp(-Math.abs(r)/119)*45;
        const mesh=key==="paper12"?(((i+j)%9===0||(i-j)%9===0)?18:3):0;
        const t=key==="paper13"?0:Math.round((line+mesh)*(1-i/1300));
        colour=0x0b0c10+(blue?0x000101:0x010000)*t+Math.floor(t/5)*0x010101;
      }
      putColour(out,i,j,colour);
    }
    ctx.putImageData(out,0,0);backgrounds.set(key,c);
  }
  g.drawImage(backgrounds.get(key),x,y,w,h);
}
function resumeIcon(held){
  if(held)panel(419,6,54,54,2);
  for(const [i,h] of [9,22,30,16,24,11].entries())
    rectangle(431+5*i,33-h/2,3,h,1,held?white:accent());
}
// Local vector controls. Coordinates are logical LCD pixels; no sprite atlas is required.
function artwork(key){
  const [w,h]=({1034:[560,20],1112:[4,8],1205:[21,21],1179:[25,27]})[key]||[47,18];
  const canvas=surface(w,h);
  drawControl(canvas.getContext("2d"),Number(key));
  return canvas;
}
function blit(key,x,y,w,h){
  if(!Number.isInteger(+key))return blitOther(key,x,y,w,h);
  key=Number(key);
  g.save();
  g.translate(x,y);
  if(w&&h){
    const [cw,ch]=key===1234?[52,222]:key===1283?[221,395]:
      [1174,1259,1176,1265,1228,1261].includes(key)?[332,254]:[168,148];
    g.scale(w/cw,h/ch);
  }
  drawControl(g,key);
  g.restore();
}
function drawControl(c,k){
  const a=accent(),ink="#f6f7fb",rim="#515660",deep="#101217";
  const has=(...ids)=>ids.includes(k);
  const shade=(amount)=>mix("#07090e",a,amount);
  const fill=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  function path(d,col=ink,width=2,solid=false){
    const p=new Path2D(d);
    if(solid){c.fillStyle=col;c.fill(p)}
    else{c.strokeStyle=col;c.lineWidth=width;c.stroke(p)}
  }
  function circle(x,y,r,col=ink,lw=2,fillColor){
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);
    if(fillColor){c.fillStyle=fillColor;c.fill()}
    if(lw){c.lineWidth=lw;c.strokeStyle=col;c.stroke()}
  }
  function at(x,y,scale,fn,angle=0){
    c.save();c.translate(x,y);c.scale(scale,scale);c.rotate(angle);fn();c.restore()
  }
  c.lineCap="round";c.lineJoin="round";
  if(has(1034,1032)){
    for(let i=0;i<40;i++)fill(i*14,0,12,20,k===1034?a:"#40444c");
    return;
  }
  if(has(1112,1114))return fill(0,0,k===1112?4:800,8,k===1112?a:rim);
  if(has(1179,1205)){
    const x=k===1179?12.5:10.5,y=k===1179?13.5:10.5;
    circle(x,y,9,ink,2,shade(.65));
    path("M"+x+" 2v"+(2*y-4)+"M2 "+y+"h"+(2*x-4),ink,2);
    return;
  }
  if(has(627,651)){
    at(23,9,1,()=>path("M-18 -8L-4 0L-18 8ZM0 -8L14 0L0 8Z",ink,0,true),k===651?Math.PI:0);
    return;
  }

  // Chamfered keys and low-contrast inset panels.
  function button(w,h,on=false,down=false){
    const edge=on||down?a:rim,r=6;
    const d="M"+r+" .5H"+(w-r)+"L"+(w-.5)+" "+r+"V"+(h-r)+"L"+(w-r)+" "+(h-.5)+"H"+r+"L.5 "+(h-r)+"V"+r+"Z";
    path(d,gradient(0,h,down?shade(.29):on?shade(.41):"#2e3239",down?shade(.58):on?shade(.10):"#101216"),0,true);
    path(d,edge,1);
  }
  function caption(s,w,h,size=21,col=ink){text(s,1,0,w-2,h,size,"center",col)}
  function storey(x,y,width,height){
    rectangle(x,y,width,height,6,gradient(y,height,"#22262c","#0e1014"),rim)
  }
  function arrow(w,h,direction,down=false,disabled=false){
    if(disabled)c.globalAlpha*=.4;
    button(w,h,false,down);
    if(w===50)return at(w/2,h/2,1,()=>path("M-9 4L0 -5L9 4",ink,3),direction*Math.PI/2);
    at(w/2,h/2,1,()=>path("M-9 6L0 -8L9 6Z",ink,0,true),direction*Math.PI/2);
  }
  function mic(){
    rectangle(-6,-17,12,22,6,ink);
    path("M-10 -4v3a10 10 0 0 0 20 0v-3M0 9v6M-6 15h12",ink,2.8);
  }
  function receiver(col=ink){
    path("M-16 -15L-10 -19L-5 -10L-8 -6Q-5 2 5 8L10 5L18 10L15 16Q12 20 4 16Q-10 9 -16 -7Q-19 -13 -16 -15Z",col,0,true)
  }
  function speaker(sign=""){
    path("M-21 -7H-14L-2 -16V16L-14 7H-21Z",ink,1,true);
    if(sign==="x")path("M7 -7L21 7M7 7L21 -7",a,3);
    else if(sign){path("M6 0H22"+(sign==="+"?"M14 -8V8":""),a,3)}
    else path("M6 -7Q12 0 6 7M13 -13Q24 0 13 13",a,3);
  }
  function dial(cx,cy,r){
    circle(cx,cy,r,rim,1,"#0e1015");
    circle(cx,cy,r*.72,"#262931",4);
    circle(cx,cy,r*.32,"#8b939e",1,"#4b5059");
  }
  function tune(){
    for(let i=0;i<5;i++){
      const x=-28+14*i,y=[-11,5,-20,12,-5][i];
      fill(x-1.4,-27,2.8,54,ink);
      rectangle(x-5,y-4,10,9,2,a);
      fill(x-2,y-1,4,3,deep)
    }
  }
  function gear(){
    for(let i=0;i<8;i++)at(0,0,1,()=>fill(-4,-25,8,10,ink),i*Math.PI/4);
    circle(0,0,15,ink,9);
  }
  function note(){
    path("M-12 10V-17L15 -24V2M-12 -10L15 -17",ink,3);
    circle(-19,10,7,ink,3);circle(8,2,7,ink,3);
  }
  function contact(){
    rectangle(-12,-14,26,28,3,deep,ink);
    circle(2,-5,4);path("M-5 8Q2 -3 9 8M-16 -8H-10M-16 0H-10M-16 8H-10");
  }
  function connect(x,y,scale=1){
    at(x,y,scale,()=>{rectangle(-10,-16,21,33,10,a);path("M-5 -6L5 5L0 11V-11L5 -5L-5 6",deep,2)});
  }
  if(has(53,111))return connect(11,16);
  if(has(147,205,1120,1150)){
    if(has(205,1150))button(80,50,true);
    return path("M39 17L31 25L39 33M31 25H51",a,2);
  }
  if(has(154,165,1117,1139)){
    if(has(154,1117))button(80,50,true);
    return at(40,25,.56,tune);
  }
  if(has(97,118,1010,1011)){
    const w=has(97,118)?62:80;
    if(has(97,1011))button(w,50,true);
    return at(w/2,25,1,mic)
  }
  if(k===95){button(213,50);fill(0,14,2,22,a);fill(181,9,1,32,rim);return}
  if(has(193,209)){button(108,50,false,k===209);return caption("INITIALIZE",108,50,17)}
  if(has(1121,928)){
    if(k===928)return rectangle(0,0,784,402,8,gradient(0,402,"#212328","#090a0d"),a);
    fill(2,2,722,398,"#0b0d12bb");
    return path("M1 1H725V401H86V135H1Z",a,2)
  }
  if(has(1122,1123,1137)){
    if(k!==1123)fill(0,0,630,78,shade(k===1137?.45:.23));
    fill(0,77,630,1,shade(.45));return;
  }
  if(has(1124,1145,1149))return button(74,122,k===1124,k===1149);
  if(has(1005,955,271,1129,266,1041,1039,1067,1088,300)){
    if(k===955){
      path("M17 52L32 66L25 76V46L32 55L17 71",a,2.5);
      for(const y of [51,61,71]){fill(41,y,3,3,ink);fill(48,y,11,3,ink)}
      return
    }
    if(k===271)return connect(37,61,1.58);
    if(has(1067,1088,1039)){
      at(37,66,1,receiver);
      return at(48,41,.75,()=>path("M-10 -9L8 9H-6M8 9V-4",k===1039?"#ff536e":ink,4),k===1088?Math.PI:0)
    }
    return at(37,61,k===1005?1:1.2,k===1005?gear:k===1041?contact:k===266?()=>path("M-14 -12H6V12H-14ZM6 -4L16 -12V12L6 4Z"):note)
  }
  if(has(1108,1141,1119,1126))return arrow(50,56,has(1108,1141)?0:2,has(1141,1126));
  if(has(1118,1051))return rectangle(0,0,10,k===1051?389:260,4,deep,rim);
  if(k===1127){
    rectangle(0,0,8,52,4,a);
    for(const y of [22,26,30])fill(2,y,4,1,"#14171d92");
    return
  }
  if(has(615,629,633,667)){
    button(44,44,false,has(633,667));
    return path(has(615,667)?"M26 13L17 22L26 31":"M18 13L27 22L18 31",ink,3)
  }
  if(has(641,677,948,964,974,980,995,1007)){
    if(has(641,677)){
      if(k===641)button(66,44,true);
      return path("M34 14L42 22L34 30M42 22H23",k===641?ink:a,2)
    }
    button(66,44,false,has(948,974,980));
    if(has(980,1007))return path("M24 16H42L40 34H26ZM22 11H44M29 7H37M31 20V30M35 20V30");
    path("M26 15H21A7 7 0 0 0 21 29H26M40 15H45A7 7 0 0 1 45 29H40",ink,3.5);
    if(has(964,974))path("M23 22H43",a,3.5);
    return
  }
  if(has(945,983,985,994))return arrow(102,44,has(945,983)?0:2,has(945,985));
  if(has(981,1251)){const w=k===981?102:80,h=k===981?44:50;rectangle(0,0,w,h,1,"#030407",rim);fill(0,3,1,h-6,a);return}
  if(has(957,1036)){
    const h=k===957?480:113;
    fill(0,0,800,h,gradient(0,h,"#22252c","#0b0c10"));fill(0,0,800,2,a);return
  }
  if(has(989,1008)){
    rectangle(5,5,34,34,3,deep,muted);
    if(k===989)path("M12 21L19 29L33 12",a,4);return
  }
  if(k===520){storey(0,0,488,296);fill(42,1,404,2,a);return}
  if(has(503,504,1094,1057,991,1000))return button(has(503,504)?176:has(991,1000)?480:420,56,false,has(504,1057,991));
  if(has(523,512,514,522,508,511)){
    const frame=[523,512,514,522,508,511].indexOf(k);
    for(let i=0;i<12;i++)at(45,45,1,()=>path("M0 -21V-35",shade(.11+i*.08),6),(i+frame*2)*Math.PI/6);
    return
  }
  if(has(952,968,1013,1026))return fill(0,0,({952:600,968:6,1013:432,1026:2})[k],k<1000?11:8,has(952,1013)?rim:a);
  if(has(1031,1035))return at(36,32,1.55,()=>speaker(k===1031?"x":""));
  if(k===1030)return rectangle(0,0,35,35,5,deep,rim);

  // Telephone, directory and steering wheel controls.
  if(has(1047,1087,1075,1083,1045,1092)){
    const hang=has(1075,1083),mute=has(1045,1092);
    const colour=mute?a:hang?"#ff5349":"#27da88",down=has(1087,1083,1045);
    const intensity=mute?.27:.72;
    rectangle(0,0,180,150,6,gradient(0,150,mix(deep,colour,down?.31:intensity),mix(deep,colour,down?.66:intensity*.6)),colour);
    at(90,75,2.7,mute?mic:receiver,hang?2.36:0);
    if(mute)path("M59 42L121 108",a,6);
    return
  }
  if(k===1074){rectangle(0,0,440,50,7,"#0b0d0f",rim);fill(106,49,228,1,a);return}
  if(has(1089,1084,1090)){
    if(k===1089)c.globalAlpha*=.48;
    return button(107,56,false,k===1084)
  }
  if(has(1076,1079,1086,1080,1055,1044,1078,1046,1060,1059,1071,1043,1061)){
    if(has(1060,1059,1071))c.globalAlpha*=.4;
    if(!has(1078,1071))button(44,44,false,has(1079,1080,1044,1046,1061));
    if(has(1076,1079))return path("M6 22L16 11H36V33H16ZM21 18L29 26M21 26L29 18");
    if(has(1055,1044,1059))return at(22,22,1,contact);
    if(has(1086,1080,1060)){
      path("M8 16A15 15 0 1 1 8 28M8 8V16H16M22 13V22L29 26",ink,2.3);return
    }
    if(has(1043,1061)){
      for(let i=0;i<12;i++)circle(12+i%3*10,7+Math.floor(i/3)*10,2,ink,0,ink);
      return
    }
    return at(22,22,1,mic);
  }
  if(has(1040,1048,1062,1064)){button(337,64,false,has(1048,1062));return path("M148 32H188L178 23M148 32L158 41",a,3)}
  if(has(1085,1093,1056,1069)){
    if(has(1085,1056))c.globalAlpha*=.5;
    if(has(1085,1093))return at(35,25,1,()=>speaker());
    rectangle(23,5,24,40,3,deep,ink);fill(31,40,8,2,ink);return
  }
  if(k===1068)return at(72,82,3,mic);
  if(has(1052,1054)){button(80,50,false,k===1054);return path("M40 8V31L31 22M40 31L49 22M24 31V39H56V31",ink,3)}
  if(k===951){
    const leather=c.createRadialGradient(144,145,103,144,145,127);
    ["#08090d","#383a40","#585a60","#24272e","#090a0f"].forEach((col,i)=>leather.addColorStop(i/4,col));
    circle(144,145,115,leather,24);
    c.save();c.setLineDash([2,5]);circle(144,145,103,a,1.2);c.restore();
    path("M50 115L144 103L239 115V163Q177 172 166 248H122Q111 172 50 163Z",gradient(103,145,"#41434a","#090a0e"),0,true);
    for(const x of [54,198]){
      rectangle(x,119,36,62,8,gradient(119,62,"#dfe1e4","#50535a"));
      for(let i=0;i<2;i++)rectangle(x+5,130+19*i,26,18,3,deep,rim)
    }
    circle(144,145,49,gradient(96,98,"#dddfe3","#54565b","#bcc0c2"),5,gradient(100,94,"#303239","#17191e"));fill(139,18,10,23,a);
    for(let i=0;i<5;i++)at(120+i*10,136,1,()=>path("M0 18L7 0H13L6 18Z",shade(.32+i*.17),0,true));
    return
  }
  if(has(935,1002,959,975,992,996,937,960,965)){
    if(k===996)return caption("SRC",107,56,26);
    return at(53,28,1,()=>{
      if(has(935,1002,959))speaker(k===935?"+":k===959?"x":"-");
      else if(has(975,992)){path("M-22 -9L-2 0L-22 9ZM-2 -9L18 0L-2 9Z",ink,0,true);fill(19,-9,5,18,a)}
      else if(k===965)mic();
      else receiver();
    },k===975?Math.PI:k===960?2.36:k===937?2.88:0)
  }

  // Library, tuner and movie toolbar.
  if(has(1103,1134)){button(64,52,false,k===1103);return path("M12 35H46V14M36 23L46 13L56 23",ink,3)}
  if(has(1104,1102,256,244,261)){
    if(k===1104)return path("M4 9H17L22 14H40V35H4ZM4 19H40",a,2.5);
    if(k===1102)return at(23,24,.7,note);
    if(k===256)return path("M5 9H38V35H5ZM17 15L28 22L17 29Z");
    return path(k===261?"M15 12V32M28 12V32":"M14 9L34 22L14 35Z",a,4,k===244)
  }
  if(has(611,644,668,662))return caption(({611:"ST",644:"LOC",668:"AF",662:"TI"})[k],60,23,17,a);
  if(has(150,234,1148,1107,1111))return button(133,68,k===1107,has(234,1148));
  if(has(143,191,220,198,152,170)){
    button(267,68,false,has(143,191,220));return caption(has(143,198)?"16:9":has(191,152)?"4:3":"Normal",267,68,22)
  }
  if(has(1115,1095,1096))return at(18,21,.8,k===1115?note:k===1095?contact:()=>dial(0,0,17));
  if(has(1131,1100,1143,1151)){
    if(k===1143){fill(15,0,6,20,ink);fill(26,0,6,20,ink);return}
    return at(23,10,1,()=>{if(k!==1100)fill(10,-10,4,20,a);path("M-9 -10L8 0L-9 10Z",ink,0,true)},k===1131?Math.PI:0)
  }
  if(has(1099,1146,1147,1101,1106,1109,1132,1136))return caption(k===1136?"LIST":has(1099,1146,1147)?"MIX":k===1132?"RPT 1":"RPT",68,48,19,has(1099,1147,1109,1132)?a:ink);
  if(has(78,109,112,115,117,81)){
    if(k===81)return at(28,28,1,gear);
    if(k===115)return connect(87,74,2.7);
    if(k===117)return at(87,74,2,receiver);
    return caption(k===78?"RADIO":k===109?"AV-IN":"USB",174,148,26,a)
  }

  // Audio settings pictograms.
  if(has(1219,1281,1217)){button(168,148,k===1281,k===1219);fill(22,87,124,1,shade(.33));return}
  if(has(1285,1160,1258,1249,1240)){
    return at(84,43,1,()=>{
      if(k===1285)return tune();
      if(k===1160){
        rectangle(-22,-29,16,12,4,deep,ink);
        path("M-24 -11L-17 17H2M-16 -11L-11 10H8M-11 24H1",ink,3)
      }
      if(k===1249)note();
      if(has(1160,1249))return path("M19 -13Q29 -3 19 7M25 -20Q41 -3 25 14",a,3);
      if(k===1258){
        rectangle(-29,-26,32,54,6,deep,ink);circle(-13,-14,6);circle(-13,9,11);circle(-13,9,4,a);
        path("M10 18L29 -16",ink,3);path("M9 -16H17L29 18",a,3);return
      }
      rectangle(-28,-28,56,56,9,deep,ink);circle(0,0,9,a,3);
      path("M0 -22V-13M0 13V22M-22 0H-13M13 0H22");
      for(const x of [-19,19])for(const y of [-19,19])circle(x,y,2,ink,0,ink)
    })
  }
  if(has(944,982,1003,1225,1260,1239,1152,1263,1237,1169,1192,1199,1203,1272,1236,1172,1178,1214)){
    const w=has(944,982,1003)?142:has(1225,1260,1239)?88:has(1152,1263,1237)?176:has(1169,1192,1199)?140:has(1203,1272,1236)?251:102;
    button(w,[142,88,176].includes(w)?56:44,has(982,1260,1263,1199,1272,1178),has(1003,1239,1152,1192,1203,1214));
    if(w===142)fill(35,51,72,1,muted);return
  }
  if(has(950,954,932,978,941,934,1001,943))return arrow(80,44,has(950,954)?0:has(932,978)?2:has(941,934)?3:1,has(954,978,934,943));
  if(has(1224,1286,1198,1266,1168,1154))return arrow(52,56,has(1224,1286,1198)?0:2,has(1286,1168),has(1198,1154));
  if(k===1216){rectangle(1,1,62,24,3,shade(.6),a);text("dB",36,0,23,24,16);return}
  function band(focus=false){
    fill(0,0,52,222,focus?shade(.28):gradient(0,222,"#15181e","#090b0e"));
    c.strokeStyle=focus?ink:rim;c.lineWidth=2;c.strokeRect(1,1,50,220);
    for(let i=0;i<19;i++)fill(1,11+11*i,9,1,focus?white:rim)
  }
  function knob(){
    rectangle(1,1,46,18,2,gradient(0,18,a,shade(.61)),a);
    fill(4,3,41,1,"#ffffff36")
  }
  if(k===1223)return knob();
  if(k===1234)return band();
  const focus=[1208,1213,1250,1255,1166,1222,1229,1226,1195,1173,1218,1292,1245].indexOf(k);
  if(focus>=0){
    band(true);rectangle(0,222,52,40,0,"#07080a",white);
    text(frequencies[focus],2,222,48,40,18);return
  }
  if(k===1271){
    fill(0,0,749,277,"#0008");
    for(let i=0;i<13;i++){
      at(40+i*52,15,1,()=>band());
      text(frequencies[i],41+52*i,237,50,40,18,"center",muted)
    }
    for(const gain of [9,7,5,3,0,-3,-5,-7,-9])text((gain>0?"+":"")+gain,1,15+(9-gain)*11,32,22,17,"right");
    text("[dB]",0,-2,39,18,15);text("[Hz]",716,237,33,40,15);return
  }
  if(k===1235)return storey(0,0,360,358);
  if(has(1174,1259,1176,1265,1228,1261)){
    const boost=[1174,1259,1176,1265].indexOf(k);
    c.translate(0,73);c.scale(332/676,.49);
    for(let i=0;i<13;i++){
      const level=k===1228?4*Math.pow((i-6)/6,2):Math.max(0,boost)*2.6*Math.max(0,1-i/6);
      at(i*52,0,1,()=>{band();c.translate(2,101-11*level);knob()})
    }
    return
  }

  // Cabin diagrams and speaker selectors.
  function seat(x,y,s=1){
    at(x,y,s,()=>{
      rectangle(-32,-40,64,88,13,"#171a20","#858b98");
      rectangle(-23,-32,46,42,6,"#262930",rim);
      rectangle(-24,14,48,28,4,deep,rim);
      rectangle(-13,-44,26,17,4,"#333741","#838996");
      for(const side of [-1,1]){
        fill(side*21,-24,1,32,a);fill(side*21,18,1,21,a)
      }
      for(const t of [-18,-10,-2,22,32])fill(-16,t,32,1,rim)
    })
  }
  function cabinSeats(){
    seat(-54,-72);seat(54,-72);
    rectangle(-88,10,176,109,12,"#17191e","#898f9a");
    for(let i=-1;i<=1;i++)seat(i*55,64,.80)
  }
  if(has(1252,1232)){
    rectangle(0,0,265,297,0,deep,rim);at(132,148,1,cabinSeats);
    if(k===1252){
      for(let i=-15;i<=15;i++){
        fill(132+i*8,13,1,270,i===0?shade(.55):"#8c96aa36");
        fill(12,148+i*9,240,1,i===0?shade(.55):"#8c96aa36")
      }
    }else for(const [x,y] of [[73,96],[191,96],[132,96],[132,147]])circle(x,y,10,muted,1,deep);
    return
  }
  if(k===1283){
    rectangle(16,7,189,382,51,gradient(0,395,"#292c32","#0d0f14"),"#9197a1");
    rectangle(28,35,165,315,39,"#0c0e12",rim);
    path("M39 119L33 94Q110 48 188 94L182 119Q111 102 39 119Z","#202631",0,true);
    path("M41 113L69 88M47 116L70 96M170 91L185 106","#69727b",1);
    at(110,213,.81,cabinSeats);
    circle(151,113,10,"#8c949e",2,"#181a20");
    path("M142 113H160M151 113V123","#8c949e",2);
    for(const side of [1,-1])at(110,112,1,()=>{
      c.scale(side,1);path("M86 -2L103 -8V3L86 7Z","#838992",1.3)
    });
    for(const x of [32,156])rectangle(x,356,33,9,4,shade(.4),rim);
    return
  }
  if(has(1189,1200,1238,1257,1171,1201)){
    const cone=()=>path("M-10 -13L3 -5H9V5H3L-10 13ZM-4 -9V9",has(1200,1257,1201)?a:rim,2);
    if(has(1171,1201))for(const x of [16,51])at(x,11,1,cone,Math.PI/2);
    else at(11,17,1,cone,has(1238,1257)?Math.PI:0);
    return
  }
  if(has(1204,1165,1206)){c.globalAlpha*=.78;return button(237,80,k===1165,k===1204)}
  if(has(1243,1184,1256)){
    dial(25,38,19);if(k!==1256)dial(204,38,19);
    text(k===1243?"Front Speaker":k===1184?"Rear Speaker":"Subwoofer",49,0,133,76,18);return
  }
  if(has(1197,1215)){button(150,40,k===1215);caption(k===1215?"Phase 180°":"Phase 0°",150,40,18);return}
  if(k===1220){
    fill(0,0,539,213,"#07090dee");
    for(let i=0;i<3;i++)for(let j=1;j<10;j++)
      fill(32+140*(i+Math.log10(j)),9,1.4,180,rim);
    fill(522,9,1,180,rim);
    for(let i=0;i<4;i++){
      const py=[61,98,158,189][i];fill(32,py,490,1,i?rim:shade(.51));
      if(i<3)text([0,-3,-8][i],0,py-9,28,18,15,"right")
    }
    text("[dB]",1,0,31,20,14);
    ["100Hz","1kHz","10kHz","20kHz"].forEach((s,i)=>text(s,[131,271,404,475][i],190,62,22,15));
    return
  }
  const curves=[[1212,1270,1274,1277,1287,1231],[1268,1211,1162,1155,1170,1280],[1290,1227,1153,1191,1157,1253]];
  const group=curves.findIndex(ids=>ids.includes(k));
  if(group>=0){
    const idx=curves[group].indexOf(k),colour=["#67ed45","#ffca33","#7fe4fa"][group];
    if(idx===5){
      const fade=c.createLinearGradient(0,0,200,0);fade.addColorStop(0,shade(.43));fade.addColorStop(1,"#10111600");
      fill(0,0,200,30,fade);
      text(["Front speaker","Rear speaker","Subwoofer"][group],8,0,183,30,20,"left");return
    }
    if(idx===4)return fill(0,0,468,3,colour);
    const run=[95,56,32,18][idx];
    if(group===2)path("M0 1H450Q463 1 466 16L"+(466+run)+" 124",colour,2.5);
    else path("M"+(18-run)+" 124L18 16Q20 1 33 1H482",colour,2.5);
    return
  }
  throw new Error("Unknown control "+k)
}
function paint(x,y,w,h,colour){g.fillStyle=colour;g.fillRect(x,y,w,h)}
function gradient(y,h,...stops){
  const gd=g.createLinearGradient(0,y,0,y+h);
  stops.forEach((s,i)=>gd.addColorStop(i/(stops.length-1),s));return gd;
}
function rectangle(x,y,w,h,r,fill,line=null){
  g.beginPath();g.roundRect(x+.5,y+.5,w-1,h-1,r);g.fillStyle=fill;g.fill();
  if(line){g.lineWidth=1;g.strokeStyle=line;g.stroke()}
}
function text(value,x,y,w,h,size=24,align="center",ink=white,font="Receiver",weight=400){
  g.font=weight+" "+size+"px "+font+",Arial,sans-serif";g.textBaseline="middle";g.textAlign=align;g.fillStyle=ink;
  g.fillText(String(value),x+(align==="center"?w/2:align==="right"?w:0),y+h/2+1,w);
}
function label(value,x,y,w,h,size=23,align="center",ink=white){
  text(value,x,y,w,h,size,align,ink,"Bahnschrift",600);
}
function wrap(message,x,y,w,h,size=23,ink=white){
  g.font=size+"px Receiver,Arial";const lines=[];let line="";
  for(const part of message.split(/\s+/)){
    if(line&&g.measureText(line+" "+part).width>w){lines.push(line);line=""}
    line+=(line?" ":"")+part;
  }
  lines.push(line);
  if(lines.length===2){
    // Preserve complete short warning sentences on separate lines.
    const parts=message.split(/(?<=[.?!])\s+/);
    if(parts.length===2&&parts.every(s=>g.measureText(s).width<=w))lines.splice(0,2,...parts);
  }
  const step=Math.min(size+10,Math.floor(h/lines.length));
  lines.forEach((v,i)=>text(v,x,y+(h-lines.length*step)/2+step*i,w,step,Math.min(size,step-2),"center",ink));
}
// The same panel geometry is used for normal, held and disabled tiles.
const panels=new Map();
function blend(a,b,t){
  const s=256-t;
  return (((a&0xff00ff)*s+(b&0xff00ff)*t)>>>8&0xff00ff)|(((a&0xff00)*s+(b&0xff00)*t)>>>8&0xff00);
}
// Firmware composes indexed lettering before passing an opaque strip to Orange.
const bars=new Map(),hex=s=>parseInt(s.slice(1),16);
function nativeBar(y,h,top,bottom,marks,rule=false){
  const id=JSON.stringify([h,top,bottom,marks,rule,accent()]);
  if(!bars.has(id)){
    const c=surface(800,h+(rule?2:0)),ctx=c.getContext("2d"),out=ctx.createImageData(c.width,c.height),d=out.data;
    const put=(i,v)=>{d[i]=v>>16;d[i+1]=(v>>8)&255;d[i+2]=v&255;d[i+3]=255};
    for(let row=0;row<h;row++){
      const colour=blend(top,bottom,Math.trunc(row*256/h));
      for(let x=0;x<800;x++)put((row*800+x)*4,colour);
    }
    for(const [key,x,v,fg,hot] of marks)stamp(out,key,x,v-y,fg,hot);
    if(rule){
      const colour=hex(accent());
      for(let x=0;x<800;x++){
        const t=x<100?80+Math.trunc(176*x/100):256-Math.trunc((x-100)*182/700);
        const line=blend(0x040408,colour,t),i=(h*800+x)*4;
        put(i,line);put(i+3200,line);
      }
    }
    ctx.putImageData(out,0,0);
    if(bars.size===16)bars.delete(bars.keys().next().value);
    bars.set(id,c);
  }
  g.drawImage(bars.get(id),0,y);
}
function weave(x,y){
  const dx=x-400,dy=y-173,phase=(42*x+29*y+25)&255;
  const shade=15-Math.min(15,Math.trunc((dx*dx+2*dy*dy)/11100))+(phase<51?11:0);
  return 0x08090c+shade*0x010101+(shade>>2);
}
function putColour(image,x,y,v){
  const k=(y*image.width+x)*4,d=image.data;
  d[k]=v>>16;d[k+1]=(v>>8)&255;d[k+2]=v&255;d[k+3]=255;
}
let carbonFace;
function carbon(){
  if(!carbonFace){
    carbonFace=surface(800,348);
    const ctx=carbonFace.getContext("2d"),out=ctx.createImageData(800,348);
    for(let v=0;v<348;v++)for(let x=0;x<800;x++)putColour(out,x,v,weave(x,v+68));
    ctx.putImageData(out,0,0);
  }
  return carbonFace;
}
function nativePanel(w,h,state,tile="",marks=[],x=0,y=0){
  const lit=state===1||state===2,edge=lit?parseInt(accent().slice(1),16):state===3?0x292b30:state===4?0x33353b:0x484a51;
  const pad=tile&&prefs.v[1]===0?7:0;
  const id=[w,h,state,edge,tile,pad,x,y,tile?accent():"",...marks].join(".");
  if(panels.has(id))return panels.get(id);
  const c=surface(w+2*pad,h+2*pad),ctx=c.getContext("2d"),out=ctx.createImageData(c.width,c.height);
  const p=new Uint32Array(w),corners=[7,5,4,3,2,1,1],fg=0xf7f7f9;
  const hot=edge===0xffffff?0xa1a7b1:edge===0xff2855?0xed092d:edge;
  const sample=(x,v)=>{
    if(state===4)return 0x0b0d10;
    const line=Math.trunc(166*v/h)+Math.trunc(48*x/w);
    if(state===3)return blend(0x212328,0x0d0e11,line);
    if(!lit)return line<88?blend(0x32353a,0x202227,Math.trunc(line*256/88)):
        blend(0x202227,0x111216,Math.min((line-88)*3,256));
    const dx=Math.trunc((2*x-w)*90/w),light=102-Math.trunc(161*v/h)-Math.trunc(dx*dx/105);
    const amount=30+Math.max(0,Math.trunc((120-line)*3/4))+Math.max(0,light)+(state===2?45:0);
    return blend(0x09080c,hot,Math.min(238,amount));
  };
  const halo=(j,v)=>{
    const a=j<10?10-j:j>=w-10?j-w+11:0,b=v<10?10-v:v>=h-10?v-h+11:0;
    const d=Math.trunc((a*a+b*b-100)/26),fall=d<=0?7:7-Math.min(d,7);
    let colour=blend(weave(x+j,y+v),0,fall*(v>=h-4?23:13));
    if(lit){
      const glow=v>=h&&j>Math.trunc((w-76)/2)&&j<Math.trunc((w+76)/2);
      colour=blend(colour,edge,fall*fall*(glow?2:1));
    }
    putColour(out,j+pad,v+pad,colour);
  };
  for(let v=-pad;v<h+pad;v++){
    if(v<0||v>=h){for(let j=-pad;j<w+pad;j++)halo(j,v);continue}
    const dy=Math.min(v,h-1-v),left=corners[dy]||0,weight=dy<4?2:1,mid=Math.floor((w-76)/2);
    if(pad)for(let j=-pad;j<left;j++){halo(j,v);halo(w-1-j,v)}
    if(!dy)p.fill(edge,left,w-left);
    else{
      const step=lit?3:8;
      for(let j=left;j<w-left;j+=step){
        let colour=sample(j+(step>>1),v);
        if(lit&&dy<10)colour=blend(colour,edge,(10-dy)*6);
        if(v===1)colour=blend(colour,fg,lit?32:15);
        if(h-v<=4)colour=blend(colour,0,(v-h+5)*20);
        p.fill(colour,j,Math.min(w-left,j+step));
      }
      for(let j=0;j<weight;j++)p[left+j]=p[w-1-left-j]=edge;
      if(lit)for(let j=weight;j<9;j++){
        const t=(9-j)*6,a=left+j,b=w-1-a;
        p[a]=blend(p[a],edge,t);p[b]=blend(p[b],edge,t);
      }
    }
    if(lit&&w>=100&&(!dy||v>=h-4))p.fill(blend(edge,fg,dy?26:64),mid,mid+76);
    for(let u=left;u<w-left;u++)putColour(out,u+pad,v+pad,p[u]);
  }
  if(tile){
    const ink=state===3?0x797c82:fg,flare=state===3?0x505158:parseInt(accent().slice(1),16);
    for(const [key,y] of [[tile,21],["label_"+tile,105]])
      stamp(out,key,pad+Math.floor((w-data.sprites[key][0])/2),y+pad,ink,flare);
  }
  for(const mark of marks)stamp(out,...mark);
  ctx.putImageData(out,0,0);
  if(w===422&&h===72&&!pad){c.field=out.data;c.faceKey=id}
  if(panels.size===64)panels.delete(panels.keys().next().value);
  panels.set(id,c);return c;
}
function panel(x,y,w,h,state=0){
  if(liberty()&&(isLaunch()||isUtility())){g.drawImage(nativePanel(w,h,state),x,y);return}
  const active=state===1||state===2, hot=state===2;
  if(state===4){rectangle(x,y,w,h,9,base,"#3b3f46");return}
  let fill=gradient(y,h,"#32353a","#202227","#111216"),line="#45474e";
  if(state===3){line="#2c2e32";fill=gradient(y,h,"#1f2125","#121316")}
  if(active){
    fill=gradient(y,h,mix("#10070b",accent(),hot?.64:.43),mix("#0e090e",accent(),hot?.31:.11));
    line=hot?white:accent();
  }
  rectangle(x,y,w,h,Math.min(9,h/6),fill,line);
}
function target(key,name,x,y,w,h,fn,enabled=true,selected,drag){
  targets.push({key,name,x,y,w,h,fn,enabled,selected,drag});
  return pressed===key&&enabled;
}
function button(key,name,x,y,w,h,fn,selected=false,enabled=true,size=23){
  const down=target(key,name,x,y,w,h,fn,enabled,selected);
  panel(x,y,w,h,!enabled?3:down?2:selected?1:0);
  text(name,x+4,y,w-8,h,size,"center",enabled?white:"#747b85");
}
function actionIcon(key,name,art,x,y,w,h,fn,selected=false,enabled=true){
  const down=target(key,name,x,y,w,h,fn,enabled,selected);
  panel(x,y,w,h,!enabled?3:down?2:selected?1:0);
  const icon=artwork(art);
  g.save();g.globalAlpha=enabled?1:.37;g.drawImage(icon,x+Math.round((w-icon.width)/2),y+Math.round((h-icon.height)/2));g.restore();
}
function targetsToDOM(){
  const prior=glass.contains(document.activeElement)?document.activeElement.dataset.action:null;
  for(let i=0;i<targets.length;i++){
    const t=targets[i];let b=glass.children[i];
    if(!b){b=document.createElement("button");b.type="button";glass.append(b)}
    const signature=[t.key,t.name,t.x,t.y,t.w,t.h,t.enabled,t.selected].join("|");
    if(b.dataset.render===signature)continue;
    b.dataset.action=t.key;b.dataset.render=signature;b.disabled=!t.enabled;
    b.setAttribute("aria-label",t.name);
    if(t.selected===undefined)b.removeAttribute("aria-pressed");else b.setAttribute("aria-pressed",String(!!t.selected));
    Object.assign(b.style,{left:t.x+"px",top:t.y+"px",width:t.w+"px",height:t.h+"px"});
  }
  while(glass.children.length>targets.length)glass.lastElementChild.remove();
  if(prior&&document.activeElement?.dataset.action!==prior){
    const next=[...glass.children].find(b=>b.dataset.action===prior&&!b.disabled)||glass.querySelector("button:enabled");
    if(next)next.focus({preventScroll:true});
  }
}
// The small fascia clock and the large utility figures are drawn from
// centre lines. No bitmap atlas, embedded font or receiver data is needed.
const periodShift=29;
const receiverDate=()=>face?.dateValue()??new Date();
function timeNow(date=receiverDate()){
  const h=date.getHours(),m=pad(date.getMinutes());
  return [pad(prefs.half?(h%12||12):h)+":"+m,prefs.half?(h>=12?"PM":"AM"):""];
}
function nightCaption(date,period){
  const y=date.getFullYear(),m=date.getMonth(),d=date.getDate();
  if(!valid(y,2000,2099)||!valid(m,0,11)||!valid(d,1,31))return period;
  if(y===2012&&m===4&&d===1)return period;
  const stamp=new Date(Date.UTC(y,m,d));
  if(stamp.getUTCDate()!==d||stamp.getUTCMonth()!==m)return period;
  const day=["SUNDAY","MONDAY","TUESDAY","WEDNESDAY","THURSDAY","FRIDAY","SATURDAY"];
  const month=["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"];
  return [day[stamp.getUTCDay()],d,month[m],period].filter(Boolean).join(" ");
}
function clockInk(ink){
  return typeof ink==="number"?"#"+ink.toString(16).padStart(6,"0"):ink;
}

// A short, square-ended stroke gives the header its chunky instrument look.
// Paths use a 16 × 26 construction grid, with room outside for the stroke.
const fasciaFigures=[
  "M2 0H14Q16 0 16 2V24Q16 26 14 26H2Q0 26 0 24V2Q0 0 2 0Z",
  "M3 6L7 0H10V26",
  "M1 0H14Q16 0 16 2V10Q16 12 14 12H2Q0 12 0 14V26H16",
  "M0 0H14Q16 0 16 2V24Q16 26 14 26H0M5 12H16",
  "M12 26V0H10L0 17V18H16",
  "M16 0H0V12H14Q16 12 16 14V24Q16 26 14 26H0",
  "M15 0H3Q0 0 0 3V24Q0 26 2 26H14Q16 26 16 24V14Q16 12 14 12H0",
  "M0 0H16V3L7 20V26",
  "M2 0H14Q16 0 16 2V24Q16 26 14 26H2Q0 26 0 24V2Q0 0 2 0ZM0 12H16",
  "M1 26H13Q16 26 16 23V2Q16 0 14 0H2Q0 0 0 2V11Q0 13 2 13H16"
].map(d=>new Path2D(d));
let fasciaCache=null;
function headerTime(time,red,held,period){
  const key=[time,red,held].join("/");
  if(fasciaCache?.key!==key){
    const plate=surface(137,64),ctx=plate.getContext("2d");
    ctx.strokeStyle=ctx.fillStyle=red?"#ff3c47":"#f7f7f9";
    ctx.lineWidth=6.7;ctx.lineJoin="bevel";ctx.lineCap="square";
    const draw=()=>{
      for(const [i,x] of [[0,17],[1,40.5],[3,76.5],[4,100]]){
        ctx.save();ctx.translate(x,21.5);ctx.scale(.94,1);
        ctx.stroke(fasciaFigures[Number(time[i])]);ctx.restore();
      }
      // Only the lower pip is illuminated in the compact clock.
      ctx.fillRect(63,38.5,6.6,6.6);
    };
    if(red&&!held){
      ctx.shadowColor="rgba(243,0,37,.72)";ctx.shadowBlur=15;draw();
      ctx.shadowColor="rgba(236,0,31,.6)";ctx.shadowBlur=6;
    }
    draw();fasciaCache={key,plate};
  }
  g.drawImage(fasciaCache.plate,655,0);
  if(period)headerPeriod(period,red);
}
function headerPeriod(period,red){
  g.save();
  g.font="bold 15px Arial, sans-serif";
  g.textBaseline="alphabetic";g.textAlign="center";
  g.fillStyle=red?"#ff4552":"#f7f7f9";
  g.fillText(period,650,39,22);
  g.restore();
}

// The open counters and lighter weight are easier to read on a dark screen.
// The same curves serve the stopwatch, decimal fields and OBD instruments.
const dialFigures=[
  "M30 0C10 0 0 11 0 31V69C0 89 10 100 30 100S60 89 60 69V31C60 11 50 0 30 0Z",
  "M8 19L35 0H37V100",
  "M1 22C4 7 14 0 31 0C50 0 59 10 59 25C59 38 50 47 39 57L1 94V100H60",
  "M3 0H56V5L25 44H33Q60 44 60 71Q60 100 30 100Q7 100 0 81",
  "M39 0L0 68V73H60M46 42V100",
  "M57 0H6L3 49Q15 40 32 40Q60 40 60 69Q60 100 30 100Q6 100 0 82",
  "M53 1Q22 0 8 29Q0 44 0 69Q0 100 30 100Q60 100 60 71Q60 42 31 42Q9 42 1 59",
  "M0 0H60V5L20 100",
  "M30 0C12 0 2 10 2 24S13 47 30 47S58 38 58 24S48 0 30 0ZM30 47C10 47 0 57 0 73S11 100 30 100S60 89 60 73S50 47 30 47Z",
  "M7 99Q38 100 52 71Q60 56 60 31Q60 0 30 0Q0 0 0 29Q0 58 29 58Q51 58 59 41"
].map(d=>new Path2D(d));
function dialNumber(value,x,y,w,h,ink,night=false){
  const size=ch=>ch==="."||ch===":"?(night?40:14):(night?86:26);
  const total=Array.from(value).reduce((n,ch)=>n+size(ch),0);
  if(!total||w<=0||h<=0)return;
  const width=night?w:Math.min(w,Math.floor(h*total/48));
  const height=night?h:Math.min(h,Math.floor(width*48/total));
  const weight=night?10:7.4,pen=height*weight/((night?100:26)+weight);
  let left=x+(w-width)/2;
  const top=y+(h-height)/2;
  g.save();
  g.strokeStyle=g.fillStyle=clockInk(ink);
  g.lineJoin=night?"round":"bevel";g.lineCap="square";g.lineWidth=weight;
  for(const ch of value){
    const cell=width*size(ch)/total;
    if(ch===":"||ch==="."){
      const r=pen*.47;
      for(const level of (ch==="."?[.81]:night?[.36,.72]:[.72]))
        g.fillRect(left+cell/2-r,top+height*level-r,2*r,2*r);
    }else if(dialFigures[ch]){
      const mark=cell*(night?.84:.91);
      const sx=mark/((night?60:16)+weight), sy=height/((night?100:26)+weight);
      g.save();
      g.translate(left+(cell-mark)/2+sx*weight/2,top+pen/2);
      g.scale(sx,sy);
      g.stroke((night?dialFigures:fasciaFigures)[ch]);g.restore();
    }
    left+=cell;
  }
  g.restore();
}
function digits(value,x,y,w,h,ink){
  dialNumber(String(value),x,y+h*.085,w,h*.83,ink);
}
function nightTime(time,ink){
  dialNumber(time,208,194,384,114,ink,true);
}
function nightEmblem(){
  const badge=sprite("sti","#ff2337","#ff2337");
  g.save();g.shadowColor="#e80032";g.shadowBlur=16;
  g.drawImage(badge,400-badge.width/2,122-badge.height/2);g.restore();
}
function nightDate(caption,ink){
  if(!caption)return;
  g.save();g.fillStyle=clockInk(ink);
  g.font='bold 17px "Segoe UI", Arial, sans-serif';
  g.textAlign="left";g.textBaseline="alphabetic";
  const widths=Array.from(caption,ch=>g.measureText(ch).width);
  const tracking=4,w=widths.reduce((sum,width)=>sum+width+tracking,0)-tracking;
  g.translate(400,371);g.scale(Math.min(1,512/w),1);
  let x=-w/2;
  for(let i=0;i<caption.length;i++){
    g.fillText(caption[i],x,0);x+=widths[i]+tracking;
  }
  g.restore();
}
function clock(launcher=false){
  const [time,period]=timeNow();
  if(!launcher){
    if(page==="phone")return;
    if(data.meta.v5?.clockPages?.includes(page))
      target("clock","Night Clock",640,8,136,49,()=>go("night"));
    if(page!=="bt"&&available("bt"))blit(53,575,16);
  }else{
    const split=649-(period?periodShift:0);
    if(target("clock","Night Clock",split+1,0,799-split,68,()=>go("night")))
      panel(split+3,4,788-split,56,2);
    paint(split,19,1,31,"#404046");
  }
  headerTime(time,prefs.v[3],launcher&&pressed==="clock",period);
}
const headerBackground=surface(800,62);
{
  // Paint once. Recreating a gradient for each redraw lets browser dithering
  // change the background on return from a display-size solid fill.
  const ctx=headerBackground.getContext("2d");
  for(let y=0;y<62;y++){
    ctx.fillStyle=mix("#141519","#090a0d",y/61);
    ctx.fillRect(0,y,800,1);
  }
}
function receiverBar(){
  const colour=parseInt(accent().slice(1),16);
  const css=n=>"#"+n.toString(16).padStart(6,"0");
  paint(0,62,800,1,css(blend(0x111216,colour,63)));
  paint(0,63,800,1,accent());
  paint(0,64,800,1,css(blend(0x0c0d10,colour,39)));
}
function header(){
  const home=isLaunch(),utility=isUtility(),media=["bt","usb","phone","radio","files"].includes(page);
  const left=529-(prefs.half?periodShift:0);
  if(liberty()&&!home&&!utility){
    g.drawImage(headerBackground,0,0);
    if(page!=="phone")receiverBar();
  }
  if(home||utility){
    // Keep the simulated clock, Bluetooth profiles and volume independent.
    const held=utility&&target("back","Back",0,0,92,68,back);
    const bt=elm.connected()||available("phone")||available("bt")?0xf7f7f9:0x55575d,level=mute?hex(accent()):0xf7f7f9;
    const marks=[["status",left,21,bt,bt],[mute?"mute":"speaker",left+46,21,level,level]];
    if(home)marks.push(["sti",26,17,0xff2855,0xff2855],["word",154,22,0xf6f9ff,0xff1633]);
    if(utility&&!held)marks.push(["back",30,21,0xf7f7f9,hex(accent())]);
    if(utility&&data.sprites.compact)marks.push(["compact",86,21,0xf6f9ff,0xff233f]);
    nativeBar(0,66,0x141519,0x090a0d,marks,true);
    if(home&&hasQuick&&liberty()){
      const dx=prefs.half?periodShift:0;
      if(canReturn()){
        const held=target("quickResume","Now Playing, "+titles[source],414,0,64,68,()=>{
          if(canReturn())go(source);
        });
        resumeIcon(held);
      }
      if(target("quickBT","Bluetooth settings",508-dx,0,56,68,()=>{go("settings");go("bluetooth")}))
        g.drawImage(nativePanel(52,56,2,"",[["status",19,16,0xf7f7f9,0xf7f7f9]]),510-dx,5);
      if(target("quickAudio","Audio settings",564-dx,0,85,68,()=>go("sound")))
        g.drawImage(nativePanel(81,56,2,"",[[mute?"mute":"speaker",9,16,0xf7f7f9,0xf7f7f9]]),566-dx,5);
    }
    if(home){
      paint(132,22,1,25,"#46474a");
    }else{
      if(held)g.drawImage(nativePanel(76,55,2,"",[["back",22,16,0xf7f7f9,hex(accent())]]),8,5);
      text(titles[page],data.sprites.compact?273:94,5,data.sprites.compact?128:310,56,25,"left","#f7f7f9");
    }
  }else{
    const backDown=target("back","Back",0,0,96,68,back);
    blit(backDown?1150:1120,14,14);
    if(media){
      const audioDown=target("toAudio","Audio settings",97,0,90,68,()=>go("sound"));
      blit(audioDown?1117:1139,101,14);
    }
    text(title(),media?191:99,10,page==="bt"?190:media?204:314,48,27,"left",white,"Receiver",600);
    if(["eq","balance","effect","dta","xover"].includes(page))
      button("init","Initialize",425,10,147,47,()=>dialogue("Initialize",data.messages[12071],resetEditor),false,true,21);
    if((page==="bt"||page==="phone")&&available("phone")){
      const tel=page==="phone",x=tel?550:387;
      if(target("device","Bluetooth settings",x,5,213,58,()=>go("bluetooth")))panel(x,9,213,52,2);
      else blit(95,x,10);
      text("Demo phone",x,10,tel?180:183,50,20);
      blit(tel?53:111,tel?735:575,16);
    }else if(page==="bt"&&available("bt")){
      button("device","Bluetooth settings",390,10,205,47,()=>go("bluetooth"),false,true,20);
    }
  }
  if(home||utility){
    if(!writable)text("RAM",398,12,72,44,25,"center","#f7bf58");
    text(volume,left+72,12,46,44,25,"center","#f7f7f9");
  }
  clock(home||utility);
}
function tileFace(x,y,w,h,selected,down,disabled){
  if(disabled){panel(x,y,w,h,3);return}
  const hot=selected||down;
  const fill=g.createLinearGradient(x,y,x+w*.16,y+h);
  if(hot){
    fill.addColorStop(0,mix("#0b0309",accent(),down?.63:.42));
    fill.addColorStop(.6,mix("#0b0309",accent(),down?.3:.16));
    fill.addColorStop(1,mix("#0b0309",accent(),down?.18:.07));
  }else{
    fill.addColorStop(0,"#32353a");fill.addColorStop(.41,"#202227");fill.addColorStop(.81,"#111216");
  }
  g.save();g.shadowBlur=hot?11:6;g.shadowOffsetY=hot?0:3;g.shadowColor=hot?accent()+"69":"#000a";
  rectangle(x,y,w,h,10,fill,hot?accent():"#45474e");g.restore();
  if(hot){
    g.save();g.beginPath();g.roundRect(x+1,y+1,w-2,h-2,10);g.clip();
    const light=g.createRadialGradient(x+w/2,y-24,0,x+w/2,y-24,h*.87);
    light.addColorStop(0,accent()+"67");light.addColorStop(1,accent()+"00");paint(x,y,w,h,light);
    g.shadowColor=accent();g.shadowBlur=7;paint(x+(w-76)/2,y+h-4,76,3,accent());
    g.restore();
    if(down){g.strokeStyle=white;g.lineWidth=1;g.beginPath();g.roundRect(x+.5,y+.5,w-1,h-1,10);g.stroke()}
  }
}
function available(key){
  return key==="aa"?port==="aa":key==="usb"?port==="usb":key==="phone"?bluetooth&&profile!=="a2dp":
    key==="bt"?bluetooth&&profile!=="hfp":true;
}
function launch(key){
  if(!available(key))return;
  if(data.tiles.indexOf(key)<6){
    if(source!==key)pause(source);
    if(key==="aa"&&source!=="aa")priorSource=source;
    if(key==="aa")aaActive=true;
    if(data.meta.v5?.resume){
      if(key==="usb")face?.selectMusic();
      retainedSource=["radio","bt","usb"].includes(key)?key:"";
    }
    source=key;if(["bt","usb"].includes(key))resumePlayer(key);
  }
  go(key);
}
function tiles(){
  const apps=page==="apps",start=apps?6:0,count=apps?4:6,cols=apps?2:3;
  const pad=prefs.v[1]===0?7:0;
  if(pad&&!data.meta.carbon)g.drawImage(carbon(),0,68);
  if(apps)elm.apps(pad);
  else for(let i=0;i<count;i++){
    const key=data.tiles[start+i],name=data.labels[start+i],enabled=available(key),selected=enabled&&!apps&&source===key;
    const x=(apps?[25,408]:[25,280,536])[i%cols],y=86+163*Math.floor(i/cols),w=apps?367:239;
    const down=target(key,name,x,y,w,149,()=>launch(key),enabled,selected);
    g.drawImage(nativePanel(w,149,!enabled?3:down?2:selected?1:0,key,[],x,y),x-pad,y-pad);
  }
  const nav=false,dim=0xb9bbc1,marks=[];
  let held=null;
  for(const [key,name,x,w,ix,fn,on] of [
    ["gear","Settings",14,60,31,()=>go("settings"),false],
    ["house","Home",219,164,257,()=>root("home"),!apps],
    ["apps","Apps",417,164,457,()=>root("apps"),apps],
    ["sun","Brightness",726,60,743,()=>go("screen"),false]]){
    const down=target("nav-"+key,name,x,416,w,64,fn,true,on);
    if(nav)continue;
    const tx=key==="apps"?419:x,ic=on?hex(accent()):dim,fg=on?0xf7f7f9:dim;
    const items=[[key,ix,435,ic,ic]];
    if(w!==60)items.push(["label_"+key,ix+37,437,fg,fg]);
    if(down)held=[nativePanel(w===60?60:162,w===60?55:54,2,"",
      items.map(([k,u,v,a,b])=>[k,u-tx,v-420,a,b])),tx,420];
    else marks.push(...items);
  }
  if(!nav){
    paint(0,416,800,1,"#383a40");nativeBar(417,63,0x191a1e,0x0a0b0d,marks);
    if(held)g.drawImage(...held);
    paint(apps?440:243,476,118,3,accent());
    for(let i=0;i<2;i++)for(let j=0;j<7;j++){
      const active=i===Number(apps),x=i?(apps?397:409):383,m=[2,1,0,0,0,1,2][j];
      paint(x+m,445+j,(active?19:7)-m*2,1,active?accent():"#66676b");
    }
  }
}
function night(){
  const date=receiverDate(),[time,period]=timeNow(date);
    const ink=prefs.v[3]?0xff3542:0xf7f7f9;
    const caption=nightCaption(date,period);
    $("lcd").dataset.caption=caption;
    paint(0,0,800,480,"#020202");
    nightEmblem();nightTime(time,ink);nightDate(caption,ink);
  target("wake","Return",0,0,800,480,back);
}
// The stopwatch uses one monotonic clock. Repainting does not advance it.
const emptyWatch=()=>({ticks:0,since:null,laps:[],offset:0});
const limit=35999999;
let watch=emptyWatch(),field=0,draft=null,distance=2500;
function elapsed(){
  if(watch.since===null)return watch.ticks;
  const t=watch.ticks+now()-watch.since;
  if(t>=limit){watch.since=null;watch.ticks=limit;return limit}
  return t;
}
function duration(t){
  const pre=t>=360000?pad(Math.floor(t/360000))+":":"";
  return pre+pad(Math.floor(t/6000)%60)+":"+pad(Math.floor(t/100)%60)+"."+pad(t%100);
}
function toggleWatch(){
  const t=elapsed();if(t>=limit)return;
  if(watch.since===null)watch.since=now();else{watch.ticks=t;watch.since=null}
}
function lap(){
  const t=elapsed(),prev=watch.laps.at(-1)||0;
  if(watch.since!==null&&watch.laps.length<64&&t>prev){watch.laps.push(t);watch.offset=0}
}
function scrollLaps(n){watch.offset=clamp(watch.offset+n,0,Math.max(0,watch.laps.length-5))}
function timerDigits(t){
  paint(34,164,408,88,base);digits(duration(t),34,164,408,88,white,"watch");
  $("lcd").dataset.elapsed=duration(t);
}
function stopwatch(){
  const t=elapsed(),running=watch.since!==null,n=watch.laps.length;
  panel(18,88,442,368,4);panel(474,88,308,368,4);
  text("SESSION TIME",32,109,412,38,25,"center",muted);
  text("SESSION LAPS",490,98,276,42,25,"center",muted);
  paint(492,143,272,2,accent());
  timerDigits(t);
  const message=running?n===64?"Lap list full":"Running":t===limit?"Time limit":t?"Paused":"Ready";
  text(message,32,268,412,44,25,"center",running?accent():muted);
  button("run",running?"Stop":t?"Resume":"Start",32,346,146,88,toggleWatch,true,t<limit,25);
  button("lap","Lap",188,346,118,88,lap,false,running&&n<64,25);
  button("reset","Reset",316,346,126,88,()=>watch=emptyWatch(),false,running||t>0,25);
  button("newer","Newer",490,382,132,60,()=>scrollLaps(-5),false,watch.offset>0,25);
  button("older","Older",634,382,132,60,()=>scrollLaps(5),false,watch.offset+5<n,25);
  if(!n)text("No laps yet",490,149,276,220,24,"center",muted);
  const visible=[];
  for(let i=0;i<5;i++){
    const j=n-1-watch.offset-i,y=149+44*i,recent=j===n-1;
    if(j<0)break;
    const interval=duration(watch.laps[j]-(j?watch.laps[j-1]:0));
    if(recent)paint(490,y+6,4,30,accent());
    text(pad(j+1),502,y,48,42,25,"left",recent?accent():muted);
    text(interval,550,y,208,42,25,"right",recent?accent():white);
    visible.push(pad(j+1)+" "+interval);
  }
  $("lcd").dataset.laps=visible.join(", ");
}
const fields=["Avg. consumption","Trip distance","Fuel price"],units=["L/100 km","km","cents/L"];
const fuel=()=>[prefs.consumption,distance,prefs.price];
const allowed=(i,n)=>valid(n,i===1?0:1,[999,99999,9999][i]);
const tenths=n=>Math.floor(n/10)+"."+n%10, hundredths=n=>Math.floor(n/100)+"."+pad(n%100);
function parsed(){
  if(draft===null)return fuel()[field];
  if(!draft.length)return -1;
  const [whole,frac="0"]=draft.split(".");
  return Number(whole)*10+Number(frac);
}
function fuelKey(key){
  if(key==="Del"){draft=(draft??tenths(fuel()[field])).slice(0,-1);return}
  if(!/^[0-9.]$/.test(key))return;
  const s=draft??"";
  if(key==="."){if(!s.includes("."))draft=(s||"0")+".";return}
  if(s.includes(".")){if(s.endsWith("."))draft=s+key;return}
  if(s.length<[2,4,3][field])draft=(s==="0"?"":s)+key;
}
function commitField(){
  if(draft===null)return;
  const n=parsed();draft=null;
  if(!allowed(field,n))return;
  if(field===1)distance=n;
  else{prefs[field?"price":"consumption"]=n;save()}
}
function chooseField(i){
  if(field===i)return;
  commitField();field=i;
}
function fuelView(){
  const values=fuel();values[field]=parsed();
  for(let i=0;i<3;i++){
    const y=88+82*i,active=field===i;
    const display=active&&draft!==null?draft:tenths(values[i]);
    const down=target("field"+i,fields[i]+", "+(display||"empty")+" "+units[i],18,y,422,72,()=>chooseField(i),true,active);
    const face=nativePanel(422,72,down?2:active?1:0);
    g.drawImage(face,18,y);
    text(fields[i],34,y+4,246,32,25,"left");
    text(units[i],34,y+37,246,30,24,"left",muted);
    if(display)digits(display,280,y+16,120,40,white,face);else text("--",280,y+16,120,40,25,"center",muted);
  }
  const [c,d,p]=values,ok=values.every((v,i)=>allowed(i,v));
  // Integer tenths, independent half-up rounding. Even the largest product is below 2^53.
  const litres=ok?hundredths(Math.floor((d*c+50)/100))+" L":"--";
  const cost=ok?"AUD $"+hundredths(Math.floor((d*c*p+50000)/100000)):"--";
  $("lcd").dataset.litres=litres;$("lcd").dataset.cost=cost;
  panel(18,334,422,122,4);
  text("Fuel needed",34,339,170,54,25,"left",muted);text(litres,204,339,220,54,25,"right");
  text("Trip cost",34,395,170,54,25,"left",muted);text(cost,204,395,220,54,25,"right",accent());
  [..."123456789.0","Del"].forEach((key,i)=>button("key"+i,key,454+i%3*112,88+76*Math.floor(i/3),104,64,()=>fuelKey(key),false,true,25));
  button("cancel","Cancel",454,392,158,64,()=>draft=null,false,draft!==null,25);
  button("done","Done",622,392,160,64,()=>chooseField((field+1)%3),true,ok,25);
}
// Native Settings retains the five-row geometry and original paging interval.
const options={beep:true,demo:false,answer:false};
const onOff=b=>b?"ON":"OFF";
const audioPages=["eq","dta","xover","effect","balance"];
const listPages=["settings","other","system","bluetooth","screen","info","security","logo","name","devices","tune"];
function setTheme(){prefs.v[0]=1}
function selectOption(i){
  if(i===7){
    if(aaActive)return;
    prefs.gain=prefs.gain===16?1:prefs.gain*2;save();
    note(labels[i]+"  ·  "+prefs.gain+"x  ·  Simulated value");return;
  }
  if(i>=5)return go("security");
  if(i===0||i===2)offset=0; // Theme and accent recreate the stock list.
  if(i===0){note("Liberty STi is the only theme in this demo");return}
  else{
    prefs.v[i]=cycle(prefs.v[i]+1,modes[i].length);
    if(i===2)prefs.explicit=true;
    if(i===3)clockUntouched=false;
    save();
  }
  note(labels[i]+"  ·  "+textValue(i));
}
function rows(){
  const link=(name,key)=>[name,null,()=>go(key)];
  const toggle=(name,key)=>[name,onOff(options[key]),()=>options[key]=!options[key],true];
  switch(page){
    case "settings":return ["system","bluetooth","screen","info","other"].map(k=>link(titles[k],k));
    case "other":return labels.map((v,i)=>[v,i<5?textValue(i):i===7?(aaActive?"In use":prefs.gain+"x"):null,
      i===7&&aaActive?null:()=>selectOption(i)]);
    case "system":return [
      toggle("Beep Tone","beep"),["Language","English"],face?.hasEditors&&liberty()?link("Time/Date","calendar"):["Time/Date","Local clock"],
      ["Clock Mode",prefs.half?"12hr":"24hr",()=>{prefs.half=!prefs.half;save()},true],
      link("Steering Remote","wheel"),["Parking Guidelines","ON"],["Guidelines SETUP","Receiver only"],
      ["Rear AV IN","AV-IN"],["Camera In","Rear Camera"],["Reverse with ATT","ON"],
      ["System Reset",null,()=>dialogue("System Reset",data.messages[12066],()=>note("Preview only  ·  No reset performed"))]];
    case "bluetooth":return [link("Select Device","devices"),toggle("Phone Auto Answer","answer"),
      ["Device Name","DMX1029BT"],["Device address","—"]];
    case "devices":return [["Demo phone",!paired?"Available":bluetooth?"Connected":data.messages[13020],()=>{
      if(paired)switchBluetooth(!bluetooth);
      else dialogue("Bluetooth",data.messages[13042],()=>switchBluetooth(true));
    }]];
    case "screen":return [["Dimmer",(data.meta.v5?["High","Low","Mid"]:["OFF","ON","Auto"])[prefs.dimmer],d=>{prefs.dimmer=cycle(prefs.dimmer+d,3);save()},true],toggle("Demo","demo")];
    case "info":return [["MPG Version","2510200001"],["MCU Version","2408131291N"],["BT Version","2510200001"],["Model No.","DMX1029BT-M"],
      ...(liberty()&&data.meta.v5?.revision?[["Interface",data.meta.v5.revision]]:[])];
    case "security":return [link("User Update Logo","logo"),link("BT Friendly Name","name")];
    case "logo":case "name":{
      const fields=page==="logo"?["Opening Logo","Restore Default Logo"]:["Change BT Name","Restore Default Name"];
      return fields.map((label,i)=>face?.hasEditors&&liberty()?[label,null,()=>face.securityItem(page,!!i)]:[label,"Receiver only"]);
    }
    case "tune":return [
      ["Seek Mode",["AUTO1","AUTO2","Manual"][tuner.mode],d=>tuner.mode=cycle(tuner.mode+d,3),true],
      ["Mono",onOff(tuner.mono),()=>tuner.mono=!tuner.mono,true],
      ["Local Seek",onOff(tuner.local),()=>tuner.local=!tuner.local,true],
      ["Auto Memory",null,()=>dialogue("Auto Memory","Replace the six preset stations?",liberty()&&face?.hasEditors?face.resetBank:resetStations)],
      ...(liberty()&&data.meta.v5?.library&&!tuner.band?[
        ["AF",onOff(tuner.af),()=>tuner.af=!tuner.af,true],
        ["TI",onOff(tuner.ti),()=>tuner.ti=!tuner.ti,true]]:[])];
  }
}
function pageRows(n){
  const next=offset+n*5;
  if(page==="other"){
    // The receiver moves by a viewport from the current top row. Up
    // from the top wraps to the final full viewport, Down wraps at 8.
    offset=n<0?(offset===0?3:Math.max(0,next)):next<8?next:0;
  }else if(next>=0&&next<rows().length)offset=next;
}
function scrubOther(x,y){
  offset=y<210?0:y<279?1:y<348?2:3;
}
function settings(){
  const items=rows(),bt=page==="bluetooth"||page==="devices";
  if(liberty()){
    g.drawImage(headerBackground,0,0);
    receiverBar();
  }
  blit(target("back","Back",5,3,95,65,back)?1150:1120,14,14);
  text(face?.hasEditors&&["logo","name"].includes(page)?titles.security:titles[page],100,15,450,40,26,"left",liberty()?white:"#d3d3d3","Receiver",600);
  clock();
  if(page==="bluetooth"&&liberty())elm.settings();
  const nativeOther=page==="other"&&liberty()&&data.meta.v5?.cabin;
  if(nativeOther)face.frame();
  else{blit(1121,8,69);blit(1124,15,76);blit(bt?955:1005,15,76)}
  items.slice(offset,offset+5).forEach(([name,value,fn,toggle],j)=>{
    const i=j+offset,y=75+78*j,key="row"+i;
    const down=target(key,name+(value?", "+value:""),98,y,630,78,()=>fn(1),!!fn);
    const locked=page==="other"&&i===7&&!fn;
    if(nativeOther)return face.otherRow(i,y,down,locked);
    if(page==="info"&&i===4&&data.meta.v5?.revision){
      text("Interface",110,396,158,60,23,"left");text("Liberty STi V5.0",270,396,286,60,23,"left");
      text(value,556,396,154,60,23,"right",accent());return;
    }
    blit(down?1137:1123,98,y);
    const ink=down&&!prefs.v[2]&&!liberty()?"#15171a":white;
    if(page==="devices"){
      text(name,108,y,238,78,23,"left",ink);text(value,325,y,223,78,22,"center",bluetooth?accent():muted);
      const linked=target("link",bluetooth?"Disconnect":paired?"Connect":"Pair",561,y+11,76,56,fn);
      blit(bluetooth?(linked?948:995):(linked?974:964),566,y+17);
      if(paired){
        const remove=target("remove","Remove device",639,y+11,76,56,()=>dialogue("Bluetooth",
          "Remove this device from the simulated list?",()=>{switchBluetooth(false);paired=false}));
        blit(remove?980:1007,644,y+17);
      }
      return;
    }
    if(toggle&&page==="tune"&&liberty()&&data.meta.v5?.library){
      const left=target("left"+i,"Previous "+name,389,y+3,62,72,()=>fn(-1));
      const right=target("right"+i,"Next "+name,665,y+3,62,72,()=>fn(1));
      blit(left?667:615,398,y+18);blit(right?633:629,675,y+18);
      text(name,108,y+1,270,76,23,"left",ink);text(value,443,y+1,231,76,23,"center",ink);return;
    }
    if(toggle&&page==="screen"&&i===0&&face?.hasEditors&&liberty()){
      // The receiver's left arrow increases, centre and right decrease.
      const left=target("left0","Increase dimmer",449,y+17,44,44,()=>fn(-1));
      const right=target("right0","Decrease dimmer",670,y+17,44,44,()=>fn(1));
      blit(left?667:615,449,y+17);blit(right?633:629,670,y+17);
      text(name,108,y+1,324,76,23,"left",ink);text(value,502,y+1,152,76,22,"center",ink);return;
    }
    if(toggle){
      const left=target("left"+i,"Previous "+name,432,y+5,70,68,()=>fn(-1));
      const right=target("right"+i,"Next "+name,655,y+5,70,68,()=>fn(1));
      blit(left?667:615,449,y+17);blit(right?633:629,670,y+17);
    }
    if(!value)blit(down?641:677,547,y+17);
    text(name,108,y+1,page==="other"?332:324,76,23,"left",ink);
    if(page==="other"&&(i<5||i===7)){
      const x=i===4?446:348,colour=locked?"#84888b":accent();
      text(value,x,y+1,528-x,76,23,"right",colour);
      if(!writable)text("RAM",618,y+1,90,76,23,"left",colour);
    }else if(toggle)text(value,502,y+1,152,76,22,"center",ink);
    else if(value)text(value,440,y+1,262,76,22,"right",fn?ink:"#c4c8cf");
  });
  if(items.length>5){
    // The corrected Other hit rectangle covers the upper arrow bitmap.
    // The track begins just below it and stops above the lower button.
    const other=page==="other";
    const prev=other?target("up","Scroll up",740,66,57,60,()=>pageRows(-1)):
      target("up","Scroll up",733,46,67,99,()=>pageRows(-1),offset>0);
    const next=other?target("down","Scroll down",740,415,57,60,()=>pageRows(1)):
      target("down","Scroll down",733,391,67,89,()=>pageRows(1),offset+5<items.length);
    if(other)target("scrollTrack","Scroll Other settings",750,126,36,284,scrubOther,true,undefined,scrubOther);
    blit(prev?1141:1108,742,69);blit(next?1126:1119,742,415);blit(1118,763,140);
    const y=other?Math.floor(Math.min(3,offset)*208/3):Math.round(offset/5/Math.floor((items.length-1)/5)*208);
    blit(1127,764,140+y);
  }
}
let learned=-1;
function steering(){
  blit(951,42,118);
  const names=["Volume up","Volume down","Mute","Previous","Next","Source","Answer","End","Voice"];
  text(learned<0?"Please Select a Key":names[learned],334,90,430,56,25);
  [935,1002,959,975,992,996,937,960,965].forEach((id,i)=>{
    const x=352+i%3*134,y=159+72*Math.floor(i/3);
    if(target("learn"+i,names[i],x,y,121,64,()=>learned=i,true,i===learned)||i===learned)
      panel(x,y,121,64,1);
    blit(id,x+7,y+4);
  });
  button("clear","Initialize",352,388,185,62,()=>dialogue("Steering Remote",data.messages[12102],()=>learned=-1));
  button("cancel","Cancel",550,388,185,62,back);
}
function showWarning(){
  root("warning");until=prefs.auto?now()+1000:0;
}
function warning(){
  const m=data.messages;
  blit(957,0,0);
  text(m[12266],50,30,690,50,32,"center",white,"Receiver",600);
  wrap(m[12265],50,90,690,240,25);
  target("auto",m[12267],65,326,680,60,()=>{prefs.auto=!prefs.auto;until=prefs.auto?now()+1000:0;save()},true,prefs.auto);
  blit(prefs.auto?989:1008,75,336);
  text(m[12267],120,336,630,44,22,"left");
  const down=target("agree",m[12258],160,390,480,56,()=>root("home"));
  blit(down?991:1000,160,390);
  text(m[12258],160,390,480,56,26,"center",down&&!liberty()?"#141519":white,"Receiver",600);
}
function dialogue(title,message,accept=null,kind="info",timeout=0){
  displayOff=false;
  cancelPress();modal={title,message,accept,kind,start:now(),timeout};volumeUntil=0;
}
function callOpen(){return modal?.kind==="incoming"}
function incoming(){
  // Interrupt only the local preview. Remember the running media source
  // and leave the page, history, timebase and any fuel draft untouched.
  if(modal||page==="warning"||page==="receiving")return;
  if(!available("phone")){note("Connect the simulated Bluetooth Phone profile first");return}
  const resume=players[source]?.started!=null?source:null;
  if(resume)pause(resume);
  dialogue("Phone",data.messages[13014],null,"incoming");
  Object.assign(modal,{resume,player:players[resume],answered:false,handset:false,silent:false,pad:false,number:""});
}
function answer(m){
  m.answered=true;m.start=now();m.message=data.messages[13016];cancelPress();
}
function releaseCall(m){
  if(m.resume&&m.resume===source&&m.player===players[source]&&available(source))resumePlayer(m.resume);
}
function phoneKeypad(m){
  // Only an in-memory sequence. No DTMF, dial links or device APIs.
  const hang=target("hang","End call",80,148,180,150,()=>dismiss());
  blit(hang?1083:1075,80,148);
  blit(1074,281,148);
  text(m.number||"—",293,148,350,50,26,"left");
  const remove=target("eraseTone","Delete digit",650,144,68,58,()=>m.number=m.number.slice(0,-1));
  blit(remove?1079:1076,658,151);
  Array.from("123456789*0#").forEach((key,i)=>{
    const x=281+i%3*115,y=208+64*Math.floor(i/3);
    const down=target("tone"+i,key,x,y,107,56,()=>m.number+=key,m.number.length<24);
    blit(m.number.length>=24?1089:down?1084:1090,x,y);text(key,x,y,107,56,26,"center",m.number.length<24?white:muted);
  });
  for(const [name,id,y] of [["History",1060,214],["Contacts",1059,278],["Voice",1071,342]]){
    target("inCall"+name,name,658,y,44,44,null,false);blit(id,658,y);
  }
  const backDown=target("closePad","Return to call",0,0,96,68,()=>m.pad=false);
  blit(backDown?1150:1120,14,14);
}
function phoneOverlay(m){
  // PHONEBT table and Orange rectangles. The caller, background, timing
  // and keypad interactions are examples. Preserve green/red safety cues.
  blit("paper"+wallpaper(),0,0);
  paint(0,0,800,480,"#0007");
  if(liberty()){g.drawImage(headerBackground,0,0);receiverBar()}
  text(titles.phone,m.pad?99:34,10,400,48,27,"left",white,"Receiver",600);
  blit(95,550,10);text("Demo phone",550,10,180,50,20);blit(53,735,16);
  text(m.outgoing?m.numberDialled:"Example caller",200,80,480,40,25,"left");
  if(m.pad)return phoneKeypad(m);
  const s=Math.floor((now()-m.start)/100);
  const caption=m.message+(m.answered?"   "+pad(Math.floor(s/60))+":"+pad(s%60):"");
  text(caption,200,122,400,40,25,"left","#808080");
  const hang=target("hang",m.answered?"End call":data.messages[13038],310,205,180,150,()=>dismiss());
  blit(hang?1083:1075,310,205);
  if(!m.answered){
    const pickup=target("answer","Answer",95,205,180,150,()=>answer(m));
    blit(pickup?1087:1047,95,205);
    return;
  }
  const silent=target("silenceCall","Mute call",515,205,180,150,()=>m.silent=!m.silent,true,m.silent);
  blit(silent||m.silent?1045:1092,515,205);
  const route=target("transfer","Transfer to "+(m.handset?"hands-free":"phone"),200,410,337,64,
    ()=>m.handset=!m.handset,true,m.handset);
  blit(m.handset?(route?1062:1064):(route?1048:1040),200,410);
  blit(m.handset?1093:1085,233,417);blit(m.handset?1056:1069,414,417);
  const keypad=target("keypad","Call keypad",545,410,70,64,()=>m.pad=true);
  blit(keypad?1061:1043,557,420);
}
function receiving(){
  // Stock receiving-status geometry and strings. Show one static progress
  // sample, never an update workflow or a simulated completion/restart.
  const m=data.messages;
  blit(928,14,69);
  text(m[12285],29,80,743,55,27);
  text(m[12297],13,229,774,30,25);
  text(m[12298],13,260,774,30,25,"center","#ff0000");
  blit(952,100,405);
  for(let i=0;i<62;i++)blit(968,100+6*i,405);
}
function exitUpdate(){
  dialogue("Software update",data.messages[12296],()=>{
    root();note("Preview only  ·  No restart performed");
  },"warning");
}
function dismiss(yes=false){
  const m=modal;modal=null;cancelPress();
  if(m?.kind==="incoming"){
    releaseCall(m);
    if(page==="aa"&&!available("aa"))root();
    else if((page==="usb"||page==="movie"||page==="files"&&source==="usb")&&!available("usb"))
      dialogue("USB",data.messages[12181]);
    return;
  }
  if(yes&&m?.accept)m.accept();
}
function dialogButton(key,name,x,y,yes){
  const down=target(key,name,x,y,176,56,()=>dismiss(yes));
  blit(down?504:503,x,y);text(name,x,y,176,56,24);
}
function popup(){
  const m=modal;targets.length=0;
  if(callOpen())return phoneOverlay(m);
  paint(0,0,800,480,"#0008");
  if(m.kind==="voice"){
    blit(520,156,112);
    blit(1068,190,141);
    wrap(m.message,344,191,290,100,23);
    const down=target("dismiss",data.messages[13037],190,333,420,56,()=>dismiss());
    blit(down?1057:1094,190,333);
    text(data.messages[13037],190,333,420,56,24);
    return;
  }
  if(m.kind==="loading"){
    blit(520,156,112);
    const tick=Math.floor((now()-m.start)/12);
    blit([523,512,514,522,508,511][tick%6],355,215);
    target("dismiss","Dismiss loading example",156,112,488,296,()=>dismiss());
    return;
  }
  if(m.kind==="disconnected"){
    blit(520,156,112);
    text(m.message,156,210,488,70,26);
    target("dismiss","Dismiss disconnect notice",156,112,488,296,()=>dismiss());
    return;
  }
  blit(520,156,92);
  if(m.kind==="progress"){
    text(m.message,184,157,432,106,26);
    blit(1013,184,289);blit(1026,184+Math.floor((now()-m.start)/8*13)%426,289);
    dialogButton("dismiss","Cancel",312,324,false);
    return;
  }
  if(m.kind==="notice"){
    wrap(m.message,161,124,478,251,23);
    target("dismiss","Dismiss message",156,92,488,296,()=>dismiss());
    return;
  }
  wrap(m.message,161,124,478,195,23);
  if(m.accept){dialogButton("yes","Yes",190,324,true);dialogButton("no","No",434,324,false)}
  else dialogButton("dismiss","OK",312,324,false);
}
function overlay(){
  target("dropVolume","Dismiss volume",0,367,800,113,()=>volumeUntil=0);
  blit(1036,0,367);blit(mute?1031:1035,21,390);blit(1032,120,410);
  if(volume&&!mute){const w=14*volume;g.drawImage(artwork(1034),0,0,w,20,120,410,w,20)}
  blit(1030,723,406);text(volume,723,406,32,32,22);
}
// These data and transport actions are local examples. No media are played.
const tuner={band:0,preset:2,mode:0,manual:null,mono:false,local:false};
let stations;
function resetStations(){
  stations=[[8750,8990,9790,10590,10800,8750],[531,603,702,873,1116,1602]];
  tuner.manual=null;
}
resetStations();
function seek(delta){
  if(tuner.mode===2){
    const f=tuner.manual??stations[tuner.band][tuner.preset];
    tuner.manual=tuner.band?531+cycle(f-531+delta*9,1080):8750+cycle(f-8750+delta*5,2055);
  }else{tuner.preset=cycle(tuner.preset+delta,6);tuner.manual=null}
}
function radio(){
  const band=tuner.band,list=stations[band],f=tuner.manual??list[tuner.preset];
  const val=v=>band?String(v):hundredths(v);
  blit(78,72,94);
  label(band?"AM1":"FM1",281,91,72,52,27,"left",accent());
  label(tuner.manual===null?"PRESET   "+pad(tuner.preset+1):"MANUAL",357,94,197,46,18,"left","#c3c5cc");
  if(!band)label(tuner.mono?"MONO":"STEREO",578,94,144,46,17,"right",muted);
  label(val(f),280,128,252,107,94,"left");
  label(band?"kHz":"MHz",535,171,144,59,28,"left","#d9dbe1");
  for(let i=0;i<101;i++){
    const h=i%10===0?19:i%2===0?10:6;
    paint(36+Math.round(i*7.28),279-h,i%10===0?2:1,h,"#92949d");
  }
  paint(35,279,730,1,"#5c6067");
  const ratio=(f-(band?531:8750))/(band?1071:2050);
  paint(34+Math.round(ratio*728),251,4,33,accent());
  actionIcon("seek-left","Previous station",651,25,306,156,58,()=>seek(-1));
  for(const [k,x] of [[0,188],[1,351]])button("band"+k,k?"AM1":"FM1",x,306,156,58,()=>{tuner.band=k;tuner.manual=null},k===band);
  actionIcon("seek-right","Next station",627,514,306,156,58,()=>seek(1));
  button("tune","☰",677,306,98,58,()=>go("tune"),false,true,27);
  targets.at(-1).name="Tuner menu";
  list.forEach((v,i)=>{
    const x=25+126*i,active=tuner.manual===null&&i===tuner.preset;
    const on=target("preset"+i,"Preset "+(i+1)+", "+val(v),x,378,119,83,()=>{tuner.preset=i;tuner.manual=null},true,active);
    panel(x,378,119,83,on?2:active?1:0);
    label(val(v),x,389,119,34,24);label(i+1,x,421,119,26,17,"center","#ced0d6");
  });
}
const tracks={
  bt:[["Wanderlust","The Weeknd","Kiss Land (Deluxe)",312],["Westbound","Sample artist","Night Drive",236],["Signal Lights","Sample artist","Night Drive",190]],
  usb:[["Mountain Pass","Sample artist","Road Trip",201],["Late Shift","Sample artist","Road Trip",173],["After Rain","Sample artist","Road Trip",241]]
};
function newPlayer(){return {id:0,at:52,started:null,shuffle:false,repeat:0}}
let players={bt:newPlayer(),usb:newPlayer()},folder=false;
function playerTime(key){
  const p=players[key];
  return Math.min(tracks[key][p.id][3],p.at+(p.started===null?0:(now()-p.started)/100));
}
function pause(key){
  const p=players[key];if(!p||p.started===null)return;
  p.at=playerTime(key);p.started=null;
}
function resumePlayer(key){
  if(!available(key))return;
  const p=players[key];pause(key==="usb"?"bt":"usb");
  if(p.started===null){if(p.at>=tracks[key][p.id][3])p.at=0;p.started=now()}
}
function chooseTrack(key,id){
  const p=players[key];p.id=cycle(id,tracks[key].length);p.at=0;p.started=now();
}
function playNext(key,delta){
  const p=players[key];chooseTrack(key,p.id+(p.shuffle&&delta>0?2:delta));
}
function playPause(key){if(players[key].started===null)resumePlayer(key);else pause(key)}
function missing(key){
  const bt=key!=="usb",message=bt?data.messages[12051]:"No USB device";
  g.drawImage(sprite(key),364,132);
  text(message,100,211,600,62,32);
  button("connect",bt?"Bluetooth settings":"Return",267,307,266,64,bt?()=>go("bluetooth"):back);
}
function media(key){
  if(!available(key))return missing(key);
  const p=players[key],track=tracks[key][p.id],elapsed=Math.floor(playerTime(key)),bt=key==="bt";
  blit(bt?115:112,25,132);
  [1115,1095,1096].forEach((id,i)=>{
    blit(id,215,130+i*60);
    label(track[i],270,124+i*60,498,55,[42,31,26][i],"left",i===2?"#c2c4cb":white);
  });
  label(pad(Math.floor(elapsed/60))+":"+pad(elapsed%60),24,315,180,45,26,"left",accent());
  label("00"+(p.id+1)+"/00"+tracks[key].length,541,316,234,43,22,"right","#c2c4cb");
  blit(1114,0,362);
  const passed=Math.round(800*elapsed/track[3]);
  if(passed)g.drawImage(artwork(1112),0,362,passed,8);
  const buttons=[
    ["shuffle","Shuffle",p.shuffle?1099:1146,()=>p.shuffle=!p.shuffle,p.shuffle],
    ["repeat",["Repeat off","Repeat all","Repeat one"][p.repeat],[1106,1109,1132][p.repeat],()=>p.repeat=cycle(p.repeat+1,3),!!p.repeat],
    ["previous","Previous track",1131,()=>playNext(key,-1),false],
    ["play",p.started===null?"Play":"Pause",p.started===null?1100:1143,()=>playPause(key),p.started!==null],
    ["next","Next track",1151,()=>playNext(key,1),false],
    ["browse",bt?"Track list":"Browse folders",1136,()=>{folder=bt;go("files")},false]
  ];
  buttons.forEach(([id,name,asset,fn,on],i)=>{
    const x=1+i*133,down=target(id,name,x,412,133,68,fn,true,on);
    blit(down?1148:on?1107:1111,x,412);
    blit(asset,[34,166,310,453,576,699][i],[424,424,438,438,438,424][i]);
  });
}
function files(){
  const key=source==="bt"?"bt":"usb";
  if(!available(key))return missing(key);
  const list=folder?tracks[key].map(t=>t[0]+(key==="usb"?".mp3":"")):["Road Trip"];
  if(folder&&key==="usb"){
    const up=target("upDir","Folder up",475,3,86,58,()=>folder=false);
    blit(up?1103:1134,486,6);
  }
  blit(1121,8,69);blit(1124,15,76);blit(key==="bt"?271:1129,15,76);
  list.forEach((name,i)=>{
    const y=75+78*i,selected=folder&&players[key].id===i;
    const fn=()=>{if(folder){chooseTrack(key,i);back()}else folder=true};
    const active=target("file"+i,name,98,y,630,78,fn,true,selected);
    blit(active?1137:selected?1122:1123,98,y);
    blit(folder?1102:1104,112,y+17);text(name,182,y,506,78,25,"left");
  });
}
function phone(){
  if(!available("phone"))return missing("phone");
  blit(117,313,83);
  label("Demo phone",70,229,660,54,35);text("Connected",70,277,660,46,25,"center",accent());
  button("contacts","Phone book",86,336,202,67,()=>dialogue("Phone book",data.messages[13018],()=>dialogue("Phone book",data.messages[13033])));
  button("recent","Recent calls",299,336,202,67,()=>dialogue("Recent calls",data.messages[13034]));
  button("pair","Bluetooth",512,336,202,67,()=>go("bluetooth"));
}
function projected(){
  paint(0,0,800,480,"#090b0f");
  g.drawImage(sprite("aa",white,"#65acff"),360,83,80,80);
  label("Android Auto",70,181,660,67,42);
  text("The phone supplies the projected interface.",60,255,680,47,23,"center",muted);
  button("exitAA","Return to receiver",114,344,286,66,()=>root("home"));
  button("closeAA","Close session",416,344,270,66,()=>{closeSession();root()});
}
// Simulated audio editors reuse the receiver's diagrams and response curves.
const frequencies=["62.5","100","160","250","400","630","1k","1.6k","2.5k","4k","6.3k","10k","16k"];
const equalizers=[Array(13).fill(0),[9,8,5,1,-2,-3,-1,0,1,3,4,5,6],[-4,-3,-1,0,2,4,6,6,5,4,1,-2,-3]];
const filterList=[["OFF","ON"],["6 dB","12 dB","18 dB","24 dB"],["50 Hz","60 Hz","80 Hz","100 Hz","120 Hz","150 Hz"],["−6","−5","−4","−3","−2","−1","0"]];
const audioState=()=>({profile:0,levels:equalizers[0].slice(),bass:0,loud:0,bal:0,fade:0,listen:0,seat:0,
  level:0,distances:Array(5).fill(106),gains:Array(5).fill(0),speaker:0,filters:Array.from({length:3},()=>[1,0,1,6])});
let audio=audioState();
function resetEditor(){
  const d=audioState();
  for(const key of ({eq:["profile","levels"],effect:["bass","loud"],balance:["bal","fade","seat","listen"],
    dta:["level","distances","gains"],xover:["speaker","filters"]})[page])audio[key]=d[key];
}
function segments(id,names,x,y,w,h,selected,change,size=22){
  const step=(w+8)/names.length;
  names.forEach((s,i)=>button(id+i,s,Math.round(x+step*i),y,Math.floor(step-8),h,()=>change(i),i===selected,true,size));
}
function stepper(id,name,value,x,y,w,h,fn,enabled=true){
  button(id+"-","‹",x,y,48,h,()=>fn(-1),false,enabled,30);targets.at(-1).name="Decrease "+name;
  button(id+"+","›",x+w-48,y,48,h,()=>fn(1),false,enabled,30);targets.at(-1).name="Increase "+name;
  text(value,x+49,y,w-98,h,23,"center",enabled?white:muted);
}
function sound(){
  [1285,1160,1258,1249,1240].forEach((asset,i)=>{
    const id=audioPages[i],x=i<3?25+255*i:153+255*(i-3),y=i<3?84:277;
    const active=target(id,titles[id],x,y,239,179,()=>go(id));
    tileFace(x,y,239,179,false,active,false);blit(asset,x+27,y+17,185,163);
    text(titles[id],x+6,y+120,227,50,23);
  });
}
function eq(){
  panel(17,85,766,293,4);
  for(let i=0;i<13;i++){
    const x=27+58*i,value=audio.levels[i],y=225-value*9;
    text(value,x,93,52,38,22);
    blit(1234,x,129,52,192);
    paint(x+23,Math.min(225,y),6,Math.abs(y-225),accent());
    blit(1223,x+2,y-10);
    text(frequencies[i],x,332,52,35,19,"center",muted);
    const adjust=(_,py)=>{audio.levels[i]=clamp(Math.round((225-py)/9),-10,10);audio.profile=-1};
    target("eq"+i,frequencies[i]+" Hz, "+value+" dB",x,128,52,198,adjust,true,undefined,adjust);
  }
  segments("preset",["Flat","Powerful","Vocal"],20,394,550,65,audio.profile,i=>{audio.profile=i;audio.levels=equalizers[i].slice()});
  text("Gain  ·  dB",577,395,205,63,24,"center",muted);
}
function effect(){
  for(const [x,title,key,images,choices] of [[27,"Bass Boost","bass",[1174,1259,1176,1265],["OFF","1","2","3"]],
      [419,"Loudness","loud",[1261,1228],["OFF","ON"]]]){
    panel(x,89,354,373,4);text(title,x,99,354,49,26);
    blit(images[audio[key]],x+18,149,318,233);
    segments(key,choices,x+13,389,328,58,audio[key],n=>audio[key]=n,21);
  }
}
function balance(){
  const seat=audio.listen,fmt=(v,a,b)=>v?(v<0?a:b)+" "+Math.abs(v):"Center";
  if(seat){
    text("Listening Position",24,109,323,62,26);
    segments("seat",liberty()&&data.meta.v5?.trim?["All","Left","Right","Front"]:["All","Left","Right","Rear"],26,211,332,65,audio.seat,n=>audio.seat=n,20);
  }else{
    for(const [y,name,val] of [[133,"Balance",fmt(audio.bal,"L","R")],[220,"Fader",fmt(audio.fade,"Front","Rear")]]){
      text(name,42,y,167,70,25,"left");text(val,212,y,143,70,25,"right",accent());
    }
    button("center","Center",42,315,312,58,()=>audio.bal=audio.fade=0);
  }
  segments("listen",["Fader / Balance","Listening Position"],18,398,362,62,seat,n=>audio.listen=n,20);
  blit(seat?1232:1252,456,122);
  const map=liberty()&&data.meta.v5?.trim;
  const pos=map?(seat?[[132,147],[73,96],[191,96],[132,96]][audio.seat]:[132+audio.bal*8,147+audio.fade*9]):
    seat?[[.5,.5],[.28,.30],[.72,.30],[.5,.75]][audio.seat]:[.5+audio.bal*.03,.5+audio.fade*.03];
  const cursor=artwork(seat?1205:1179);
  g.drawImage(cursor,Math.round(456+pos[0]*(map?1:265)-cursor.width/2),Math.round(122+pos[1]*(map?1:297)-cursor.height/2));
  if(!seat)for(const [id,name,x,y,icon,key,d] of [["front","Front",555,73,"▲","fade",-1],
    ["rear","Rear",555,420,"▼","fade",1],["left","Left",391,240,"◀","bal",-1],["right","Right",727,240,"▶","bal",1]]){
    button(id,icon,x,y,62,49,()=>audio[key]=clamp(audio[key]+d,-15,15),false,Math.abs(audio[key]+d)<=15);
    targets.at(-1).name=name;
  }
}
function delay(){
  const level=audio.level,arr=level?audio.gains:audio.distances;
  blit(1283,298,87,204,365);
  ["Front L","Front R","Rear L","Rear R","Subwoofer"].forEach((name,i)=>{
    const x=i%2?514:20,y=87+128*Math.floor(i/2);
    panel(x,y,266,116,4);
    text(name,x+6,y+5,254,40,21);
    stepper("speaker"+i,name,arr[i]+(level?" dB":" cm"),x+12,y+49,242,55,
      d=>arr[i]=clamp(arr[i]+d,level?-12:0,level?6:450));
  });
  segments("delay",["Delay","Level"],514,379,266,69,level,n=>audio.level=n);
}
function crossover(){
  const index=audio.speaker,f=audio.filters[index],[on,slope,hz,level]=f;
  const curve=[[1212,1270,1274,1277],[1268,1211,1162,1155],[1290,1227,1153,1191]][index][slope];
  const flat=[1287,1170,1157][index];
  blit(1283,62,83,119,212);
  ["Front Speaker","Rear Speaker","Subwoofer"].forEach((v,i)=>button("group"+i,v,18,294+57*i,202,51,()=>audio.speaker=i,i===index,true,20));
  blit(1220,241,81);
  g.save();g.beginPath();g.rect(242,85,538,205);g.clip();
  blit(on?curve:flat,270+(on?(hz-1)*16:0),on?116+(6-level)*4:165);g.restore();
  ["Mode","Slope","Frequency","Level"].forEach((key,i)=>{
    const x=241+(i%2)*273,y=288+Math.floor(i/2)*91;
    text(key,x,y,260,34,19,"center",muted);
    stepper("filter"+i,key,filterList[i][f[i]],x,y+33,260,50,d=>f[i]=cycle(f[i]+d,filterList[i].length),i===0||!!on);
  });
}
// Keep one pointer transaction. Any cancelled gesture stays cancelled, even
// if it returns to the starting tile or the phone reconnects under it.
function cancelPress(){finger=null;pressed="";slider=null}
function change(next,first=0){
  displayOff=false;
  if(callOpen())releaseCall(modal);
  if(page==="fuel"&&next!=="fuel"&&next!=="night")commitField();
  cancelPress();modal=null;volumeUntil=0;until=0;flashUntil=0;page=next;offset=first;
}
function root(next="home"){face?.clearExample();history=[];change(next)}
function go(next){
  if(next===page)return;
  if(next==="home"||next==="apps")return root(next);
  history.push([page,offset]);change(next);
}
function back(){
  if(callOpen()&&modal.pad){modal.pad=false;return}
  if(modal)return dismiss();
  if(page==="warning")return;
  if(page==="receiving")return exitUpdate();
  const previous=history.pop();
  if(previous)change(...previous);else root("home");
}
function menu(){
  if(page==="warning"||callOpen())return;
  if(page==="night"&&history.at(-1)?.[0]==="fuel")commitField();
  root();
}
function closeSession(){
  aaActive=false;
  if(source==="aa")source=priorSource;
  priorSource="";
}
function setPort(next){
  if(next===port)return;
  cancelPress();deviceGeneration++;port=next;
  if(next!=="usb"&&retainedSource==="usb")retainedSource="";
  if(port!=="aa")closeSession();
  if(port!=="usb")pause("usb");
  if(callOpen())return;
  if(page==="aa"&&port!=="aa")root();
  if((page==="usb"||page==="movie"||page==="files"&&source==="usb")&&port!=="usb")
    dialogue("USB",data.messages[12181]);
  note(port==="aa"?"Android phone connected":port==="usb"?"USB drive connected":"USB disconnected");
}
function switchBluetooth(on){
  if(on)elm.detach();
  cancelPress();deviceGeneration++;bluetooth=on;
  if(!available("bt")&&retainedSource==="bt")retainedSource="";
  if(on)paired=true;
  if(!available("bt"))pause("bt");
  if(callOpen()){
    if(available("phone"))return;
    dismiss();
  }
  const key=page==="files"?source:page;
  if(!available("phone")){
    if(page==="contact")back();
    if(["phoneBook","historyList"].includes(page)){
      back();dialogue("Bluetooth",data.messages[13020],null,"disconnected",350);
    }
  }
  if(["bt","phone"].includes(key)&&!available(key))dialogue("Bluetooth",data.messages[13020],null,"disconnected",350);
  note(on?"Bluetooth connected":"Bluetooth disconnected");
}
function physical(key){
  if(displayOff){wakeDisplay();render();return}
  cancelPress();
  if(key==="menu")menu();
  else if(key==="audio"){if(!modal&&page!=="warning"&&page!=="aa")go("sound")}
  else if(page!=="warning"&&!modal){
    if(key==="mute")mute=!mute;
    else{volume=clamp(volume+(key==="up"?1:-1),0,40);mute=false}
    volumeUntil=now()+175;
  }
  render();
}
function resetSession(){
  closeSession();retainedSource="";
  watch=emptyWatch();players={bt:newPlayer(),usb:newPlayer()};field=0;draft=null;distance=2500;mute=false;
  if(prefs.v[4]){root();note("Startup warning disabled for this restart")}else showWarning();
}
const face=(()=>{
  const v=data.meta.v5;
// All controls are drawn in local coordinates. The same layout drives hit testing.
  function crop(kind,id,x,y,w,h){
    const box=v[kind].rects[id], key=String(id), a=accent();
    x??=box[0]; y??=box[1]; w??=box[2]; h??=box[3];
    const ink="#f6f7fa", soft="#bac0cb", line="#50545e";
    g.save();
    g.translate(x,y);
    g.beginPath();g.rect(0,0,w,h);g.clip();
    g.lineCap="round";g.lineJoin="round";
    function shape(path,col=ink,weight=2.6){
      const p=new Path2D(path);
      if(weight){g.lineWidth=weight;g.strokeStyle=col;g.stroke(p)}
      else{g.fillStyle=col;g.fill(p)}
    }
    function circle(cx,cy,r,fill,edge,lw=2){
      g.beginPath();g.arc(cx,cy,r,0,Math.PI*2);
      if(fill){g.fillStyle=fill;g.fill()}
      if(edge){g.lineWidth=lw;g.strokeStyle=edge;g.stroke()}
    }
    function keycap(l,t,b,d,lit=false,down=false,r=8){
      rectangle(l,t,b,d,r,gradient(t,d,"#2b2f36","#0e1014"),lit||down?a:line);
      if(lit||down){
        g.save();g.globalAlpha=down?.44:.19;rectangle(l,t,b,d,r,a);g.restore();
        // Keep the selection bar clear of tall radio preset numerals.
        rectangle(l+6,key.startsWith("radio-")?t+d-4:t+1,b-12,3,1,a);
      }
    }
    function caption(str,l,t,b,d,size,col=ink){
      text(str,l,t,b,d,size,"center",col,"Bahnschrift",600);
    }
    function strip(title){
      paint(0,0,w,h,gradient(0,h,"#181a20","#0b0c10"));
      paint(0,0,w,1,"#3b3e47");paint(0,h-1,w,1,"#292b33");paint(0,0,2,h,a);
      for(let i=0;i<5;i++){
        g.save();g.translate(10+9*i,0);
        g.globalAlpha=1-.17*i;
        shape("M0 26L6 10H11L5 26Z",a,0);
        g.restore();
      }
      const extra=w>600;
      if(extra){
        paint(65,10,1,16,line);
        caption(kind==="media"?"SOURCE":"SETUP",74,0,92,36,15,soft);
        for(let i=0;i<5;i++){
          g.save();g.translate(w-53+9*i,0);g.globalAlpha=.28+.18*i;
          shape("M0 26L6 10H11L5 26Z",a,0);g.restore();
        }
      }
      caption(title,0,0,w,h,22);
    }
    function disc(radio){
      keycap(2,2,170,144);
      g.translate(87,74);
      const shade=g.createRadialGradient(0,0,28,0,0,67);
      shade.addColorStop(0,"#0a0b10");shade.addColorStop(.6,"#202228");shade.addColorStop(1,"#08090b");
      circle(0,0,66,shade,line,1.5);
      for(let r=40;r<=61;r+=4)circle(0,0,r,null,"#080a0d88",1.2);
      if(radio)for(const r of [44,55])circle(0,0,r,null,a+"66",1);
      circle(0,0,36,"#14161a",a,1.2);circle(0,0,34,a+"7a");
      if(radio){
        shape("M-10 18L0 -6L10 18M-6 10H6M-12 -14Q-20 -6 -12 3M12 -14Q20 -6 12 3M-17 -21Q-32 -6 -17 9M17 -21Q32 -6 17 9");
        circle(0,-6,5,ink);
      }else{
        shape("M-14 13V-13L16 -21V6H12V-10L-10 -5V13Z",ink,0);
        circle(-17,13,7,ink);circle(9,7,7,ink);
      }
    }
    function controls(n){
      if(n===1100||n===1143){
        // The media play key has a separate centred halo on its button.
        g.translate(kind==="library"?23:13,10);
        shape(n===1100?"M-6 -10L10 0L-6 10Z":"M-8 -10H-3V10H-8ZM3 -10H8V10H3Z",ink,0);
      }else if([1131,1151,651,627].includes(n)){
        g.translate(23,h/2);
        if(n===1151||n===627)g.scale(-1,1);
        shape("M-16 -9H-12V9H-16ZM-12 0L1 -9V9ZM1 0L14 -9V9Z",ink,0);
      }else if(n===1136){
        circle(30,20,11,null,ink,3);shape("M38 28L49 39",ink,4);
      }else if(n===699){
        for(const t of [5,15,25]){circle(4,t,2.3,ink);paint(11,t-1.5,22,3,ink)}
      }else{
        const off=n===1146||n===1106, col=off?ink:a;
        if([1146,1099,1147].includes(n)){
          shape("M15 33H21L39 15H49M15 15H21L39 33H49",col,3);
          shape("M45 9L54 15L45 21ZM45 27L54 33L45 39Z",col,0);
        }else{
          shape("M18 26V21Q18 15 24 15H48M50 22V27Q50 33 44 33H20",col,3);
          shape("M46 9L55 15L46 21ZM22 27L13 33L22 39Z",col,0);
          if(n===1132)caption("1",26,13,16,21,16);
          if(n===1101)shape("M52 4H58L60 6H65V14H52Z",col,0);
        }
        if(off){shape("M15 8L53 40","#16181c",7);shape("M15 8L53 40",ink,2.5)}
      }
    }
    function media(){
      if(key.startsWith("header-"))return strip({"header-radio":"Radio","header-usb":"USB","header-bt":"Bluetooth Audio"}[key]);
      if(key.startsWith("freq-")){
        const n=[56,8,29,4,16,19,57,52,21,33,12].indexOf(+key.slice(5));
        if(n===10)circle(13,40,3.6,a);
        else caption(n,0,0,w,h,47);
        return;
      }
      const n=Number(key.split("-").pop()), preset=[619,672,628,675,624,659].indexOf(n);
      if(preset>=0)return caption(preset+1,0,31,w,34,25);
      if([78,112,115].includes(n))return disc(n===78);
      if([150,199,234,687,635,652].includes(n)){
        const on=n===199||n===652;
        keycap(2,2,w-4,h-4,on,n===234||n===635,10);
        if(key.startsWith("radio-"))paint(3,33,w-6,1,"#ffffff26");
        if(key.startsWith("play-")){
          rectangle(3,3,w-6,h-6,9,a+"16");
          circle(w/2,34,24,a+"28",a,2);
        }
        return;
      }
      if(n===1114||n===1112){
        paint(0,1,w,6,n===1114?"#32353d":a);paint(0,1,w,1,"#ffffff33");return;
      }
      if(n===1115){
        shape("M14 29V5L28 10V16L17 12V29Z",a,0);circle(11,29,6,a);
      }else if(n===1095){
        circle(17,14,6,null,ink,2.2);shape("M6 33C6 21 28 21 28 33Z",ink,2.3);
      }else if(n===1096){
        circle(17,21,12,null,ink,2.2);circle(17,21,3,null,ink,2);
        shape("M19 14Q23 15 24 19",ink,1.8);
      }else controls(n);
    }
    function settingsIcon(index){
      if(index===0){
        [9,20,31].forEach((t,i)=>{
          paint(3,t-1,34,2,ink);circle([13,28,17][i],t,3.5,"#191b20",i===1?a:ink,2);
        });
      }else if(index===1){
        shape("M13 20L6 27A7 7 0 0 0 16 37L24 29M16 11L24 3A7 7 0 0 1 34 13L26 21");
        shape("M12 28L28 12",a,3);
      }else if(index===2){
        rectangle(2,5,36,25,3,"#15171d",ink);shape("M14 34H26");circle(20,17,6,null,a);
      }else if(index===3){
        circle(20,20,16,null,ink);circle(20,12,2.2,a);shape("M17 18H20V28H23",ink,3);
      }else{
        rectangle(3,7,34,26,6,"#191b20",ink);[11,20,29].forEach(n=>circle(n,20,2.4,n===20?a:ink));
      }
    }
    function frame(tab=-1){
      const edge=tab<0?"#3a3e48":a;
      const top=tab===1?134:0;
      shape(`M84 0H725V401H84V${top+135}H1V${top+1}H84Z`,"#0d0f15c9",0);
      shape(`M84 1H725V401H84V${top+135}H1V${top+1}H84Z`,edge,tab<0?1:2);
      if(tab>=0){
        for(let i=0;i<2;i++){
          keycap(7,7+133*i,74,122,tab===i);
          g.save();g.translate(23,46+133*i);
          if(i){
            rectangle(0,7,40,30,2,"#101318",ink);
            for(const x of [3,34])for(let y=10;y<35;y+=6)paint(x,y,3,3,ink);
            shape("M15 14L27 22L15 30Z",a,0);
          }else{
            shape("M11 31V11L36 5V26M11 17L36 11",ink,3);
            circle(7,31,5,ink);circle(32,26,5,ink);
          }
          g.restore();
        }
      }else{
        keycap(7,7,74,122);paint(9,37,3,62,a);
        g.translate(44,68);
        for(let i=0;i<8;i++){paint(-3,-20,6,6,ink);g.rotate(Math.PI/4)}
        circle(0,0,16,"#191b22",ink,2.6);circle(0,0,7,null,a,2.6);
      }
    }
    function cabinArtwork(){
      if(key==="frame")return frame();
      if(["settings","phone","audio"].includes(key))return strip({settings:"Settings",phone:"Phone",audio:"Audio"}[key]);
      if(key.startsWith("call")){
        rectangle(0,0,w,h,10,gradient(0,h,key==="call"?"#144335":"#17966a","#0b201c"),"#0bdf95");
        shape("M43 44Q42 30 60 21L75 47L64 63Q76 88 101 103L115 92L138 108Q132 131 117 128C79 118 49 80 43 44",ink,0);
        return;
      }
      const other=key.startsWith("other-"),held=other?key.endsWith("-1"):key.startsWith("pressed-");
      keycap(3,3,w-6,h-6,false,held);
      paint(0,h-1,w,1,a+"48");
      if(!other){
        paint(71,18,1,42,line);shape("M587 31L595 39L587 47",soft,3);
        g.translate(17,19);settingsIcon(+key.split("-")[1]);
      }else{
        paint(448,19,1,40,line);
        const type=key.split("-")[1];
        if(type==="arrow")shape("M481 31L489 39L481 47",soft,3);
        else if(type==="cycle"){
          shape("M480 37A9 9 0 0 1 496 34M496 30V35H491M498 41A9 9 0 0 1 482 44M482 48V43H487",soft,2.2);
        }else{
          const on=type==="on";
          rectangle(463,24,56,30,14,on?a+"44":"#090b0f",on?a:line);
          circle(on?504:478,39,11,on?a:soft);
        }
      }
    }
    function mixerArtwork(){
      if(key==="balance"||key==="listening"){
        if(key==="balance")for(const y of [126,200]){
          rectangle(155,y,102,50,3,"#090b0f",line);paint(155,y,1,49,a);
        }
        return;
      }
      // Top-down seat map. The speaker symbols and live labels are drawn next.
      function seat(x,y,s=1){
        g.save();g.translate(x,y);g.scale(s,s);
        rectangle(-30,-44,60,88,14,gradient(-44,88,"#363943","#14171c"),"#89919c");
        for(const t of [-37,2]){
          rectangle(-20,t,40,35,5,"#16191f",line);
          for(let j=8;j<34;j+=7)paint(-16,t+j,32,1,"#3e434b");
          paint(-22,t+5,2,25,a);paint(20,t+5,2,25,a);
        }
        rectangle(-15,-49,30,17,5,"#292c33","#7f8793");paint(-7,-41,14,1,a);
        g.restore();
      }
      seat(353,165);seat(447,165);
      rectangle(387,120,26,87,6,gradient(120,87,"#17191d","#383b42","#0a0c0e"),"#383d44");
      rectangle(393,141,14,39,6,"#111317","#555965");
      rectangle(306,222,188,109,15,"#1d2026",line);
      [344,400,456].forEach(x=>seat(x,272,.9));
      for(const [l,t] of [[56,101],[552,101],[56,221],[552,221],[304,391]]){
        rectangle(l,t,192,72,1,"#08090cbb","#444950");
        paint(l,t,1,72,a);paint(l,t+22,192,1,"#444950");
        if(key==="level")caption("dB",l+99,t+25,35,44,17,soft);
        else{
          caption("cm",l+103,t+24,26,22,16,soft);
          caption("ms",l+103,t+47,26,22,16,soft);
        }
      }
    }
    function volumeMark(){
      const [off,num]=key.split("-");
      shape("M10 15H15L21 10V26L15 21H10Z",ink,2);
      if(off==="1")shape("M26 14L34 22M34 14L26 22",a,2.5);
      else shape("M25 14Q29 18 25 22M29 11Q36 18 29 25",ink,2);
      caption(num.padStart(2,"0"),38,0,34,36,20,off==="1"?soft:ink);
    }
    if(kind==="media")media();
    else if(kind==="status")volumeMark();
    else if(kind==="remaining")caption(key==="minus"?"−":key==="colon"?":":key,0,0,w,h,24,key==="minus"?a:"#dce0e8");
    else if(kind==="library"){
      if(key.startsWith("movie-"))controls(+key.slice(6));
      else frame(key==="usb-tabs-music"?0:1);
    }else if(kind==="cabin")cabinArtwork();
    else if(kind==="mixer")mixerArtwork();
    g.restore();
  }
  const mark=(...args)=>crop("media",...args);
  let fileType="music",ratio=0,movieOn=false,clip=0;
  const clips=["Hill road","Evening drive"];
  function chooseTab(which){
    fileType=which;folder=false;offset=0;
  }
  function library(){
    const bt=source==="bt",key=bt?"bt":"usb",video=!bt&&fileType==="movies";
    header();
    if(!available(key))return missing(key);
    if(bt){
      blit(1121,8,69);blit(1124,15,76);blit(271,15,76);
    }else{
      crop("library","usb-tabs-"+fileType);
      for(const [id,labelText,y,asset] of [["music","Music",76,1129],["movies","Video",209,266]]){
        if(target("tab-"+id,labelText,15,y,74,122,()=>chooseTab(id),true,fileType===id)){
          blit(1149,15,y);blit(asset,15,y);
        }
      }
    }
    if(folder&&!bt&&!video){
      blit(target("upDir","Folder up",478,5,80,55,()=>folder=false)?1103:1134,486,6);
    }
    const items=video?clips:folder?tracks[key].map(t=>t[0]+(bt?"":".mp3")):["Road Trip"];
    items.forEach((name,i)=>{
      const y=75+78*i,selected=!video&&folder&&players[key].id===i;
      const action=()=>{
        if(video){
          clip=i;movieOn=false;
          dialogue("Video",data.messages[12139],null,"warning");
        }else if(folder){chooseTrack(key,i);back()}else folder=true;
      };
      const held=target("file"+i,name,98,y,630,78,action,true,selected);
      blit(held?1137:selected?1122:1123,98,y);
      const icon=video?256:!folder?1104:!bt&&selected?(players[key].started===null?261:244):1102;
      blit(icon,102,y+(bt?12:13));
      text(name,150,y,560,70,25,"left");
    });
    g.save();g.globalAlpha=.43;
    blit(1108,742,69);blit(1119,742,415);blit(1118,763,140);g.restore();
  }
  function movie(){
    // An isolated view of the chrome, separate from the parking dialogue.
    // There is no moving image, video service or safety setting in the demo.
    paint(0,0,800,480,"#030406");
    blit(target("back","Back",14,14,80,51,back)?205:147,14,14);
    blit(target("toAudio","Audio settings",101,14,80,51,()=>go("sound"))?154:165,101,14);
    text("USB Video",206,14,366,51,25,"left");
    text(clips[clip],80,169,640,65,33);
    text("Controls only  ·  No video playback",80,240,640,46,22,"center",muted);
    const keys=[
      ["previous","Previous item",1131,()=>clip=cycle(clip-1,clips.length)],
      ["play",movieOn?"Pause":"Play",movieOn?1143:1100,()=>movieOn=!movieOn],
      ["next","Next item",1151,()=>clip=cycle(clip+1,clips.length)],
      ["browse","Browse videos",1136,()=>{chooseTab("movies");back()}]
    ];
    keys.forEach(([id,name,asset,fn],i)=>{
      const down=target(id,name,i*133,412,133,68,fn);
      blit(down?234:150,i*133,412);crop("library","movie-"+asset);
    });
    const down=target("ratio","Aspect ratio, "+["16:9","4:3","Normal"][ratio],532,412,267,68,()=>ratio=cycle(ratio+1,3));
    blit((down?[143,191,220]:[198,152,170])[ratio],532,412);
  }
  function sampleScenes(samples){
    addExamples(samples);
    if(v.library){
      samples.usbVideo=["USB video list",()=>{setTheme(1);setPort("usb");launch("usb");chooseTab("movies");go("files")}];
      samples.movieControls=["Video controls",()=>{samples.usbVideo[1]();go("movie")}];
      samples.btIndex=["Bluetooth tracks",()=>{setTheme(1);profile="both";switchBluetooth(true);launch("bt");folder=true;go("files")}];
    }
  }
  function sourceHeader(){
    const bt=page==="bt";
    g.drawImage(headerBackground,0,0);
    receiverBar();
    blit(target("back","Back",14,14,80,50,back)?1150:1120,14,14);
    blit(target("toAudio","Audio settings",101,14,80,50,()=>go("sound"))?1117:1139,101,14);
    if(available("phone")){
      const x=bt?194:173,y=bt?13:10;
      const held=target("voice","Voice command",Math.max(x,181),y,75,50,voiceExample);
      blit(bt?(held?1011:1010):(held?97:118),x,y);
    }
    if(bt){
      if(available("bt")){
        if(target("device","Bluetooth settings",387,10,213,50,()=>go("bluetooth")))panel(387,10,213,50,2);
        else blit(95,387,10);
        text("Demo phone",387,10,183,50,27);
        blit(111,575,16);
      }else button("device","Bluetooth settings",387,10,205,47,()=>go("bluetooth"),false,true,20);
    }
    clock();
    mark("header-"+page);
    if(v.status)crop("status",Number(mute)+"-"+volume);
  }
  function player(){
    const key=page;
    if(!available(key))return missing(key);
    const p=players[key],track=tracks[key][p.id],bt=key==="bt";
    const preview=hasEditors&&!bt&&finger?.t?.key==="scrub"&&finger.preview!==undefined;
    const elapsed=preview?finger.preview:Math.floor(playerTime(key));
    mark(bt?115:112);
    [1115,1095,1096].forEach((id,i)=>{
      mark(id);
      text(track[i],259,118+66*i,451,48,i?27:34,"left",i===2?"#b9bec8":white);
    });
    text(pad(Math.floor(elapsed/60))+":"+pad(elapsed%60),10,350,220,48,34,"left");
    if(bt&&v.remaining&&track[3]>0&&track[3]<65535&&track[3]>=elapsed){
      const left=track[3]-elapsed;
      const value="-"+(left<3600?"":pad(Math.floor(left/3600))+":")+pad(Math.floor(left/60)%60)+":"+pad(left%60);
      let x=left<3600?356:336;
      for(const ch of value){
        const item=ch===":"?"colon":ch==="-"?"minus":ch;
        crop("remaining",item,x,359);x+=v.remaining.rects[item][2];
      }
    }
    text("00"+(p.id+1)+"/00"+tracks[key].length,550,350,240,48,34,"right",white);
    mark(1114);
    const end=Math.floor(800*elapsed/track[3]);
    g.save();g.beginPath();g.rect(0,401,end,8);g.clip();
    for(let x=0;x<end;x+=3)mark(1112,x,401);
    g.restore();
    if(hasEditors&&!bt){
      const seconds=x=>Math.floor(track[3]*clamp(Math.floor(x),0,799)/800);
      const commit=x=>{
        const sec=seconds(x);
        if(sec<track[3]-1)position(sec);
      };
      target("scrub","Playback position "+elapsed+" of "+track[3]+" seconds",0,385,800,26,commit,true,undefined,
        x=>{if(finger)finger.preview=seconds(x)});
      targets.at(-1).commit=commit;
    }
    function position(sec){
      p.at=clamp(sec,0,track[3]-1);
      if(p.started!==null)p.started=now();
    }
    // Browser holds approximate the stock repeat events. There is no claim
    // that a hardware repeat arrives after a particular number of milliseconds.
    function skip(direction,hold){
      if(hasEditors&&!bt){
        if(hold>=100)return position(Math.floor(playerTime(key))+5*direction);
        if(direction<0&&elapsed>3)return position(0);
      }
      playNext(key,direction);
    }
    const controls=[
      ["shuffle","Shuffle",p.shuffle?(bt?1099:1147):1146,()=>p.shuffle=!p.shuffle,p.shuffle],
      ["repeat",[(bt?"Repeat off":"Repeat folder"),"Repeat all","Repeat one"][p.repeat],
       [bt?1106:1101,1109,1132][p.repeat],()=>p.repeat=cycle(p.repeat+1,3),!!p.repeat],
      ["previous","Previous track",1131,(_x,_y,t)=>skip(-1,t),false],
      ["play",p.started===null?"Play":"Pause",p.started===null?1100:1143,()=>playPause(key),p.started!==null],
      ["next","Next track",1151,(_x,_y,t)=>skip(1,t),false],
      ["browse",bt?"Track list":"Browse folders",1136,()=>{chooseTab("music");folder=bt;go("files")},false]
    ];
    controls.forEach(([id,name,asset,fn,on],i)=>{
      const x=1+133*i,down=target(id,name,x,412,133,68,fn,true,on);
      mark((i===3?"play-":"")+(down?234:150),x,412);
      mark(asset);
    });
  }
    // Simulation of native secondary views. No service, file or system clock access.
  const hasEditors=v.phase==="features"||v.phase==="complete";
  let calendar=null,exampleName=false,exampleLogos=false,examplePhone=false;
  let recentTab=0,person=null,alphaPosition=0;
  const contacts=[
    ["Alex","04XX XXX 001"],["Casey","04XX XXX 002","04XX XXX 012"],
    ["Drew","04XX XXX 003"],["Jess","04XX XXX 004"],["Morgan","04XX XXX 005"],
    ["Pat","04XX XXX 006"],["Quinn","04XX XXX 007"],["Rowan","04XX XXX 008"],
    ["Taylor","04XX XXX 009"],["Zoe","04XX XXX 010"],["","04XX XXX 011"]
  ];
  const callRecords=[[2,1,4],[3,2],[0,4,1]];
  const dateValue=()=>{
    if(!calendar)return new Date();
    // Store the edited wall clock in UTC fields. Do not apply browser DST
    // corrections to receiver-local dates or let JS roll an invalid day.
    const d=new Date(calendar.value+10*(now()-calendar.since));
    return {getFullYear:()=>d.getUTCFullYear(),getMonth:()=>d.getUTCMonth(),
      getDate:()=>d.getUTCDate(),getDay:()=>d.getUTCDay(),getHours:()=>d.getUTCHours(),
      getMinutes:()=>d.getUTCMinutes(),getSeconds:()=>d.getUTCSeconds()};
  };
  function changeTime(index,direction){
    const t=dateValue();
    let y=t.getFullYear(),m=t.getMonth(),d=t.getDate(),h=t.getHours(),min=t.getMinutes();
    if(index===0)y=2000+cycle(y-2000+direction,100);
    if(index===1)m=cycle(m+direction,12);
    const length=new Date(Date.UTC(y,m+1,0)).getUTCDate();
    d=index===2?1+cycle(d-1+direction,length):Math.min(d,length);
    if(index===3)h=cycle(h+direction,24);
    if(index===4)min=cycle(min+direction,60);
    if(index===5)h=cycle(h+12,24);
    calendar={value:Date.UTC(y,m,d,h,min,t.getSeconds()),since:now()};
  }
  function plainHeader(name){
    g.drawImage(headerBackground,0,0);
    receiverBar();
    blit(target("back","Back",14,14,80,50,back)?1150:1120,14,14);
    text(name,100,15,550,55,26,"left",white,"Receiver",600);
  }
  function calendarEditor(){
    plainHeader(titles.calendar);
    const d=dateValue(),[clockTime,period]=timeNow(d);
    const parts=[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate()),...clockTime.split(":")];
    if(prefs.half)parts.push(period);
    const names=["Year","Month","Day","Hour","Minute","AM/PM"];
    parts.forEach((value,i)=>{
      const x=(prefs.half?61:119)+115*i;
      text(names[i],x,142,102,48,22,"center",muted);
      const up=target("add"+i,"Next "+names[i],x,200,102,44,()=>changeTime(i,1));
      const down=target("sub"+i,"Previous "+names[i],x,312,102,44,()=>changeTime(i,-1));
      blit(up?945:983,x,200);blit(down?985:994,x,312);
      blit(981,x,256);
      text(value,x,256,102,44,25);
      target("date"+i,names[i]+", "+value,x,256,102,44,null,false);
    });
  }
  function securityItem(section,restore){
    const untouched=()=>note("Preview only  ·  Receiver and USB files unchanged");
    const logo=section==="logo",title=logo?"User Update Logo":"BT Friendly Name";
    if(restore)return dialogue(title,data.messages[logo?12106:12278],untouched);
    if(logo&&exampleLogos)return go("logos");
    if(!logo&&exampleName)return dialogue(title,data.messages[12271]+" Liberty?",untouched);
    dialogue(title,data.messages[1013],null,"notice",200);
  }
  function logoPicker(){
    plainHeader(titles.logos);
    blit(1121,8,69);blit(1124,15,76);blit(1005,15,76);
    // Existing wallpapers stand in for thumbnails of files on the USB.
    // No file picker or file system API is present in this self-contained page.
    [17,...data.walls].forEach((item,i)=>{
      const x=98+i%3*200,y=75+Math.floor(i/3)*130;
      const down=target("thumb"+i,"Example logo "+(i+1),x,y,200,130,()=>{
        dialogue(titles.logos,data.messages[12108],()=>note("Preview only  ·  Original logo preserved"));
      });
      paint(x,y,200,130,down?accent():"#34363d");
      blit("paper"+item,x+3,y+3,194,124);
    });
  }
  function listAction(history){
    if(examplePhone){recentTab=0;go(history?"historyList":"phoneBook");return}
    if(history)dialogue("Recent calls",data.messages[13034]);
    else dialogue("Phone book",data.messages[13018],()=>dialogue("Phone book",data.messages[13033]));
  }
  function directory(){
    const past=page==="historyList",detail=page==="contact";
    plainHeader(titles[page]);
    if(!available("phone"))return missing("phone");
    blit(1121,8,69);
    if(past){
      [1067,1088,1039].forEach((asset,i)=>{
        const y=76+133*i;
        const down=target("calls"+i,["Incoming","Outgoing","Missed"][i],15,y,74,122,()=>recentTab=i,true,recentTab===i);
        blit(down?1149:i===recentTab?1124:1145,15,y);
        blit(asset,15,y);
      });
    }else{
      blit(1124,15,76);blit(1041,15,76);
      if(!detail){
        const down=target("syncBook","Download phone book",588,14,80,50,()=>{
          alphaPosition=0;
          note("Sample contacts refreshed locally");
        });
        blit(down?1054:1052,588,14);
        if(contacts.length>5){
          // Displayed coordinates of the actual dispatch strip, including
          // the native 17-pixel buckets and the lower non-letter boundary.
          const letters="ABCDEFGHIJKLMNOPQRSTUVWXYZ#";
          const initial=c=>c[0].charAt(0).toUpperCase()||"#";
          const scroll=(_,y)=>{
            const letter=letters[clamp(Math.floor((Math.round(y)-21)/17),3,26)];
            const found=contacts.findIndex(c=>initial(c)===letter);
            if(found>=0)alphaPosition=found;
            note(found>=0?"Phone book  /  "+letter:"No examples under "+letter);
          };
          target("alphabet","Find by first letter",735,75,31,390,scroll,true,undefined,scroll);
          for(let i=3;i<26;i++){
            const here=letters[i],active=initial(contacts[alphaPosition])===here;
            text(here,735,i*17+21,31,17,14,"center",active?accent():muted);
          }
          // The rail is independent of the alphabet. It can return to A.
          const last=contacts.length-1;
          const seek=(_,y)=>{alphaPosition=clamp(Math.round((y-75)*last/389),0,last)};
          target("directoryRail","Scroll contacts",770,75,30,390,seek,true,undefined,seek);
          blit(1051,779,76);blit(1127,780,76+Math.round(alphaPosition*337/last));
        }
      }
    }
    const dialExample=([name,number])=>{
      incoming();
      if(callOpen()){
        modal.outgoing=true;modal.numberDialled=name+"   "+number;answer(modal);
      }
    };
    if(detail){
      blit(1123,100,76);text(person[0]||person[1],103,76,610,78,24,"left",muted);
      person.slice(1).forEach((number,i)=>{
        const y=154+78*i;
        const held=target("number"+i,number,100,y,630,78,()=>dialExample([person[0],number]));
        blit(held?1137:1123,100,y);text(number,130,y,570,78,25,"left");
      });
      return;
    }
    const people=past?callRecords[recentTab].map(i=>contacts[i]):contacts.slice(alphaPosition,alphaPosition+5);
    people.forEach((entry,i)=>{
      const [name,number]=entry,y=76+78*i;
      const down=target("person"+i,name||number,100,y,630,78,()=>{
        person=entry;
        if(past)dialExample(person);else go("contact");
      });
      blit(down?1137:1123,100,y);
      text(name||number,103,y,past?517:610,78,25,"left");
    });
  }
  function addExamples(samples){
    if(!hasEditors)return;
    function securitySample(isLogo){
      setTheme(1);exampleLogos=isLogo;exampleName=!isLogo;setPort("usb");
      go("settings");go("other");go("security");go(isLogo?"logo":"name");
      securityItem(page,false);
    }
    function book(history){
      setTheme(1);profile="both";switchBluetooth(true);launch("phone");examplePhone=true;listAction(history);
    }
    samples.contactsList=["Phone book",()=>book(false)];
    samples.recentCalls=["Call history",()=>book(true)];
    samples.logoFiles=["USB logo picker",()=>securitySample(true)];
    samples.nameFile=["BT name prompt",()=>securitySample(false)];
  }
  function clearExample(){
    exampleName=false;exampleLogos=false;examplePhone=false;alphaPosition=0;person=null;
  }
  function secondary(){
    if(!hasEditors)return false;
    if(page==="calendar"){calendarEditor();return true}
    if(page==="logos"){logoPicker();return true}
    if(page==="phoneBook"||page==="historyList"||page==="contact"){directory();return true}
    return false;
  }
  const memories=[
    [[8750,8990,9790,10590,10800,8750],[9010,9150,9420,9570,9890,10350],[8800,9130,9530,9810,10210,10670]],
    [[531,603,702,873,1116,1602],[576,630,729,972,1269,1440]]
  ];
  const banks=memories.map(family=>family.map(list=>list.slice())),lastBand=[0,0];
  function bandName(which){return (which?"AM":"FM")+(lastBand[which]+1)}
  function selectBand(which){
    if(hasEditors){
      if(tuner.band===which)lastBand[which]=cycle(lastBand[which]+1,banks[which].length);
      stations[which]=banks[which][lastBand[which]];
    }
    tuner.band=which;tuner.manual=null;
  }
  function resetBank(){
    const f=tuner.band,n=lastBand[f];
    stations[f]=banks[f][n]=memories[f][n].slice();tuner.manual=null;
  }
  if(hasEditors)stations=banks.map(family=>family[0]);
  function tunerFace(){
    const band=tuner.band, list=stations[band], f=tuner.manual??list[tuner.preset];
    const val=value=>band?String(value):hundredths(value);
    mark(78);
    label(bandName(band),209,156,61,50,24,"left",accent());
    const dial=[56,8,29,4,16,19,57,52,21,33,12];
    Array.from(val(f)).forEach((c,i)=>mark("freq-"+dial[c==="."?10:Number(c)],(band?324:272)+i*26,158));
    label(band?"kHz":"MHz",435,168,64,44,23,"left","#d8dbe0");
    if(v.library){
      if(!band&&!tuner.mono&&tuner.manual===null)blit(611,570,158);
      if(tuner.local)blit(644,510,183);
      if(!band&&tuner.af)blit(668,510,158);
      if(!band&&tuner.ti)blit(662,635,158);
    }else if(!band)label(tuner.mono?"MONO":"STEREO",510,152,118,38,18,"left",muted);
    label(tuner.manual===null?"P"+(tuner.preset+1):"MANUAL",635,152,142,38,18,"right",muted);
    if(!band&&tuner.manual===null){
      text("Sample FM",272,212,400,46,27,"left");
      text("Station information",272,262,400,46,25,"left","#b9bec8");
    }
    const buttons=[
      ["seek-left","Previous station",651,()=>seek(-1)],
      ["band0",bandName(0),0,()=>selectBand(0),!band],
      ["band1",bandName(1),0,()=>selectBand(1),!!band],
      ["seek-right","Next station",627,()=>seek(1)],
      ["tune","Tuner menu",699,()=>go("tune")]];
    buttons.forEach(([id,name,asset,fn,on],i)=>{
      const x=220+115*i,down=target(id,name,x,335,103,45,fn,true,on);
      mark(down?635:on?652:687,x,335);
      if(asset)mark(asset);
      else text(name,x,335,102,44,22);
    });
    list.forEach((v,i)=>{
      const x=i*133,active=tuner.manual===null&&i===tuner.preset;
      const edges=[0,133,266,399,532,666,800];
      const recall=(_x,_y,hold)=>{
        if(hasEditors&&hold>=70){list[i]=f;note("Saved "+val(f)+"  ·  "+bandName(band)+" preset "+(i+1))}
        tuner.preset=i;tuner.manual=null;
      };
      const box=hasEditors?[edges[i],399,edges[i+1]-edges[i],81]:[x,412,133,68];
      const on=target("preset"+i,"Preset "+(i+1)+", "+val(v),...box,recall,true,active);
      mark("radio-"+(on?234:active?199:150),x,412);
      text(val(v),i===5?668:x,414,i===5?132:133,30,27);
      mark([619,672,628,675,624,659][i]);
    });
  }
  const cabin=(...args)=>crop("cabin",...args);
  let dial="",audioFocus=0;
  function topMenu(key){
    g.drawImage(headerBackground,0,0);
    blit(target("back","Back",14,14,80,50,back)?1150:1120,14,14);
    cabin(key);
    if(key==="settings"){receiverBar();clock()}
  }
  function primary(){
    topMenu("settings");
    cabin("frame");
    rows().forEach(([name,_,fn],i)=>{
      const y=75+78*i,down=target("row"+i,name,98,y,630,78,()=>fn(1));
      cabin((down?"pressed-":"row-")+i,98,y);
      text(name,190,y,430,78,26,"left");
    });
  }
  function soundMenu(){
    topMenu("audio");
    const names=["Equalizer","Position DTA","Speaker/X'over","Sound Effect","Fader/Balance"];
    [1285,1160,1258,1249,1240].forEach((asset,i)=>{
      const x=[83,316,549,200,433][i],y=i<3?108:294,id=audioPages[i];
      const down=target(id,titles[id],x,y,168,148,()=>{audioFocus=i;go(id)},true,audioFocus===i);
      blit(down?1219:audioFocus===i?1281:1217,x,y);
      blit(asset,x,y);
      text(names[i],x+7,[202,202,188,387,387][i],154,i===2?64:50,22,"center","#dedfe2");
    });
  }
  function voiceExample(){
    if(hasEditors)dialogue("Voice command",data.messages[13035],null,"voice");
    else note("Voice command  ·  Preview only");
  }
  function dialler(){
    topMenu("phone");
    if(!available("phone"))return missing("phone");
    const linked=target("pair","Bluetooth",550,10,213,50,()=>go("bluetooth"));
    if(linked)panel(550,10,213,50,2);else blit(95,550,10);
    text("Demo phone",550,10,180,50,23);blit(53,735,16);
    blit(1074,281,148);
    text(dial,294,148,351,50,27,"left");
    const down=target("call","Call",80,148,180,150,()=>{
      if(!dial){note("Enter a number on the simulated keypad");return}
      incoming();if(callOpen()){modal.outgoing=true;modal.numberDialled=dial;answer(modal)}
    });
    cabin(down?"call-down":"call");
    Array.from("123456789*0#").forEach((item,i)=>{
      const x=281+i%3*115,y=208+64*Math.floor(i/3);
      const pressed=target("dial"+i,item,x,y,107,56,()=>dial+=item,dial.length<24);
      blit(dial.length>=24?1089:pressed?1084:1090,x,y);
      text(item==="0"?"0 /+":item,x,y,107,56,26,"center",dial.length<24?white:muted);
    });
    for(const [id,name,y,normal,pushed,fn] of [
      ["delete","Delete digit",151,1076,1079,()=>dial=dial.slice(0,-1)],
      ["recent","Recent calls",214,1086,1080,()=>listAction(true)],
      ["contacts","Phone book",278,1055,1044,()=>listAction(false)],
      ["phoneVoice","Voice command",342,1078,1046,voiceExample]
    ])blit(target(id,name,652,y-6,56,56,fn)?pushed:normal,658,y);
  }
  function graph(){
    header();
    blit(1271,25,98);
    for(let i=0;i<13;i++){
      const x=65+52*i,value=audio.levels[i],y=223-value*11;
      text(value,x,72,52,33,21);
      blit(1223,x+2,y-10);
      const adjust=(_,py)=>{audio.levels[i]=clamp(Math.round((223-py)/11),-10,10);audio.profile=-1};
      target("eq"+i,frequencies[i]+" Hz, "+value+" dB",x,112,52,223,adjust,true,undefined,adjust);
    }
    segments("preset",["Flat","Powerful","Vocal"],20,394,550,65,audio.profile,i=>{audio.profile=i;audio.levels=equalizers[i].slice()});
    text("Gain  ·  dB",577,395,205,63,24,"center",muted);
  }
  function otherRow(i,y,down,locked){
    const kind=i===5||i===6?"arrow":i===4?(prefs.v[4]?"on":"off"):"cycle";
    cabin("other-"+kind+"-"+Number(down),98,y);
    const labelText=labels[i],value=i<5?textValue(i):i===7?(locked?"In use":prefs.gain+"x"):null;
    text(labelText,116,y,321,78,25,"left",white);
    if(value)text(value,i===4?446:368,y,i===4?90:168,78,25,"right",locked?"#84888b":accent());
    if(!writable)text("RAM",624,y,83,78,22,"left",accent());
  }
    // Interaction is local to this page. Use hit records from the packed
  // 800 x 480 tables. Numeric inputs are examples, as in the native fixtures.
  let focusedBand=0,phaseInverted=true;
  function mixerPanel(){
    const view=({eq:"eq",effect:"effects",balance:audio.listen?"listening":"balance",
                 dta:audio.level?"level":"delay",xover:"crossover"})[page];
    if(!view)return false;
    const plan=v.mixer.layout[view];
    const touch=(id,key,name,fn,active,enabled=true,drag)=>{
      const [x,y,w,h]=plan.hits.find(rect=>rect[4]===id);
      return target(key,name,x,y,w,h,fn,enabled,active,drag);
    };
    const hitText=(id,value,ink=white,size)=>{
      const [labelValue,[l,t,r,b],alignment]=plan.labels[id];
      text(value??labelValue,l,t,r-l,b-t,size??(b-t<=24?18:22),alignment===12?"left":[1,5].includes(alignment)?"right":"center",ink);
    };
    const reset=()=>{
      resetEditor();
      if(page==="eq"){audio.profile=5;focusedBand=0}
      if(page==="xover")phaseInverted=false;
    };
    // The receiver's physical back key and Initialise bitmap are the
    // only shared controls across all seven secondary audio views.
    paint(0,0,800,65,gradient(0,65,"#141519","#090a0d"));
    if(!["effects","eq","crossover"].includes(view))crop("mixer",view);
    blit(touch(0,"back","Back",back)?1150:1120,14,14);
    const init=touch(1,"init","Initialize",()=>dialogue("Initialize",data.messages[12071],reset));
    blit(init?209:193,678,14);
    text(titles[page],109,15,398,46,25,"left");
    if(view==="eq"){
      blit(1271,8,67);
      const highlight=[1208,1213,1250,1255,1166,1222,1229,1226,1195,1173,1218,1292,1245];
      blit(highlight[focusedBand],48+52*focusedBand,82);
      const adjust=(i,level)=>{
        focusedBand=i;
        audio.levels[i]=clamp(level,-9,9);
        if(audio.profile<7)audio.profile=7;
      };
      for(let i=0;i<13;i++){
        const val=audio.levels[i],x=50+52*i,y=82+Math.floor((1818-202*val)/18);
        blit(1223,x,y);
        const move=(px,py)=>adjust(i,Math.round((193-py)*18/202));
        touch(i+4,"eq"+i,frequencies[i]+" Hz, "+val+" dB",move,i===focusedBand,true,move);
      }
      const gain=audio.levels[focusedBand],where=50+52*focusedBand+(focusedBand>10?-66:48);
      const slopeY=82+Math.floor((1818-202*gain)/18);
      if(focusedBand<11){
        blit(1216,where,slopeY);
        text(gain,where+3,slopeY,33,23,17,"right");
      }else{
        panel(where,slopeY,62,27,1);text(gain+" dB",where,slopeY,62,27,16);
      }
      for(const [i,delta,y,n,p,d] of [[2,1,82,1224,1286,1198],[3,-1,248,1266,1168,1154]]){
        const ok=Math.abs(gain+delta)<=9;
        const held=touch(i,delta>0?"eqUp":"eqDown",delta>0?"Increase band":"Decrease band",
                         ()=>adjust(focusedBand,gain+delta),undefined,ok);
        blit(!ok?d:held?p:n,740,y);
      }
      for(let i=0;i<10;i++){
        const [name,[l,t]]=plan.labels[i+1],chosen=i===audio.profile;
        const down=touch(i+17,"preset"+i,name,()=>{
          if(audio.profile>=7)userBanks[audio.profile-7]=audio.levels.slice();
          audio.profile=i;
          audio.levels=(i>=7?userBanks[i-7]:v.mixer.banks[i]).slice();
        },chosen);
        blit(down?1003:chosen?982:944,l,t);hitText(i+1);
      }
    }
    if(view==="effects"){
      blit(1235,24,98);blit(1235,416,98);
      blit([1174,1259,1176,1265][audio.bass],38,130);
      blit(audio.loud?1228:1261,430,130);
      for(let i=0;i<4;i++){
        const held=touch(i+2,"bass"+i,"Bass boost "+plan.labels[i][0],()=>audio.bass=i,i===audio.bass);
        blit(held?1239:i===audio.bass?1260:1225,28+88*i,396);hitText(i);
      }
      [0,1].forEach(i=>{
        const held=touch(7-i,"loud"+i,i?"Loudness on":"Loudness off",()=>audio.loud=i,i===audio.loud);
        blit(held?1152:i===audio.loud?1263:1237,420+176*i,396);
        hitText(5-i);
      });
      hitText(6);hitText(7);
    }
    if(view==="balance"||view==="listening"){
      [0,1].forEach(i=>{
        const held=touch(i+2,"listen"+i,plan.labels[i][0],()=>audio.listen=i,audio.listen===i);
        blit(held?1203:audio.listen===i?1272:1236,24,376+52*i);hitText(i);
      });
      if(view==="balance"){
        const fmt=(n,a,b)=>n?(n<0?a:b)+" "+Math.abs(n):"Center";
        hitText(2);hitText(4);hitText(3,fmt(audio.fade,"Front","Rear"));hitText(5,fmt(audio.bal,"Left","Right"));
        blit(1252,393,126);blit(1179,513+audio.bal*8,261+audio.fade*9);
        const move=(x,y)=>{
          audio.bal=clamp(Math.round((x-525)/8),-15,15);
          audio.fade=clamp(Math.round((y-274)/9),-15,15);
        };
        touch(4,"center","Fader and balance grid, press centre to reset",move,undefined,true,move);
        for(const [i,name,n,p,x,y,key,d] of [
            [5,"front",950,954,486,77,"fade",-1],[6,"rear",932,978,486,428,"fade",1],
            [7,"left",941,934,297,253,"bal",-1],[8,"right",1001,943,674,253,"bal",1]]){
          const down=touch(i,name,name,()=>audio[key]+=d,undefined,Math.abs(audio[key]+d)<=15);
          blit(down?p:n,x,y);
        }
      }else{
        blit(1232,393,126);
        const names=["Middle","Front Left","Front Right","Front All"];
        hitText(2,names[audio.seat]);
        [[516,263,12],[457,212,9],[575,212,10],[516,212,11]].forEach(([x,y,k],i)=>{
          touch(k,"seat"+i,names[i],()=>audio.seat=i,audio.seat===i);
          if(audio.seat===i)blit(1205,x,y);
        });
      }
    }
    if(view==="level"||view==="delay"){
      const arr=audio.level?audio.gains:audio.distances;
      [0,1].forEach(i=>{
        const down=touch(i+2,"delay"+i,plan.labels[i][0],()=>audio.level=i,audio.level===i);
        blit(down?1192:audio.level===i?1199:1169,604,365+i*52);hitText(i);
      });
      const marks=[[267,132],[510,132],[267,252],[510,252],[367,359]];
      let focus=-1;
      for(let i=0;i<5;i++){
        const k=2+i*(audio.level?2:3),name=plan.labels[k+(audio.level?1:2)][0];
        if(audio.level){hitText(k,arr[i]);hitText(k+1)}
        else{
          const sample=Number(plan.labels[k][0]),dist=Number(plan.labels[k+1][0]);
          hitText(k,Math.max(0,sample+(arr[i]-dist)/34.3).toFixed(2));hitText(k+1,arr[i]);hitText(k+2);
        }
        [0,1].forEach(j=>{
          const change=j?1:-1,min=audio.level?-12:0,max=audio.level?6:450;
          const held=touch(4+i*2+j,"speaker"+i+(j?"+":"-"),(j?"Increase ":"Decrease ")+name,
              ()=>arr[i]=clamp(arr[i]+change,min,max),undefined,arr[i]+change>=min&&arr[i]+change<=max);
          if(held)focus=i;
          const entry=plan.assets.filter(a=>a[0]===(j?629:615))[i];
          blit(held?(j?633:667):entry[0],entry[1],entry[2]);
        });
      }
      marks.forEach(([x,y],i)=>blit((focus===i?[1200,1257,1200,1257,1201]:[1189,1238,1189,1238,1171])[i],x,y));
    }
    if(view==="crossover"){
      const group=audio.speaker,fields=audio.filters[group];
      // Plot the recorded three native traces. Editing the sample repositions
      // the factory curve bitmaps within the same plot clipping rectangle.
      blit(1220,253,77);
      g.save();g.beginPath();g.rect(285,86,482,176);g.clip();
      audio.filters.forEach(([on,slope,hz,level],i)=>{
        const asset=[[1212,1270,1274,1277],[1268,1211,1162,1155],[1290,1227,1153,1191]][i][slope];
        if(on)blit(asset,[345,347,-57][i]+(hz-[2,4,5][i])*16,[174,150,162][i]-(level-[3,5,4][i])*12);
        else blit([1287,1170,1157][i],285,137);
      });
      g.restore();
      blit([1231,1280,1253][group],285,86);
      if(group===2){
        const pressed=touch(13,"phase","Subwoofer phase",()=>phaseInverted=!phaseInverted,phaseInverted);
        blit(phaseInverted!==pressed?1215:1197,519,18);
      }
      blit(1283,16,77);
      [86,235,384].forEach((y,i)=>{
        const active=touch(i+2,"group"+i,["Front Speaker","Rear Speaker","Subwoofer"][i],()=>audio.speaker=i,group===i);
          blit(active?1204:group===i?1165:1206,8,y);blit([1243,1184,1256][i],12,y+2);
      });
      hitText(0);
      [1,0].forEach((on,i)=>{
        const down=touch(i+5,"filter0"+(i?"+":"-"),on?"On":"Off",()=>fields[0]=on,fields[0]===on);
        blit(down?1214:fields[0]===on?1178:1172,269,321+106*i);hitText(i+1);
      });
      [1,2,3].forEach(i=>{
        const col=269+i*135,options=i===2?cutoffs:filterList[i];
        hitText(2*i+1,i===2?"Frequency":undefined);
        blit(1251,col,371);hitText(2*i+2,options[fields[i]],fields[0]?white:muted,19);
        [0,1].forEach(j=>{
          const delta=j?-1:1,enabled=!!fields[0];
          const down=touch(7+2*(i-1)+j,"filter"+i+(j?"-":"+"),(j?"Decrease ":"Increase ")+plan.labels[2*i+1][0],
            ()=>fields[i]=cycle(fields[i]+delta,options.length),undefined,enabled);
          g.save();if(!enabled)g.globalAlpha=.35;
          blit((j?[932,978]:[950,954])[+down],col,321+106*j);g.restore();
        });
      });
    }
    return true;
  }
  const userBanks=v.mixer?v.mixer.banks.slice(7).map(bank=>bank.slice()):[];
  const cutoffs=[20,25,30,40,50,60,80,100,120,150,180,220,250].map(n=>n+"Hz");
  if(v.mixer){
    audio.profile=5;audio.levels=v.mixer.banks[5].slice();
    audio.distances=[33,112,145,221,168];audio.gains=[-3,-2,-1,1,2];
    audio.filters=[[1,3,2,3],[1,2,4,5],[1,3,5,4]];
  }
  return {otherRow,sampleScenes,hasEditors,resetBank,securityItem,dateValue,clearExample,selectMusic(){chooseTab("music")},videoList:()=>fileType==="movies"&&source==="usb",frame:()=>cabin("frame"),draw(){
    if(secondary())return true;
    if(v.cabin){
      if(page==="settings"){primary();return true}
      if(page==="sound"){soundMenu();return true}
      if(page==="phone"){dialler();return true}
    }
    if(v.library&&page==="files"){library();return true}
    if(v.library&&page==="movie"){movie();return true}
    if(v.mixer&&mixerPanel())return true;
    if(v.trim&&page==="eq"){graph();return true}
    if(v.media&&["bt","usb","radio"].includes(page)){
      sourceHeader();
      if(page==="radio")tunerFace();else player();
      return true;
    }
    return false;
  }};
})();
// Isolated preview only. No phone, Bluetooth, serial or vehicle interface.
const elm=(()=>{
  const selector=$("elm");
  const decoders=[[12,"RPM","RPM",0,0],
    [13,"SPEED","km/h",0,0],
    [5,"COOLANT","\u00b0C",0,0],
    [15,"INTAKE AIR","\u00b0C",0,0],
    [92,"OIL TEMP","\u00b0C",0,0],
    [4,"ENGINE LOAD","%",0,0],
    [6,"ST TRIM B1","%",1,1],
    [16,"MAF","g/s",1,0],
    [11,"MAP","kPa",0,0],
    [17,"THROTTLE","%",0,0],
    [14,"TIMING ADV.","\u00b0",1,0],
    [66,"ECU VOLTAGE","V",1,0],
    [70,"AMBIENT AIR","\u00b0C",0,0],
    [47,"FUEL LEVEL","%",0,0],
    [7,"LT TRIM B1","%",1,1],
    [8,"ST TRIM B2","%",1,1],
    [9,"LT TRIM B2","%",1,1],
    [31,"RUN TIME","s",0,0],
    [51,"BAROMETER","kPa",0,0],
    [10,"FUEL PRESS.","kPa",0,0],
    [94,"FUEL RATE","L/h",1,0],
    [34,"RAIL REL.","kPa",1,0],
    [35,"RAIL GAUGE","kPa",0,0],
    [89,"RAIL ABS.","kPa",0,0],
    [67,"ABS. LOAD","%",0,0],
    [68,"TARGET EQ.","\u03bb",2,0],
    [69,"REL. THROTTLE","%",0,0],
    [71,"THROTTLE B","%",0,0],
    [72,"THROTTLE C","%",0,0],
    [73,"PEDAL D","%",0,0],
    [74,"PEDAL E","%",0,0],
    [75,"PEDAL F","%",0,0],
    [76,"THROTTLE CMD","%",0,0],
    [90,"REL. PEDAL","%",0,0],
    [44,"EGR CMD","%",0,0],
    [45,"EGR ERROR","%",1,1],
    [46,"EVAP PURGE","%",0,0],
    [50,"EVAP PRESS.","Pa",0,0],
    [84,"EVAP PRESS.","Pa",0,0],
    [82,"ETHANOL","%",0,0],
    [60,"CAT B1 S1","\u00b0C",1,0],
    [61,"CAT B2 S1","\u00b0C",1,0],
    [62,"CAT B1 S2","\u00b0C",1,0],
    [63,"CAT B2 S2","\u00b0C",1,0],
    [93,"INJ. TIMING","\u00b0",1,0],
    [97,"DEMAND","%",0,0],
    [98,"TORQUE","%",0,0],
    [99,"REF. TORQUE","Nm",0,0],
    [91,"HYBRID LIFE","%",0,0],
    [33,"MIL DISTANCE","km",0,0],
    [77,"MIL TIME","min",0,0],
    [1,"DTC COUNT","",0,0],
    [48,"WARM-UPS","",0,0],
    [49,"SINCE CLEAR","km",0,0],
    [78,"SINCE CLEAR","min",0,0],
    [20,"O2 SENSOR 1","mV",0,0],
    [21,"O2 SENSOR 2","mV",0,0],
    [22,"O2 SENSOR 3","mV",0,0],
    [23,"O2 SENSOR 4","mV",0,0],
    [24,"O2 SENSOR 5","mV",0,0],
    [25,"O2 SENSOR 6","mV",0,0],
    [26,"O2 SENSOR 7","mV",0,0],
    [27,"O2 SENSOR 8","mV",0,0],
    [36,"O2 1 EQ. V","\u03bb",2,0],
    [37,"O2 2 EQ. V","\u03bb",2,0],
    [38,"O2 3 EQ. V","\u03bb",2,0],
    [39,"O2 4 EQ. V","\u03bb",2,0],
    [40,"O2 5 EQ. V","\u03bb",2,0],
    [41,"O2 6 EQ. V","\u03bb",2,0],
    [42,"O2 7 EQ. V","\u03bb",2,0],
    [43,"O2 8 EQ. V","\u03bb",2,0],
    [52,"O2 1 EQ. I","\u03bb",2,0],
    [53,"O2 2 EQ. I","\u03bb",2,0],
    [54,"O2 3 EQ. I","\u03bb",2,0],
    [55,"O2 4 EQ. I","\u03bb",2,0],
    [56,"O2 5 EQ. I","\u03bb",2,0],
    [57,"O2 6 EQ. I","\u03bb",2,0],
    [58,"O2 7 EQ. I","\u03bb",2,0],
    [59,"O2 8 EQ. I","\u03bb",2,0]];
  // Each fixture represents a set of successful PID responses. Missing
  // fields are absent, not inferred from an assumed make or model.
  const cruise={0x0c:3450,0x0d:84,0x05:89,0x0f:34,0x04:42,0x06:1.5,0x10:37.6,
    0x0b:54,0x11:26,0x0e:31.5,0x42:14.2,0x07:-2.3,0x08:0.8,0x09:-1.6};
  const samples={
    drive:cruise,
    idle:{0x0c:790,0x0d:0,0x05:88,0x0f:37,0x04:17,0x06:-0.8,0x10:4.8,
      0x0b:32,0x11:14,0x0e:11.5,0x42:13.9,0x07:-1.6,0x08:0,0x09:-0.8},
    high:{0x0c:6850,0x0d:118,0x05:93,0x0f:31,0x04:97,0x06:0,0x10:182.7,
      0x0b:98,0x11:91,0x0e:24,0x42:14.1,0x07:-2.3,0x08:0.8,0x09:-1.6},
    rich:{...cruise,0x5c:96,0x2f:64,0x46:24,0x33:101,0x3c:441.5},
    sparse:{0x0c:825,0x0d:0,0x05:82,0x10:4.2,0x11:12},
    off:{0x0c:0,0x0d:0,0x05:75,0x0f:32,0x10:0,0x0b:101,0x11:12,0x42:12.5},
    missing:{}
  };
  const codes=[
    ["P0101","MAF reading outside expected range","Stored"],
    ["P0113","Intake temperature signal high","Stored"],
    ["P0171","Lean mixture on bank 1","Stored"],
    ["P0300","Misfires across cylinders","Stored"],
    ["P0302","Misfire on cylinder 2","Pending"],
    ["P0133","Slow front O₂ response on bank 1","Pending"],
    ["P0420","Low catalyst efficiency on bank 1","Pending"],
    ["P0455","Large leak in the EVAP system","Pending"]
  ];
  let mode="drive", from=null, begin=0, finished=true, cleared=false, showOil=false;
  let sheet=0,first=0;
  const pageSize=4;
  const dashboard=()=>page==="obd"||page==="obdCodes";
  const saved=()=>mode!=="none";
  const connected=()=>saved()&&mode!=="lost";
  const moving=()=>!finished&&dashboard()&&!displayOff&&!modal;
  const canClear=()=>mode==="off"&&finished&&!cleared;
  function current(){
    const dest=samples[mode]||samples.missing;
    if(finished)return dest;
    const f=clamp((performance.now()-begin)/550,0,1);
    if(f>=1){finished=true;return dest}
    const t=f*f*(3-2*f),frame={};
    for(const [pid,,,places] of decoders){
      if(!(pid in dest))continue;
      const v=dest[pid],scale=10**places;
      frame[pid]=pid in from?Math.round((from[pid]+(v-from[pid])*t)*scale)/scale:v;
    }
    return frame;
  }
  const dual=d=>0x0f in d&&0x5c in d;
  function fields(d){
    return decoders.filter(([pid])=>pid!==12&&pid!==13&&pid in d&&
      !(dual(d)&&pid===(showOil?0x0f:0x5c)));
  }
  const pages=()=>Math.max(1,Math.ceil(fields(samples[mode]||{}).length/4));
  function select(next){
    if(!["lost","none"].includes(next)&&!Object.hasOwn(samples,next))return;
    cancelPress();
    if(modal?.kind==="obd")dismiss();
    from=current();begin=performance.now();
    const prior=mode;
    mode=selector.value=next;
    if(next==="missing")first=0;
    sheet=Math.min(sheet,pages()-1);
    finished=next===prior||!connected()||next==="missing"||!(12 in from)||
      matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(!connected()){
      showOil=false;
      first=0;
      if(page==="obdCodes")back();
      history=history.filter(([id])=>id!=="obdCodes");
    }else if(bluetooth){
      switchBluetooth(false);
    }
    flashUntil=0;
  }
  selector.onchange=()=>{select(selector.value);render()};
  function detach(){if(connected())select("lost")}
  function openCodes(){if(connected()){first=0;go("obdCodes")}}
  function settings(){
    button("obdSetup","OBD",350,7,130,54,()=>{
      if(bluetooth){note("Disconnect the phone first");return}
      if(connected()){detach();return}
      const known=saved();
      dialogue("OBD",known?"Forget the saved sample ELM327?":"Verify and save the sample ELM327?",
        ()=>select(known?"none":"lost"),"obd");
    },true,true,22);
  }
  function toggle(){
    if(!saved()){go("bluetooth");return}
    if(connected()){detach();return}
    if(bluetooth){note("Disconnect the phone first");return}
    select("idle");
  }
  function apps(pad){
    const ids=["obd","timer","fuel","sound","system"];
    ids.forEach((key,i)=>{
      const x=[25,280,536,25,408][i],y=i<3?86:249,w=i<3?239:367;
      const down=target(key,titles[key],x,y,w,149,()=>go(key));
      g.drawImage(nativePanel(w,149,down?2:0,key,[],x,y),x-pad,y-pad);
    });
  }
  function description(){
    if(!saved())return "No adapter saved  ·  Set up opens Bluetooth. Tap OBD to save a simulated adapter.";
    if(!connected())return bluetooth?"Disconnect the simulated phone before connecting to OBD":"ELM327 saved  ·  Connect to resume sample readings";
    if(mode==="missing")return "No sample data  ·  Readings and codes unavailable";
    if(page==="obdCodes"&&!cleared)return "Sample codes  ·  Swipe up or down, use the arrows or scroll the list";
    if(cleared)return "Sample codes cleared  ·  No command sent";
    if(canClear())return "Engine off  ·  Clear codes opens a simulated confirmation";
    const d=samples[mode]||{};
    const n=fields(d).length;
    if(dual(d)&&!sheet)return "Simulated readings  ·  Tap "+(showOil?"Oil temp":"Intake air")+" to swap temperatures";
    return "Simulated ECU  ·  "+n+" readings beside the dial  ·  Only responding sensors appear";
  }
  const rad=Math.PI/180, angle=rpm=>(155+clamp(rpm,0,8000)*0.025)*rad;
  function arc(radius,start,end,width,colour){
    g.beginPath();g.arc(0,0,radius,start,end);g.strokeStyle=colour;g.lineWidth=width;g.stroke();
  }
  function disk(radius,colour){
    g.beginPath();g.arc(0,0,radius,0,2*Math.PI);g.fillStyle=colour;g.fill();
  }
  function gradientRing(stops,r){
    const light=g.createRadialGradient(0,0,0,0,0,r);
    for(const [p,c] of stops)light.addColorStop(p,c);
    return light;
  }
  function tach(rpm){
    // White inner scale, red perimeter and amber-core needle from the 3.0R cluster.
    g.save();g.translate(191,240);g.scale(1,1.034);
    const start=angle(0),end=angle(8000),warm="#fff5e7",red="#ff2043";
    disk(150,gradientRing([[0,"#17161e"],[.67,"#11131b"],[.90,"#171822"],[1,"#040407"]],150));
    g.shadowColor="#ff002f";g.shadowBlur=9;
    arc(147,0,2*Math.PI,3,"#bc092d");
    g.shadowBlur=0;
    arc(147,0,2*Math.PI,1.5,red);
    arc(151,0,2*Math.PI,1,"#532031");
    arc(137,start-.025,end+.025,1.3,"#fce9dd");
    arc(120,start-.02,end+.02,1,"#857e80");
    arc(140,angle(6800),end+.026,6,"#eb1436");
    text("6,800",65,10,62,19,16,"center","#ff6475","Bahnschrift",600);
    for(let i=0;i<=40;i++){
      const a=angle(i*200),big=i%5===0;
      g.save();g.rotate(a);
      paint(big?118:126,-(big?2:1),big?18:9,big?4:2,i>=34?red:warm);
      g.restore();
      if(big){
        const x=Math.cos(a)*99,y=Math.sin(a)*99;
        text(i/5,x-15,y-16,30,32,28,"center",i>=35?"#ff4053":warm,"Bahnschrift",600);
      }
    }
    text("×1000 r/min",-47,-66,126,22,16,"center","#c7c6cc");
    if(rpm!==null){
      g.save();g.rotate(angle(rpm));
      g.shadowColor="#fe1324";g.shadowBlur=12;
      g.beginPath();g.moveTo(-21,-4.5);g.lineTo(134,-1.4);
      g.lineTo(134,1.4);g.lineTo(-21,4.5);g.closePath();
      g.fillStyle="#ff2531";g.fill();
      g.shadowBlur=3;
      g.beginPath();g.moveTo(5,-1.9);g.lineTo(133,-.5);g.lineTo(133,.65);
      g.lineTo(5,1.9);g.closePath();g.fillStyle="#ffb044";g.fill();
      g.restore();
    }
    disk(17,"#490a1c");
    disk(15,gradientRing([[0,"#353037"],[.68,"#1e1a22"],[1,"#06070b"]],15));
    arc(14,3.4,5.7,1.4,"#8e3547");
    if(rpm!==null)digits(String(rpm),-64,34,128,48,rpm>=6800?"#ff4053":white);
    else text("—",-60,34,120,48,34,"center",muted);
    text("RPM",-52,87,104,23,18,"center",muted,"Bahnschrift",600);
    g.restore();
  }
  function value(v,unit,cx,y,height,precision=0,signed=false){
    if(v===null){text("—",cx-64,y,128,height,36,"center",muted);return}
    const raw=Math.abs(v).toFixed(precision);
    const units=Array.from(raw).reduce((a,c)=>a+(c==="."?14:26),0);
    const unitWidth={"km/h":52,"%":21,"°C":31,"g/s":30,"kPa":40,"°":13,"V":17}[unit]??(unit.length*15);
    const sign=v<0||(signed&&v>0)?22:0;
    const h=Math.min(height,Math.floor(((unit==="km/h"?103:173)-unitWidth-sign-9)*48/units));
    const w=Math.floor(units*h/48);
    const x=Math.round(cx-(w+unitWidth+9+sign)/2);
    if(sign)text(v>0?"+":"−",x-2,y,22,height,28,"center",white);
    digits(raw,x+sign,y+height-h,w+1,h,white);
    text(unit,x+sign+w+9,unit==="°"?y:y+height-32,unitWidth+4,32,22,"left",muted);
  }
  function flip(by){sheet=cycle(sheet+by,pages())}
  function scroll(by){first=clamp(first+by,0,mode==="missing"||cleared?0:codes.length-pageSize)}
  function swipe(x,y,dx,dy){
    if(page==="obdCodes"&&x>=18&&x<782&&y>=125&&y<385&&Math.abs(dy)>=20&&Math.abs(dy)>Math.abs(dx)){
      scroll(-Math.sign(dy)*Math.max(1,Math.round(Math.abs(dy)/64)));
      return true;
    }
    if(page==="obd"&&y>=68&&y<380&&Math.abs(dx)>=58&&Math.abs(dx)>Math.abs(dy)*1.5){
      flip(dx<0?1:-1);
      return true;
    }
    return false;
  }
  function clearButton(x,y,w,h){
    button("obdClear",cleared?"Cleared":"Clear codes",x,y,w,h,()=>{
      if(canClear())dialogue("OBD","Clear the sample codes? No command will be sent.",
        ()=>{if(canClear()){cleared=true;first=0}},"obd");
    },false,canClear(),22);
  }
  function arrow(id,down,y,enabled){
    const held=target(id,down?"Scroll down":"Scroll up",704,y,78,78,()=>scroll(down?1:-1),enabled);
    panel(704,y,78,78,!enabled?3:held?2:0);
    const d=down?1:-1;
    g.save();g.beginPath();g.moveTo(730,y+39-d*6);
    g.lineTo(743,y+39+d*6);g.lineTo(756,y+39-d*6);
    g.lineJoin=g.lineCap="round";g.lineWidth=3;g.strokeStyle=enabled?white:"#666a72";g.stroke();g.restore();
  }
  function list(){
    const available=mode!=="missing",count=available&&!cleared?codes.length:0;
    const range=count?(first+1)+"–"+(first+pageSize)+" of "+count:available?"0 codes":"No response";
    if(!modal)screen.setAttribute("aria-description","Simulated codes. "+range+
      (count?". "+codes.slice(first,first+pageSize).map(row=>row.join(" ")).join(". "):""));
    text("DEMO",404,13,74,40,16,"center",muted,"Bahnschrift",600);
    text("Diagnostic trouble codes",26,77,460,44,24,"left",white);
    text(range,522,77,254,44,22,"right",muted);
    panel(18,125,671,260,4);
    if(count){
      for(let n=0;n<pageSize;n++){
        const [code,name,type]=codes[n+first],y=127+n*64;
        if(n)paint(34,y,639,1,"#37393f");
        text(code,37,y,91,64,24,"left",white,"Bahnschrift",600);
        text(name,147,y,402,64,22,"left",white);
        text(type,553,y,115,64,20,"right",type==="Pending"?"#ffc571":muted);
      }
    }else{
      text(available?"No sample codes":"Codes unavailable",34,205,640,54,29);
      text(available?"Sample list cleared.":"No reply from the simulated adapter.",34,260,640,40,22,"center",muted);
    }
    arrow("obdUp",false,125,first>0);
    arrow("obdDown",true,307,first+pageSize<count);
    paint(740,214,6,82,"#35373d");
    if(count)paint(740,214+Math.round(first*82/count),6,Math.round(82*pageSize/count),accent());
    clearButton(18,397,174,63);
    if(count&&!canClear())text("Engine off to clear",210,397,311,63,21,"left",muted);
    button("obdDone","Back",593,397,189,63,back,true,true,23);
  }
  function draw(){
    const data=current(),rpm=data[12]??null,speed=data[13]??null;
    if(page==="obdCodes")return list();
    const count=pages(),oilActive=dual(data)&&showOil;
    sheet=clamp(sheet,0,count-1);
    const readings=fields(data).slice(4*sheet,4*sheet+4);
    if(readings.length)text((sheet+1)+" / "+count,335,11,65,44,22,"center",muted);
    const status=!saved()?"Set up":!connected()?"Offline":mode==="missing"?"No data":"Live";
    text(status,402,12,86,42,19,"center",status==="Live"?"#71e2b3":muted);
    tach(rpm);
    text("DEMO",16,81,62,21,15,"center",muted,"Bahnschrift",600);
    button("obdLink",connected()?"Disconnect":saved()?"Connect":"Set up",18,397,140,63,toggle,!connected(),true,20);
    if(speed!==null){
      panel(168,397,111,63,4);
      value(speed,"km/h",223,411,35);
    }
    if(!readings.length){
      panel(376,88,406,296,4);
      const main=!saved()?"No adapter saved":!connected()?"ELM327 saved":"No ECU response";
      const hint=!saved()?"Tap Set up to open Bluetooth.":!connected()?(bluetooth?"Disconnect the phone first.":"Tap Connect to start."):"Check ignition and try again.";
      text(main,389,172,380,56,28,"center",white);
      text(hint,389,231,380,44,21,"center",muted);
    }
    if(!modal){
      const words=readings.map(([pid,name,unit])=>name+" "+data[pid]+" "+unit);
      const drive=rpm===null?"RPM and speed unavailable":rpm+" RPM, "+speed+" km/h";
      screen.setAttribute("aria-description","Simulated page "+(sheet+1)+" of "+count+". "+(connected()?"":description()+". ")+drive+". "+words.join(". "));
    }
    readings.forEach(([pid,name,unit,precision,signed],i)=>{
      const reading=data[pid];
      const x=i%2?585:376,y=i<2?88:242;
      const switchable=dual(data)&&(pid===0x0f||pid===0x5c);
      const down=switchable&&target("obdTemp",oilActive?"Show intake air temperature":"Show oil temperature",
        x,y,197,142,()=>{showOil=!showOil});
      panel(x,y,197,142,down?2:4);
      text(name,x+7,y+15,183,32,21,"center",muted);
      value(reading,unit,x+98,y+62,51,precision,signed);
      if(switchable){
        for(let n=0;n<2;n++){
          g.beginPath();g.arc(x+92.5+n*12,y+128,2.5,0,2*Math.PI);
          g.fillStyle=n===Number(oilActive)?accent():"#5a5c64";g.fill();
        }
      }
    });
    button("obdRead","Read codes",289,397,144,63,openCodes,false,connected(),22);
    clearButton(443,397,147,63);
    button("obdBack","Back",600,397,86,63,()=>{if(sheet)flip(-1);else back()},false,true,22);
    button("obdNext","Next",696,397,86,63,()=>flip(1),true,count>1,22);
  }
  return {apps,connected,detach,select,draw,description,moving,flip,scroll,swipe,settings,openCodes};
})();
function drawPage(){
  paint(0,0,800,480,"#050609");
  if(page==="warning")return warning();
  if(page==="aa")return projected();
  if(page==="night")return night();
  if(page==="av"){
    paint(0,0,800,480,"#000");text("No Signal!",100,180,600,120,36);
    target("back","Return",0,0,800,480,back);return;
  }
  blit("paper"+wallpaper(),0,0);
  if(page==="movie"&&!available("usb"))return missing("usb");
  if(face&&liberty()&&face.draw())return;
  if(listPages.includes(page))return settings();
  header();
  if(isLaunch())return tiles();
  if(isUtility())paint(0,68,800,412,base);
  if(page==="obd"||page==="obdCodes")return elm.draw();
  if(page==="timer")return stopwatch();
  if(page==="fuel")return fuelView();
  if(page==="receiving")return receiving();
  if(page==="radio")return radio();
  if(page==="usb"||page==="bt")return media(page);
  if(page==="phone")return phone();
  if(page==="files")return files();
  if(page==="wheel")return steering();
  if(page==="sound")return sound();
  if(page==="eq")return eq();
  if(page==="effect")return effect();
  if(page==="balance")return balance();
  if(page==="dta")return delay();
  if(page==="xover")return crossover();
  throw Error("Unmapped receiver page "+page);
}
function sync(){
  screen.dataset.page=page;
  screen.dataset.display=displayOff?"off":"on";
  screen.dataset.modal=modal?.kind||"";
  screen.setAttribute("aria-label",displayOff?"Display off, tap to wake":modal?modal.title+" · "+modal.message:title()+" touchscreen");
  screen.style.filter=prefs.dimmer?"brightness("+(prefs.dimmer===1?.61:.83)+")":"";
  $("bluetooth").setAttribute("aria-pressed",String(bluetooth));
  $("port").value=port;
  $("profile").value=profile;
  document.documentElement.style.setProperty("--accent",accent());
  status(describe());
}
function render(){
  if(!ready)return;
  screen.removeAttribute("aria-description");
  targets=[];
  if(displayOff&&!modal){
    paint(0,0,800,480,"#000");
    target("wakeDisplay","Wake display",0,0,800,480,wakeDisplay);
  }else{
    if(!callOpen())drawPage();
    if(volumeUntil>now())overlay();
    if(modal)popup();
  }
  targetsToDOM();sync();
}
function point(e){
  const rect=screen.getBoundingClientRect();
  return [(e.clientX-rect.x)*800/rect.width,(e.clientY-rect.y)*480/rect.height];
}
const inside=(t,x,y)=>t&&x>=t.x&&x<t.x+t.w&&y>=t.y&&y<t.y+t.h;
const hit=(x,y)=>targets.findLast(t=>inside(t,x,y));
screen.addEventListener("pointerdown",e=>{
  if(!ready||e.button!==0)return;
  if(!e.isPrimary||finger){cancel();return}
  if(document.activeElement.tagName==="SELECT")document.activeElement.blur();
  e.preventDefault();screen.setPointerCapture(e.pointerId);
  const [x,y]=point(e),t=hit(x,y);
  finger={id:e.pointerId,x,y,t,deviceGeneration,cancelled:false,start:now()};
  pressed=t?.enabled?t.key:"";
  if(t?.enabled&&t.drag){slider=t;t.drag(x,y)}
  render();
});
screen.addEventListener("pointermove",e=>{
  if(!finger||finger.id!==e.pointerId)return;
  const [x,y]=point(e);
  if(slider){slider.drag(x,y);render();return}
  if(!inside({x:0,y:0,w:800,h:480},x,y)){cancel();return}
  if(!finger.cancelled&&(!inside(finger.t,x,y)||Math.max(Math.abs(x-finger.x),Math.abs(y-finger.y))>18)){
    finger.cancelled=true;pressed="";render();
  }
});
screen.addEventListener("pointerup",e=>{
  if(!finger||finger.id!==e.pointerId)return;
  e.preventDefault();
  const [x,y]=point(e),{x:x0,y:y0,t,cancelled,deviceGeneration:gen,start}=finger,dx=x-x0,dy=y-y0;
  cancelPress();
  if(displayOff){
    if(t?.key==="wakeDisplay"&&!cancelled&&gen===deviceGeneration&&inside(t,x,y))wakeDisplay();
    return render();
  }
  if(["quickBT","quickAudio","quickResume"].includes(t?.key)&&now()-start>=100)return render();
  if(gen!==deviceGeneration||!inside({x:0,y:0,w:800,h:480},x,y))return render();
  if(!modal&&elm.swipe(x0,y0,dx,dy))return render();
  if(!modal&&isLaunch()&&liberty()&&y0>=68&&y0<416&&Math.abs(dx)>=72&&Math.abs(dx)>=1.5*Math.abs(dy))
    root(dx<0?"apps":"home");
  else if(!modal&&page==="timer"&&x0>=474&&y0>=88&&Math.abs(dy)>=24&&Math.abs(dy)>Math.abs(dx))
    scrollLaps(-Math.sign(dy)*Math.round(Math.abs(dy)/44));
  else if(t?.enabled&&t.drag)(t.commit??t.drag)(x,y);
  else if(!modal&&listPages.includes(page)&&Math.abs(dy)>=42&&Math.abs(dy)>Math.abs(dx))pageRows(-Math.sign(dy));
  else if(t?.enabled&&!cancelled&&Math.max(Math.abs(dx),Math.abs(dy))<=18&&hit(x,y)?.key===t.key)t.fn(x,y,now()-start);
  render();
});
function cancel(){if(finger){cancelPress();render()}}
screen.addEventListener("pointercancel",cancel);
screen.addEventListener("lostpointercapture",cancel);
window.addEventListener("blur",cancel);
document.addEventListener("visibilitychange",cancel);
glass.addEventListener("click",e=>{
  if(e.detail!==0)return;
  const t=targets.find(t=>t.key===e.target.dataset.action);
  if(t?.enabled){t.fn(t.x+t.w/2,t.y+t.h/2);render()}
});
screen.addEventListener("wheel",e=>{
  if(displayOff||modal||!e.deltaY)return;
  if(page==="obdCodes")elm.scroll(Math.sign(e.deltaY));
  else if(page==="timer")scrollLaps(Math.sign(e.deltaY));
  else if(listPages.includes(page)&&rows().length>5)pageRows(Math.sign(e.deltaY));
  else return;
  e.preventDefault();render();
},{passive:false});
for(const key of document.querySelectorAll("[data-key]")){
  let timer=0,held=false;
  key.onclick=e=>{
    if(held&&e.detail!==0){held=false;return}
    physical(key.dataset.key);
  };
  if(key.dataset.key==="mute"&&data.meta.v5?.displayOff){
    key.title="Tap to mute or hold for Display Off";
    const stop=()=>{clearTimeout(timer);timer=0};
    key.addEventListener("pointerdown",e=>{
      if(!e.isPrimary||e.button!==0)return;
      stop();held=false;
      if(!displayOff)timer=setTimeout(()=>{held=true;displaySleep();render()},1000);
    });
    for(const name of ["pointerup","pointercancel","pointerleave"])key.addEventListener(name,stop);
    key.addEventListener("contextmenu",e=>e.preventDefault());
    window.addEventListener("blur",stop);
    document.addEventListener("visibilitychange",stop);
  }
}
$("dashboard").onclick=()=>{if(!elm.connected())elm.select("drive");jump("obd")};
$("port").onchange=e=>{setPort(e.target.value);render()};
$("profile").onchange=e=>{profile=e.target.value;switchBluetooth(true);render()};
$("bluetooth").onclick=()=>{switchBluetooth(!bluetooth);render()};
$("expand").onclick=fullscreen;
$("leave").onclick=fullscreen;
$("restart").onclick=()=>{resetSession();render()};
$("defaults").onclick=()=>{closeSession();root();prefs=defaults();clockUntouched=true;save();watch=emptyWatch();draft=null;distance=2500;field=0;render()};
const samples={
  incoming:["Incoming call",incoming],
  load:["Loading",()=>dialogue("Loading",data.messages[8001],null,"loading",350)],
  connect:["BT connecting",()=>dialogue("Bluetooth",data.messages[12064],null,"progress",350)],
  pairing:["Pairing error",()=>dialogue("Bluetooth",data.messages[12048],null,"warning")],
  usbError:["Media error",()=>dialogue("USB",data.messages[3027],null,"warning")],
  upgrade:["Upgrade prompt",()=>dialogue("Software upgrade",data.messages[7013]+" "+data.messages[7009],()=>note("Preview only  ·  No upgrade performed"),"warning")],
  exitUpdate:["Exit update mode",exitUpdate],
  parking:["Parking OFF",()=>dialogue("Parking",data.messages[12074],null,"notice",350)],
  blocked:["Parking restriction",()=>dialogue("Video",data.messages[12139],null,"warning")],
  reset:["Confirmation",()=>dialogue("System Reset",data.messages[12066],()=>note("Preview only  ·  No reset performed"))],
  volume:["Volume",()=>{mute=false;volumeUntil=now()+400}],
  mute:["Mute",()=>{mute=true;volumeUntil=now()+400}],
  offline:["BT disconnected",()=>{root();switchBluetooth(false);go("bt")}],
  usbEmpty:["USB disconnected",()=>{root();setPort("none");go("usb")}]
};
if(data.meta.v5?.displayOff)samples.displayOff=["Display Off",displaySleep];
if(face)face.sampleScenes(samples);
if(data.meta.v5?.resume)samples.nowPlaying=["Now Playing",()=>{
  setTheme(1);closeSession();profile="both";switchBluetooth(true);launch("bt");root();
}];
const sections=[
  ["Launcher",["home","apps","obd","obdCodes","timer","fuel","night",...(data.meta.v5?.resume?["nowPlaying"]:[])]],
  ["Sources",["radio","tune","usb","files","av","phone","bt","aa"]],
  ["Settings",["settings","system",...(face?.hasEditors?["calendar"]:[]),"bluetooth","devices","screen","info","other","security","wheel"]],
  ["Audio",["sound",...audioPages]],
  ["Warnings and overlays",["warning","receiving",...Object.keys(samples).filter(k=>k!=="nowPlaying")]]
];
function jump(id){
  if(id==="obdCodes"){jump("obd");elm.openCodes();render();return}
  const extra={contact:"contactsList",phoneBook:"contactsList",historyList:"recentCalls",logos:"logoFiles"};
  if(Object.hasOwn(extra,id)){
    if(!Object.hasOwn(samples,extra[id]))return;
    id=extra[id];
  }
  if(id==="calendar"){
    if(!face?.hasEditors)return;
    setTheme(1);
  }
  if(id==="movie"&&!samples.movieControls)return;
  if(id==="movie")id="movieControls";
  if(!Object.hasOwn(titles,id)&&!Object.hasOwn(samples,id))return;
  if(id==="incoming"){
    if(page==="warning"||page==="receiving"||modal)root();
    if(!available("phone")){profile="both";switchBluetooth(true)}
    incoming();render();return;
  }
  root();
  if(Object.hasOwn(samples,id))samples[id][1]();
  else if(id==="warning")showWarning();
  else if(id==="home")root();
  else if(["apps","timer","fuel","night","obd"].includes(id)){
    if(!liberty())setTheme(1);
    if(id==="night")go(id);else{root("apps");if(id!=="apps")go(id)}
  }else if(["usb","files","aa","bt","phone","radio","av","tune"].includes(id)){
    const key=id==="files"?"usb":id==="tune"?"radio":id;
    if(["aa","usb"].includes(key))setPort(key);
    if(["bt","phone"].includes(key)){if(!available(key))profile="both";switchBluetooth(true)}
    launch(key);if(id!==key){face?.selectMusic();folder=false;go(id)}
  }else{
    if(audioPages.includes(id))go("sound");
    if(["system","bluetooth","devices","screen","info","other","security","logo","name","wheel","calendar"].includes(id))go("settings");
    if(id==="devices")go("bluetooth");
    if(id==="wheel"||id==="calendar")go("system");
    if(["security","logo","name"].includes(id))go("other");
    if(["logo","name"].includes(id))go("security");
    go(id);
  }
  render();
}
function index(){
  if(catalog.open){catalog.close();return}
  $("routes").replaceChildren();
  for(const [name,list] of sections){
    const heading=document.createElement("h3"),group=document.createElement("div");heading.textContent=name;
    for(const id of list){
      const b=document.createElement("button");b.type="button";b.dataset.scene=id;
      b.textContent=samples[id]?.[0]||titles[id];b.setAttribute("aria-current",String(id===page));
      b.onclick=()=>{catalog.close();jump(id)};group.append(b);
    }
    $("routes").append(heading,group);
  }
  cancelPress();catalog.showModal();
}
$("index").onclick=index;$("close").onclick=()=>catalog.close();
document.addEventListener("keydown",e=>{
  if(!ready||catalog.open||e.ctrlKey||e.altKey||e.metaKey||e.target.tagName==="SELECT")return;
  const key=e.key.toLowerCase();
  if(displayOff&&key!=="c"&&key!=="s"&&key!=="f"){
    e.preventDefault();wakeDisplay();render();return;
  }
  if(key==="f")fullscreen();
  else if(key==="s"&&!document.fullscreenElement)index();
  else if(key==="m")menu();
  else if(key==="escape"&&document.body.classList.contains("full"))fullscreen();
  else if(key==="escape")back();
  else if(["+","=","-"].includes(key))physical(key==="-"?"down":"up");
  else if(key==="c"&&!modal)incoming();
  else if(callOpen()&&modal.pad&&/^[0-9*#]$/.test(key)&&modal.number.length<24)modal.number+=key;
  else if(callOpen()&&modal.pad&&key==="backspace")modal.number=modal.number.slice(0,-1);
  else if(modal)return;
  else if(page==="fuel"&&/^[.0-9]$/.test(key))fuelKey(key);
  else if(page==="fuel"&&key==="backspace")fuelKey("Del");
  else if(page==="fuel"&&key==="enter"&&!glass.contains(e.target)&&allowed(field,parsed()))chooseField((field+1)%3);
  else if(key==="backspace")back();
  else if(page==="obd"&&["arrowleft","arrowright"].includes(key))elm.flip(key==="arrowleft"?-1:1);
  else if(isLaunch()&&liberty()&&["arrowleft","arrowright"].includes(key))root(key==="arrowleft"?"home":"apps");
  else if(["pageup","pagedown","arrowup","arrowdown"].includes(key)){
    const d=key.endsWith("down")?1:-1;
    if(page==="obdCodes")elm.scroll(d*(key.startsWith("page")?4:1));
    else if(page==="timer")scrollLaps(d*(key.startsWith("page")?5:1));
    else if(listPages.includes(page))pageRows(d);
    else return;
  }else return;
  e.preventDefault();render();
});
window.addEventListener("hashchange",()=>{if(ready)jump(location.hash.slice(1)||"home")});
let minute=-1,second=-1,lastTimer=-1;
function refresh(){
  if(!ready||document.hidden)return;
  const t=now(),sec=Math.floor(t/100),date=receiverDate();
  const m=[date.getFullYear(),date.getMonth(),date.getDate(),date.getHours(),date.getMinutes()].join("/");
  let dirty=m!==minute||elm.moving();
  if(page==="warning"&&until&&t>=until)root();
  else if(page==="warning"&&until)status(describe());
  if(volumeUntil&&volumeUntil<=t){volumeUntil=0;dirty=true}
  if(flashUntil&&flashUntil<=t){flashUntil=0;dirty=true}
  if(modal?.timeout&&t>=modal.start+modal.timeout){dismiss();dirty=true}
  if(callOpen()){
    if(options.answer&&!modal.answered&&t-modal.start>=300){answer(modal);dirty=true}
    if(modal.answered&&sec!==second)dirty=true;
  }
  if(modal?.kind==="loading"||modal?.kind==="progress")dirty=true;
  if(sec!==second){
    if(page==="usb"||page==="bt")dirty=true;
    for(const key of ["bt","usb"]){
      const p=players[key];
      if(p.started!==null&&playerTime(key)>=tracks[key][p.id][3]){
        if(p.repeat===2)chooseTrack(key,p.id);
        else if(!p.repeat&&p.id===tracks[key].length-1)pause(key);
        else playNext(key,1);
      }
    }
  }
  if(page==="timer"&&watch.since!==null&&t!==lastTimer&&!modal){
    const elapsedNow=elapsed();
    if(elapsedNow===limit)dirty=true;
    else if(!dirty)timerDigits(elapsedNow);
    lastTimer=t;
  }
  if($("screen").dataset.page!==page)dirty=true;
  if(dirty)render();
  minute=m;second=sec;
}
ready=true;
const initial=location.hash.slice(1);
jump(Object.hasOwn(samples,initial)||Object.hasOwn(titles,initial)?initial:"home");
render();
document.body.dataset.ready="yes";
setInterval(refresh,40);
})();
