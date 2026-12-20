/* =========================================================
   讀取 index.html 頂部集中設定的圖片與角色路徑
========================================================= */
const mediaCfg = document.getElementById("custom-media-config")?.dataset || {};

const customLogoSrc = mediaCfg.logoSrc || "images/logo.png";
document.querySelectorAll(".js-brand-logo").forEach((img) => {
    img.src = customLogoSrc;
});

const customModalLogoSrc = mediaCfg.modalLogoSrc || "images/logo-modal.png";
document.querySelectorAll(".js-modal-logo").forEach((img) => {
    img.src = customModalLogoSrc;
});

/* =========================================================
   【4 位晴緒精靈角色設定：初雪 / 陰天 / 晴天 / 雷雨天】
========================================================= */
const WEATHER_ASSETS = {
    snow: {
        roleBadge: "❄️ 寒意守護精靈（≤ 18°C）",
        characterName: "初雪",
        characterBio: "雖然台灣平地很少真正下雪，但只要冷氣團或寒流報到、氣溫降到 18°C 以下時，初雪就會悄悄現身！她喜歡抱著暖暖包，溫柔提醒大家加上圍巾與厚外套，不讓冷風吹著涼。",
        label: "寒意低溫（≤ 18°C）",
        shortLabel: "初雪",
        icon: mediaCfg.iconSnow || "images/icon-snow.png",
        characterImg: mediaCfg.charSnow || "images/char-snow.png",
        speech: "台灣雖然不下雪，但現在氣溫好冷喔！快把外套和圍巾穿好！",
        reminder: "❄️ 氣溫降至 18°C 以下寒意明顯！外出與騎車請穿著保暖防風外套，注意頭頸部與手腳保暖。",
        trivia: [
            "1. 台灣平地因為溫度與水氣條件很少下雪，但合歡山、玉山等 3000 公尺以上高山在寒流與水氣配合時就有機會降下初雪！",
            "2. 氣溫降到 18°C 以下時，人體皮膚的冷覺受器會讓末梢血管收縮以保留核心體溫，所以手指和腳趾最容易先覺得冰冷。",
            "3. 台灣氣象署定義的「寒流」，是指台北氣象站日最低溫降到 10°C 或以下的天氣事件。",
            "4. 冬天騎機車時感受到的刺骨冷風叫「風寒效應」，風速越強，帶走皮膚熱量的速度越快，體感溫度會比實際氣溫低好幾度。",
            "5. 真正下雪時，雪花其實是無色透明的冰晶，之所以看起來是白色的，是因為冰晶表面把太陽光向四面八方漫反射。",
            "6. 每一片天然雪花幾乎都呈現六角形對稱結構，這與水分子在結冰時排列成六方晶系的物理特性有關。",
            "7. 「霜」和「雪」不一樣：雪是雲裡水氣凝華後飄落，霜則是地面物體冷卻到 0°C 以下時，空氣水氣直接凝結在葉片或車窗上的冰晶。",
            "8. 冬天說話時嘴巴吐出的「白煙」，其實不是煙，而是呼出的溫暖水蒸氣遇到冷空氣凝結成的微小水滴。",
            "9. 寒流來襲時，「洋蔥式穿法」比單穿一件厚衣服更保暖，因為衣服層與層之間的靜止空氣是最好的隔熱層。",
            "10. 冬天清晨常出現「輻射冷卻」現象：當夜晚天空無雲、風力微弱時，地表熱量快速散失到太空，清晨太陽出來前通常是一天最冷的時候。",
            "11. 台灣冬天常吹東北季風，迎風面的基隆、宜蘭與桃園沿海容易濕冷，背風面的中南部則常是乾冷晴朗的天氣。",
            "12. 暖暖包會發熱是因為裡面的鐵粉與空氣中的氧氣發生氧化還原反應，加入食鹽與活性碳則能加速放熱。",
            "13. 冷空氣的密度比暖空氣大、重量較重，因此冷鋒南下時，冷空氣會像推土機一樣貼著地面把暖空氣往上抬升。",
            "14. 天氣冷的時候身體會不自覺發抖，這是大腦啟動肌肉快速微幅收縮來產生熱能的自我保護機制。",
            "15. 乾冷天氣雖然沒有下雨，但低溫空氣能容納的水蒸氣極少，皮膚與喉嚨水分容易蒸發，記得也要多喝溫開水保濕！"
        ]
    },
    cloudy: {
        roleBadge: "☁️ 雲層與降雨精靈（降雨機率 ≥ 50% 或多雲）",
        characterName: "陰天",
        characterBio: "總是在厚厚雲層聚集、降雨機率超過 50% 或多雲涼爽時出現的細心精靈。她隨身帶著透明小雨傘，喜歡在微涼的雲霧裡觀察天空變化，提醒大家出門別忘了備妥雨具與薄外套。",
        label: "多雲／陰天",
        shortLabel: "陰天",
        icon: mediaCfg.iconCloudy || "images/icon-cloudy.png",
        characterImg: mediaCfg.charCloudy || "images/char-cloudy.png",
        speech: "雲層厚厚的，記得隨時留意天空變化與早晚溫差喔！",
        reminder: "☁️ 雲量較多，外出可依實際降雨機率備妥折疊傘與薄外套。",
        trivia: [
            "1. 一朵看似輕飄飄的普通積雲，裡面包含的微小水滴總重量可達數百公噸，相當於好幾十頭大象！",
            "2. 氣象預報說「降雨機率 60%」，並不是指 60% 的面積會下雨，而是指在該預報時段內，出現 0.1 毫米以上降雨的機率為 60%。",
            "3. 雲之所以不會整團掉下來，是因為雲滴直徑只有約 0.01 毫米，微弱的上升氣流就能把它們托在空中。",
            "4. 下雨前雲層看起來灰灰黑黑的，是因為雲層變得非常厚實，把上方的太陽光幾乎都吸收或反射掉了。",
            "5. 有厚雲層的夜晚通常比晴朗無雲的夜晚溫暖，因為雲層就像一床棉被，把地面散發的長波輻射反射回地面。",
            "6. 下雨天時，土壤孔隙被雨水填滿把空氣擠出來，蚯蚓為了呼吸就會紛紛爬到土面上喔！",
            "7. 剛下雨時聞到的清新泥土香氣，在科學上有個專有名詞叫「潮土油（Petrichor）」，來自植物油脂與土壤放線菌的氣味分子。",
            "8. 雨滴落下時並不是漫畫裡畫的「水滴淚珠狀」，小雨滴是圓球形的，大雨滴受空氣阻力影響則會變得像「小漢堡麵包」一樣扁扁的。",
            "9. 台灣每年 5 到 6 月的「梅雨季」，是因為北方冷氣團與南方暖濕氣團勢力相當，形成滯留鋒面在原地徘徊而帶來連日陰雨。",
            "10. 「毛毛雨」與「雨」在氣象學上有明確區別：毛毛雨的水滴直徑小於 0.5 毫米，飄落速度很慢，常來自低矮的層雲。",
            "11. 俗話說「朝霞不出門，晚霞行千里」，因為台灣天氣系統多由西向東移動，清晨西方有雲霞代表水氣正往東邊靠近，容易變天。",
            "12. 陰天雖然看不到刺眼的太陽，但仍有高達 70%～80% 的紫外線能穿透薄雲層到達地面，長時間在戶外還是要防曬。",
            "13. 飛機在萬米高空飛過留下的白色「凝結尾」，其實就是引擎排出的水氣在極低溫高空瞬間凝結成的人造卷雲。",
            "14. 山區常見的「雲海」，其實就是從高處俯瞰覆蓋在山谷上方的低層層積雲。",
            "15. 空氣中必須有微小的灰塵、海鹽或花粉當作「凝結核」，水蒸氣才能附著上去凝結成雲滴並最終落成雨滴。"
        ]
    },
    sunny: {
        roleBadge: "☀️ 陽光活力精靈（> 25°C 或晴朗無雨）",
        characterName: "晴天",
        characterBio: "最喜歡萬里無雲與超過 25°C 暖陽的元氣精靈！只要太陽公公露臉，他就會帶著滿滿正能量登場，督促大家擦好防曬乳、戴上遮陽帽並多多補充水分。",
        label: "晴朗／溫暖陽光天",
        shortLabel: "晴天",
        icon: mediaCfg.iconSunny || "images/icon-sunny.png",
        characterImg: mediaCfg.charSunny || "images/char-sunny.png",
        speech: "太陽公公出來啦！天氣溫暖晴朗，記得防曬與多喝水喔！",
        reminder: "☀️ 今日晴朗溫暖（高溫可逾 25°C），外出請注意防曬、配戴太陽眼鏡或遮陽傘，並隨時補充水分。",
        trivia: [
            "1. 晴天時天空之所以呈現湛藍色，是因為大氣中的氮氣與氧氣分子更容易散射太陽光中波長較短的藍光（瑞利散射）。",
            "2. 一天之中太陽角度最高是中午 12 點，但氣溫最高的時刻通常落在下午 1 點到 3 點，因為地面吸收太陽熱能再傳給空氣需要時間。",
            "3. 太陽紫外線在上午 10 點到下午 2 點之間最強，這 4 個小時累積的紫外線量約佔全天的一半以上！",
            "4. 太陽光從太陽表面出發，經過約 1 億 5 千萬公里的距離，只要大約 8 分 20 秒就能抵達地球。",
            "5. 在晴朗的台灣沿海地區（如桃園竹圍、永安漁港），白天常吹從海面吹向陸地的「海風」，晚上則反過來吹「陸風」。",
            "6. 晴朗高溫的日子，柏油路與水泥建築物會大量吸熱，讓市區氣溫比周邊郊區高出 2～4°C，這就是「都市熱島效應」。",
            "7. 氣象觀測站測量氣溫時，溫度計是放在距離草地 1.25～2 公尺高的白色通風「百葉箱」裡，避免陽光直射造成誤差。",
            "8. 晴天時大氣壓力通常較高（高氣壓籠罩），空氣下沉增溫使得水氣不易凝結成雲，因此天空特別清澈。",
            "9. 沙灘與海面會反射約 15%～25% 的紫外線，所以晴天去海邊玩即使撐傘，還是要擦防曬乳才不會曬傷。",
            "10. 夏天流汗能幫身體降溫，是因為汗水從液態蒸發成氣態時會帶走皮膚表面的「汽化熱」。",
            "11. 太陽其實是白色的，它發出包含紅、橙、黃、綠、藍、靛、紫的完整可見光譜，只是經大氣散射後才常看起來偏黃。",
            "12. 在晴朗無雲的夜晚，因為少了雲層遮擋，特別適合觀星，也更容易在清晨看到草葉上凝結的露水。",
            "13. 氣溫超過 30°C 且濕度高時，汗水較難蒸發，人體感覺到的「體感溫度」往往會比實際溫度還要高好幾度。",
            "14. 台灣北回歸線經過嘉義與花蓮，每年夏至（約 6 月 21 日）正午，太陽幾乎直射北回歸線，立竿幾乎不見影！",
            "15. 晴天偶爾能看到太陽周圍有一圈淡淡的彩色光環，這叫「日暈」，是高空卷層雲裡的冰晶折射太陽光形成的。"
        ]
    },
    storm: {
        roleBadge: "⛈️ 對流雷雨精靈（雷雨或機率 < 50% 突發對流雨）",
        characterName: "雷雨天",
        characterBio: "在午後熱對流旺盛、降雨機率雖低於 50% 卻容易出現急促雷陣雨，或氣象發布雷雨訊號時登場的警戒精靈。他反應敏捷，專責提醒大家避開空曠處與積水路段。",
        label: "雷雨／局部對流陣雨",
        shortLabel: "雷雨",
        icon: mediaCfg.iconStorm || "images/icon-storm.png",
        characterImg: mediaCfg.charStorm || "images/char-storm.png",
        speech: "小心對流雲系發展！可能會有突如其來的雷陣雨，注意安全！",
        reminder: "⛈️ 留意局部雷陣雨與強陣風！若聽見雷聲請避免在空曠處或大樹下逗留，行經低窪處小心積水。",
        trivia: [
            "1. 台灣夏季常見的「午後雷陣雨」屬於局部熱對流，有時預報降雨機率不到 50%，卻會在短時間內降下傾盆大雨！",
            "2. 一道閃電的瞬間溫度可高達攝氏 30,000 度左右，比太陽表面（約 5,500°C）還要熱上 5 倍！",
            "3. 看到閃電後在心裡默數秒數直到聽見雷聲，把秒數「除以 3」，大約就是閃電距離你幾公里（因為音速每秒約 340 公尺）。",
            "4. 雷聲之所以會轟隆隆響很久，是因為閃電路徑長達數公里，不同距離傳來的聲音加上雲層與山壁回音疊加的結果。",
            "5. 孕育雷雨的「積雨雲」垂直發展高度可達 10～15 公里以上，頂端常被高空強風吹平，看起來像鐵匠打鐵用的「砧狀雲」。",
            "6. 雷雨來臨前如果突然感覺一陣涼風吹來，那通常是積雨雲內部強烈的冷空氣下衝氣流（陣風鋒面）已經抵達了。",
            "7. 戶外遇見打雷時千萬不要躲在大樹下！因為大樹高度高且含水量多，容易成為閃電放電的目標並產生危險的「旁側閃擊」。",
            "8. 乘坐密閉金屬車頂的汽車時，若不幸被閃電擊中，電流會沿著車身金屬外殼流向地面，車內反而像「法拉第籠」一樣相對安全。",
            "9. 積雨雲裡強烈的上升氣流會把水滴帶到高空結成冰粒，反覆上下翻滾裹上冰層後，就可能降下夏天的「冰雹」。",
            "10. 全球每秒鐘大約發生 40 到 50 次閃電，算下來一天之內地球上就有超過 300 萬次閃電發生。",
            "11. 雷陣雨下的雨通常範圍小、雨勢急，常出現「東邊日出西邊雨」的景象，這時背對太陽往雨區看最容易發現彩虹！",
            "12. 彩虹其實是一個完整的圓形，只是我們站在地面上被地平線擋住了一半，若在飛機上往下看就有機會看到整圈圓形彩虹。",
            "13. 氣象署發布「大雷雨即時訊息」時，通常代表該區域正發生劇烈對流，可能伴隨每小時 40 毫米以上的短延時強降雨。",
            "14. 打雷時在室內應盡量避免使用有線電話，並拔除貴重電器插頭，防止雷擊突波沿著電線傳入屋內。",
            "15. 聽見雷聲時代表你已經在閃電可及的範圍內，安全口訣是「當雷聲轟隆，請入室內（When thunder roars, go indoors）」。"
        ]
    }
};

function placeholderSvg(text, bg) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="20" fill="${bg}"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-size="22" font-weight="bold" font-family="sans-serif" fill="#0f172a">${text}</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/* =========================================================
   【精準天氣 × 溫度 × 降雨機率判定規則】
========================================================= */
function resolveWeatherAndRoleType(wmoCode, refTemp, rainProb) {
    const prob = typeof rainProb === "number" ? rainProb : 0;

    if (wmoCode >= 95) return "storm";
    if (wmoCode >= 80 && wmoCode <= 82 && prob < 50) return "storm";

    if (prob >= 50) return "cloudy";
    if (wmoCode >= 51 && wmoCode <= 67) return "cloudy";

    if (typeof refTemp === "number" && refTemp <= 18) return "snow";
    if (typeof refTemp === "number" && refTemp > 25) return "sunny";

    if (wmoCode === 0 || wmoCode === 1) return "sunny";
    return "cloudy";
}

function getDynamicWeatherCopy(d) {
    const asset = WEATHER_ASSETS[d.type];
    let status = asset.label;
    let reminder = asset.reminder;

    if (d.type === "cloudy") {
        if (d.rainProb >= 50) {
            status = "陰天／高機率降雨";
            reminder = `☁️ 雲量較多且降雨機率偏高（${d.rainProb}%），出門請隨身攜帶折疊傘，路面濕滑請留意安全。`;
        } else if (d.rainProb >= 20) {
            status = "多雲陰天／偶有零星雨";
            reminder = `☁️ 雲層較多，降雨機率 ${d.rainProb}%，建議隨身備著輕便摺疊傘以防萬一。`;
        } else {
            status = "多雲時陰（降雨機率低）";
            reminder = `☁️ 雲量偏多但降雨機率極低（僅 ${d.rainProb}%），早晚偏涼可帶件薄外套，不用擔心下大雨。`;
        }
    }

    return { status, reminder };
}

/* =========================================================
   背景 MP4 影片循環確保機制
========================================================= */
const bgVideoEl = document.getElementById("bg-video");
if (bgVideoEl) {
    bgVideoEl.loop = true;
    bgVideoEl.muted = true;
    bgVideoEl.play().catch(() => {});
    bgVideoEl.addEventListener("ended", () => {
        bgVideoEl.currentTime = 0;
        bgVideoEl.play().catch(() => {});
    });
}

/* =========================================================
   使用前先輸入暱稱管理（並自動同步到留言板）
========================================================= */
const NICKNAME_STORAGE_KEY = "sunny_weather_user_nickname";
let currentUserNickname = sessionStorage.getItem(NICKNAME_STORAGE_KEY) || "";

function applyUserNickname(name) {
    currentUserNickname = name.trim();
    if (!currentUserNickname) return;
    sessionStorage.setItem(NICKNAME_STORAGE_KEY, currentUserNickname);

    const navDisplay = document.getElementById("current-user-display");
    if (navDisplay) navDisplay.textContent = currentUserNickname;

    const boardAuthorInput = document.getElementById("board-author");
    if (boardAuthorInput) boardAuthorInput.value = currentUserNickname;

    const modal = document.getElementById("nickname-modal");
    if (modal) modal.classList.add("hidden");
}

function openNicknameModal() {
    const modal = document.getElementById("nickname-modal");
    const input = document.getElementById("welcome-nickname-input");
    if (modal) modal.classList.remove("hidden");
    if (input) {
        input.value = currentUserNickname;
        setTimeout(() => input.focus(), 50);
    }
}

const welcomeNicknameForm = document.getElementById("welcome-nickname-form");
if (welcomeNicknameForm) {
    welcomeNicknameForm.addEventListener("submit", (e) => {
        e.preventDefault();
        playButtonSound();
        const input = document.getElementById("welcome-nickname-input");
        const val = input ? input.value.trim() : "";
        if (!val) return;
        applyUserNickname(val);
        if (bgmEnabled) startBgmPlayback();
    });
}

if (currentUserNickname) {
    applyUserNickname(currentUserNickname);
} else {
    openNicknameModal();
}

/* =========================================================
   按鍵音效系統與預設開啟的循環背景音樂
========================================================= */
let soundEnabled = true;
let bgmEnabled = true;
let audioCtx = null;

function syncBgmButtonUi() {
    const bgmBtn = document.getElementById("bgm-btn");
    if (!bgmBtn) return;
    bgmBtn.textContent = bgmEnabled ? "🎵 背景音樂：開" : "🎵 背景音樂：關";
    bgmBtn.classList.toggle("active", bgmEnabled);
}

function startBgmPlayback() {
    const bgmAudio = document.getElementById("bgm-audio");
    if (!bgmAudio || !bgmEnabled) return;
    bgmAudio.loop = true;
    bgmAudio.volume = 0.35;
    bgmAudio.play().catch(() => {});
}

function playBuiltInTone() {
    try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        if (!audioCtx) audioCtx = new AudioContextClass();
        if (audioCtx.state === "suspended") audioCtx.resume();

        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(640, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.06);

        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.07);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.075);
    } catch (_) {}
}

function playButtonSound() {
    if (!soundEnabled) return;
    const clickAudio = document.getElementById("click-sfx");
    if (clickAudio && clickAudio.readyState >= 2) {
        clickAudio.currentTime = 0;
        clickAudio.play().catch(() => playBuiltInTone());
    } else {
        playBuiltInTone();
    }
}

syncBgmButtonUi();
startBgmPlayback();

/* 若瀏覽器阻擋首次自動播放有聲音樂，在首次互動時自動補播 */
document.addEventListener("pointerdown", () => {
    const bgmAudio = document.getElementById("bgm-audio");
    if (bgmEnabled && bgmAudio && bgmAudio.paused) {
        startBgmPlayback();
    }
}, { once: true });

/* =========================================================
   頂部上行導航標籤切換
========================================================= */
function switchTopTab(targetId) {
    document.querySelectorAll(".nav-tab").forEach((tab) => {
        tab.classList.toggle("active", tab.dataset.target === targetId);
    });
    document.querySelectorAll(".content-frame").forEach((sec) => {
        sec.classList.toggle("active-section", sec.id === targetId);
    });

    if (targetId === "section-board" && currentUserNickname) {
        const boardAuthorInput = document.getElementById("board-author");
        if (boardAuthorInput && !boardAuthorInput.value.trim()) {
            boardAuthorInput.value = currentUserNickname;
        }
    }
}

/* =========================================================
   24 小時逐時預報詳情彈窗
========================================================= */
function openHourlyDetailModal() {
    const d = daysData[selectedIdx];
    const modal = document.getElementById("hourly-modal");
    if (!d || !modal) return;

    document.getElementById("hourly-modal-title").textContent =
        `${currentCity}｜${d.date}（${d.tag}）24 小時逐時預報`;

    const hours = d.hourly || [];
    const rainSummaryEl = document.getElementById("hourly-rain-summary");
    const tempSummaryEl = document.getElementById("hourly-temp-summary");
    const container = document.getElementById("hourly-list-container");

    if (!hours.length) {
        rainSummaryEl.textContent = "目前無該日逐時降雨資料";
        tempSummaryEl.textContent = `全天預估 ${d.minTemp}°C ~ ${d.maxTemp}°C`;
        container.innerHTML = `<div class="board-empty">此日期暫無逐時明細資料。</div>`;
        modal.classList.remove("hidden");
        return;
    }

    const wetHours = hours.filter((h) => h.rainProb >= 40);
    const maxRainHour = hours.reduce((best, cur) => (cur.rainProb > best.rainProb ? cur : best), hours[0]);

    if (wetHours.length > 0) {
        const firstWet = wetHours[0].timeStr;
        const lastWet = wetHours[wetHours.length - 1].timeStr;
        rainSummaryEl.textContent = `${firstWet} ～ ${lastWet} 較易降雨（最高 ${maxRainHour.timeStr} 達 ${maxRainHour.rainProb}%）`;
    } else if (maxRainHour.rainProb > 0) {
        rainSummaryEl.textContent = `全天降雨機率偏低（最高僅 ${maxRainHour.timeStr} 為 ${maxRainHour.rainProb}%）`;
    } else {
        rainSummaryEl.textContent = "全天幾乎無降雨機率（0%），可安心出門！";
    }

    const maxTempHour = hours.reduce((best, cur) => (cur.temp > best.temp ? cur : best), hours[0]);
    const minTempHour = hours.reduce((best, cur) => (cur.temp < best.temp ? cur : best), hours[0]);
    tempSummaryEl.textContent =
        `${minTempHour.timeStr} 最涼（${minTempHour.temp}°C）→ ${maxTempHour.timeStr} 最暖（${maxTempHour.temp}°C）`;

    const minVal = minTempHour.temp;
    const span = Math.max(1, maxTempHour.temp - minVal);

    container.innerHTML = "";
    hours.forEach((h) => {
        const asset = WEATHER_ASSETS[h.type];
        const isRainAlert = h.rainProb >= 40;
        const pct = Math.round(25 + ((h.temp - minVal) / span) * 75);

        const row = document.createElement("div");
        row.className = `hourly-row ${isRainAlert ? "rain-alert" : ""}`;
        row.innerHTML = `
            <div class="hourly-time">${h.timeStr}</div>
            <div class="hourly-status">
                <img alt="${asset.shortLabel}">
                <span>${asset.shortLabel}</span>
            </div>
            <div class="hourly-temp-bar-wrap">
                <div class="hourly-temp-track">
                    <div class="hourly-temp-fill" style="width: ${pct}%"></div>
                </div>
                <div class="hourly-temp-val">${h.temp}°C</div>
            </div>
            <div class="hourly-rain-badge">💧 ${h.rainProb}%</div>
        `;

        const imgEl = row.querySelector("img");
        imgEl.src = asset.icon;
        imgEl.onerror = () => {
            imgEl.onerror = null;
            imgEl.src = placeholderSvg(asset.shortLabel, "#e0f2fe");
        };

        container.appendChild(row);
    });

    modal.classList.remove("hidden");
}

function closeHourlyDetailModal() {
    const modal = document.getElementById("hourly-modal");
    if (modal) modal.classList.add("hidden");
}

document.addEventListener("click", (e) => {
    const tabBtn = e.target.closest(".nav-tab");
    if (tabBtn && tabBtn.dataset.target) {
        playButtonSound();
        switchTopTab(tabBtn.dataset.target);
        return;
    }

    if (e.target.closest("#open-hourly-card") || e.target.closest("#open-hourly-btn")) {
        playButtonSound();
        openHourlyDetailModal();
        return;
    }

    if (e.target.closest("#close-hourly-modal-btn") || e.target.id === "hourly-modal") {
        playButtonSound();
        closeHourlyDetailModal();
        return;
    }

    if (e.target.closest("#change-nickname-btn")) {
        playButtonSound();
        openNicknameModal();
        return;
    }

    if (e.target.closest("#sound-toggle-btn")) {
        soundEnabled = !soundEnabled;
        if (soundEnabled) playBuiltInTone();
        const btn = document.getElementById("sound-toggle-btn");
        if (btn) {
            btn.textContent = soundEnabled ? "🔊 按鍵音效：開" : "🔇 按鍵音效：關";
            btn.classList.toggle("active", soundEnabled);
        }
        return;
    }

    if (e.target.closest("#bgm-btn")) {
        playButtonSound();
        const bgmAudio = document.getElementById("bgm-audio");
        if (bgmAudio) {
            if (!bgmEnabled) {
                bgmEnabled = true;
                syncBgmButtonUi();
                startBgmPlayback();
            } else {
                bgmEnabled = false;
                bgmAudio.pause();
                syncBgmButtonUi();
            }
        }
        return;
    }

    if (e.target.closest("#go-today-btn")) {
        playButtonSound();
        switchTopTab("section-today");
        return;
    }

    if (e.target.closest("#trivia-next-btn")) {
        playButtonSound();
        if (currentTriviaArr.length) {
            currentTriviaPos = (currentTriviaPos + 1) % currentTriviaArr.length;
            updateTriviaDisplay();
        }
        return;
    }

    if (e.target.closest("button, .day-box-card")) {
        playButtonSound();
    }
});

/* =========================================================
   Firebase Firestore 雲端資料庫連線設定（sky-e7945）
========================================================= */
const firebaseConfig = {
    apiKey: "AIzaSyClk4GHKCSZpc4ABowak5YEg1UBAQ1d1ac",
    authDomain: "sky-e7945.firebaseapp.com",
    projectId: "sky-e7945",
    storageBucket: "sky-e7945.firebasestorage.app",
    messagingSenderId: "545453408775",
    appId: "1:545453408775:web:b12212e42c569a1c81a0a2"
};

let db = null;
if (
    firebaseConfig &&
    firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    typeof firebase !== "undefined"
) {
    try {
        if (!firebase.apps.length) {
            firebase.initializeApp(firebaseConfig);
        }
        db = firebase.firestore();
        const badge = document.getElementById("db-status-text");
        if (badge) {
            badge.textContent = "🟢 後端資料庫已連線";
            badge.classList.add("online");
        }
    } catch (err) {
        console.error("Firebase 初始化失敗：", err);
    }
}

const cloudReminders = { snow: [], cloudy: [], sunny: [], storm: [], all: [] };
const cloudTrivia = { snow: [], cloudy: [], sunny: [], storm: [], all: [] };

async function loadCloudCustomContent() {
    if (!db) return;
    try {
        const remSnap = await db.collection("custom_reminders").get();
        remSnap.forEach((doc) => {
            const d = doc.data();
            if (d && d.text && cloudReminders[d.type || "all"]) {
                cloudReminders[d.type || "all"].push(d.text);
            }
        });

        const triSnap = await db.collection("custom_trivia").get();
        triSnap.forEach((doc) => {
            const d = doc.data();
            if (d && d.text && cloudTrivia[d.type || "all"]) {
                cloudTrivia[d.type || "all"].push(d.text);
            }
        });

        if (daysData.length > 0) {
            selectDayIndex(selectedIdx);
        }
    } catch (err) {
        console.warn("尚無雲端自訂提醒/冷知識或讀取略過：", err);
    }
}

/* =========================================================
   氣象 API 抓取與顯示
========================================================= */
let currentCity = "桃園市";
let currentCoords = "24.9936,121.3010";
let daysData = [];
let selectedIdx = 1;
let currentTriviaArr = [];
let currentTriviaPos = 0;

function updateTriviaDisplay() {
    const triviaEl = document.getElementById("trivia-text");
    const counterEl = document.getElementById("trivia-counter");
    if (triviaEl && currentTriviaArr.length) {
        triviaEl.textContent = currentTriviaArr[currentTriviaPos];
    }
    if (counterEl && currentTriviaArr.length) {
        counterEl.textContent = `(${currentTriviaPos + 1} / ${currentTriviaArr.length})`;
    }
}

async function fetchCityWeather(coords, cityName, syncToToday = true) {
    const [lat, lon] = coords.split(",");
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&hourly=temperature_2m,precipitation_probability,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FTaipei&past_days=1&forecast_days=7`;

    try {
        const res = await fetch(url);
        const data = await res.json();
        const daily = data.daily;
        const hourly = data.hourly || {};
        const weekNames = ["週日", "週一", "週二", "週三", "週四", "週五", "週六"];

        const hourlyByDate = {};
        if (Array.isArray(hourly.time)) {
            hourly.time.forEach((isoStr, hIdx) => {
                const [datePart, timePart] = isoStr.split("T");
                if (!hourlyByDate[datePart]) hourlyByDate[datePart] = [];
                const hTemp = Math.round(hourly.temperature_2m?.[hIdx] ?? 20);
                const hProb = hourly.precipitation_probability?.[hIdx] ?? 0;
                const hCode = hourly.weather_code?.[hIdx] ?? 0;
                hourlyByDate[datePart].push({
                    timeStr: timePart ? timePart.slice(0, 5) : `${String(hIdx % 24).padStart(2, "0")}:00`,
                    temp: hTemp,
                    rainProb: hProb,
                    type: resolveWeatherAndRoleType(hCode, hTemp, hProb)
                });
            });
        }

        const parsed = daily.time.map((dateStr, i) => {
            const isToday = i === 1;
            const maxTemp = Math.round(daily.temperature_2m_max[i]);
            const minTemp = Math.round(daily.temperature_2m_min[i]);
            const nowTemp = isToday && data.current ? Math.round(data.current.temperature_2m) : null;
            const rainProb = daily.precipitation_probability_max[i] ?? 0;
            const activeCode = isToday && data.current ? data.current.weather_code : daily.weather_code[i];
            const refTemp = nowTemp !== null ? nowTemp : Math.round((maxTemp + minTemp) / 2);
            const type = resolveWeatherAndRoleType(activeCode, refTemp, rainProb);

            let tag = "";
            if (i === 0) tag = "昨天";
            else if (i === 1) tag = "今天";
            else if (i === 2) tag = "明天";
            else if (i === 3) tag = "後天";
            else {
                const d = new Date(`${dateStr}T00:00:00`);
                tag = weekNames[d.getDay()];
            }

            return {
                date: dateStr,
                tag,
                type,
                maxTemp,
                minTemp,
                nowTemp,
                rainProb,
                hourly: hourlyByDate[dateStr] || []
            };
        });

        renderCityTabResult(cityName, parsed);

        if (syncToToday) {
            currentCity = cityName;
            currentCoords = coords;
            daysData = parsed;
            populateDateSelect();
            renderTodayDaysRow();
            selectDayIndex(1);
        }
    } catch (err) {
        console.error(err);
        const statusEl = document.getElementById("main-status");
        if (statusEl) statusEl.textContent = "無法取得氣象資料，請確認網路連線。";
    }
}

function populateDateSelect() {
    const sel = document.getElementById("today-date-select");
    if (!sel) return;
    sel.innerHTML = daysData
        .map((d, i) => `<option value="${i}">${d.date}（${d.tag}）</option>`)
        .join("");
    sel.value = String(selectedIdx);
}

function createDayCardElement(d, isActive, onClickFn) {
    const asset = WEATHER_ASSETS[d.type];
    const card = document.createElement("div");
    card.className = `day-box-card ${isActive ? "active" : ""}`;
    card.onclick = onClickFn;

    card.innerHTML = `
        <div class="day-box-tag">${d.tag}</div>
        <div class="day-box-date">${d.date.slice(5).replace("-", "/")}</div>
        <img alt="${asset.shortLabel}">
        <div class="day-box-temp">${d.minTemp}° ~ ${d.maxTemp}°</div>
        <div class="day-box-rain">降雨 ${d.rainProb}%</div>
    `;

    const imgEl = card.querySelector("img");
    imgEl.src = asset.icon;
    imgEl.onerror = () => {
        imgEl.onerror = null;
        imgEl.src = placeholderSvg(asset.shortLabel, "#e0f2fe");
    };

    return card;
}

function renderTodayDaysRow() {
    const row = document.getElementById("days-list");
    if (!row) return;
    row.innerHTML = "";

    daysData.forEach((d, idx) => {
        const card = createDayCardElement(d, idx === selectedIdx, () => selectDayIndex(idx));
        row.appendChild(card);
    });
}

function selectDayIndex(idx) {
    selectedIdx = idx;
    const d = daysData[idx];
    if (!d) return;
    const asset = WEATHER_ASSETS[d.type];
    const { status: dynamicStatus, reminder: dynamicReminder } = getDynamicWeatherCopy(d);

    const dateSel = document.getElementById("today-date-select");
    if (dateSel) dateSel.value = String(idx);

    document.querySelectorAll("#days-list .day-box-card").forEach((el, i) => {
        el.classList.toggle("active", i === idx);
    });

    document.getElementById("today-city-heading").textContent = `${currentCity}｜${d.date}（${d.tag}）`;
    document.getElementById("main-temp").textContent =
        d.nowTemp !== null ? `${d.nowTemp}°C` : `${d.minTemp}°~${d.maxTemp}°C`;
    document.getElementById("main-status").textContent = dynamicStatus;
    document.getElementById("main-meta").textContent =
        `降雨機率 ${d.rainProb}%｜最高 ${d.maxTemp}° / 最低 ${d.minTemp}°`;

    const iconEl = document.getElementById("main-weather-icon");
    iconEl.src = asset.icon;
    iconEl.onerror = () => {
        iconEl.onerror = null;
        iconEl.src = placeholderSvg(asset.shortLabel, "#bae6fd");
    };

    const roleBadgeEl = document.getElementById("character-role-badge");
    if (roleBadgeEl) roleBadgeEl.textContent = asset.roleBadge;

    const charNameEl = document.getElementById("character-name");
    if (charNameEl) charNameEl.textContent = asset.characterName;

    const charEl = document.getElementById("character-img");
    charEl.src = asset.characterImg;
    charEl.onerror = () => {
        charEl.onerror = null;
        charEl.src = placeholderSvg(asset.characterName, "#fef3c7");
    };

    document.getElementById("character-bubble").textContent = asset.speech;

    const bioEl = document.getElementById("character-bio");
    if (bioEl) bioEl.textContent = asset.characterBio;

    const extraReminders = [...(cloudReminders[d.type] || []), ...(cloudReminders.all || [])];
    const allReminders = [dynamicReminder, ...extraReminders];
    document.getElementById("reminder-text").textContent = allReminders.join(" ｜ ");

    const extraTrivia = [...(cloudTrivia[d.type] || []), ...(cloudTrivia.all || [])];
    currentTriviaArr = [...asset.trivia, ...extraTrivia];
    currentTriviaPos = 0;
    updateTriviaDisplay();

    document.getElementById("board-city-label").textContent = currentCity;
    document.getElementById("board-date-label").textContent = `${d.date}（${d.tag}）`;
    renderBoardPosts();
}

function renderCityTabResult(cityName, list) {
    const today = list[1] || list[0];
    const { status: dynamicStatus } = getDynamicWeatherCopy(today);
    document.getElementById("city-tab-title").textContent = `${cityName}（${today.date}）`;
    document.getElementById("city-tab-summary").textContent =
        `${dynamicStatus}｜氣溫 ${today.minTemp}°C ~ ${today.maxTemp}°C｜降雨機率 ${today.rainProb}%`;

    const container = document.getElementById("city-days-list");
    container.innerHTML = "";
    list.forEach((d) => {
        const box = createDayCardElement(d, false, () => {
            currentCity = cityName;
            currentCoords = document.getElementById("city-picker").value;
            daysData = list;
            populateDateSelect();
            renderTodayDaysRow();
            const found = list.findIndex((item) => item.date === d.date);
            selectDayIndex(found >= 0 ? found : 1);
            switchTopTab("section-today");
        });
        container.appendChild(box);
    });
}

const HOT_CITIES = [
    { name: "桃園市", coords: "24.9936,121.3010" },
    { name: "台北市", coords: "25.0330,121.5654" },
    { name: "新北市", coords: "25.0169,121.4628" },
    { name: "台中市", coords: "24.1477,120.6736" },
    { name: "台南市", coords: "22.9997,120.2270" },
    { name: "高雄市", coords: "22.6273,120.3014" }
];

const quickBtnsWrap = document.getElementById("quick-city-buttons");
if (quickBtnsWrap) {
    HOT_CITIES.forEach((c) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mini-frame-btn";
        btn.textContent = c.name;
        btn.onclick = () => {
            document.getElementById("city-picker").value = c.coords;
            fetchCityWeather(c.coords, c.name, true);
        };
        quickBtnsWrap.appendChild(btn);
    });
}

const cityPickerEl = document.getElementById("city-picker");
if (cityPickerEl) {
    cityPickerEl.addEventListener("change", (e) => {
        playButtonSound();
        const name = e.target.options[e.target.selectedIndex].text;
        fetchCityWeather(e.target.value, name, true);
    });
}

const dateSelectEl = document.getElementById("today-date-select");
if (dateSelectEl) {
    dateSelectEl.addEventListener("change", (e) => {
        playButtonSound();
        selectDayIndex(Number(e.target.value));
    });
}

/* =========================================================
   留言板（Firebase Firestore 雲端同步）
========================================================= */
function getBoardKey() {
    const dateStr = daysData[selectedIdx]?.date || "today";
    return `nav_weather_board_${currentCity}_${dateStr}`;
}

function escapeHtml(text) {
    const span = document.createElement("span");
    span.textContent = text;
    return span.innerHTML;
}

async function renderBoardPosts() {
    const listEl = document.getElementById("board-list");
    if (!listEl) return;
    const key = getBoardKey();
    let posts = [];

    if (db) {
        try {
            const snap = await db.collection("weather_board")
                .where("boardKey", "==", key)
                .get();
            posts = snap.docs
                .map((doc) => doc.data())
                .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        } catch (e) {
            console.error("讀取雲端留言失敗：", e);
        }
    } else {
        const raw = localStorage.getItem(key);
        posts = raw ? JSON.parse(raw) : [];
        if (posts.length === 0 && currentCity === "桃園市" && selectedIdx === 1) {
            posts = [{
                author: "桃園民眾",
                tag: "💧 大量積水",
                content: "中壢與平鎮部分低窪路段大雨時容易積水，經過請留意水位與車速。",
                time: "剛剛"
            }];
        }
    }

    if (!posts.length) {
        listEl.innerHTML = `<div class="board-empty">目前還沒有留言，歡迎分享哪裡有大量積水或需要注意的天氣路況！</div>`;
        return;
    }

    listEl.innerHTML = posts.map((p) => `
        <div class="board-item">
            <div class="board-item-top">
                <span class="board-tag">${escapeHtml(p.tag)}</span>
                <span class="board-author">${escapeHtml(p.author)}</span>
                <span class="board-time">• ${escapeHtml(p.time)}</span>
            </div>
            <p>${escapeHtml(p.content)}</p>
        </div>
    `).join("");
}

const boardFormEl = document.getElementById("board-form");
if (boardFormEl) {
    boardFormEl.addEventListener("submit", async (e) => {
        e.preventDefault();
        playButtonSound();
        const authorInput = document.getElementById("board-author");
        const author = authorInput.value.trim() || currentUserNickname;
        const tag = document.getElementById("board-tag").value;
        const content = document.getElementById("board-content").value.trim();
        if (!author || !content) return;

        if (author !== currentUserNickname) {
            applyUserNickname(author);
        }

        const now = new Date();
        const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
        const post = {
            author,
            tag,
            content,
            time,
            boardKey: getBoardKey(),
            createdAt: Date.now()
        };

        if (db) {
            await db.collection("weather_board").add(post);
        } else {
            const key = getBoardKey();
            const raw = localStorage.getItem(key);
            const arr = raw ? JSON.parse(raw) : [];
            arr.unshift(post);
            localStorage.setItem(key, JSON.stringify(arr));
        }

        document.getElementById("board-content").value = "";
        authorInput.value = currentUserNickname;
        renderBoardPosts();
    });
}

loadCloudCustomContent();
fetchCityWeather(currentCoords, currentCity, true);