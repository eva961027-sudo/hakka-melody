"use strict";

// 統一用安全的文字節點呈現資料，避免把 JSON 內容當成 HTML 執行。
const $ = (selector) => document.querySelector(selector);
const searchInput = $("#word-search");
const categoryFilter = $("#category-filter");
const wordList = $("#word-list");
let wordData = [];

function renderWords() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const category = categoryFilter.value;
  const results = wordData.filter((word) => {
    const fields = [word.hanzi, word.hakkaPinyin?.value, word.english, word.mandarinPinyin, word.zhuyin];
    return (!query || fields.filter(Boolean).join(" ").toLocaleLowerCase().includes(query)) &&
      (category === "all" || word.category === category);
  });
  $("#result-count").textContent = `找到 ${results.length} 筆詞彙`;
  wordList.replaceChildren();
  if (!results.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "沒有符合條件的詞彙，請試試其他關鍵字或分類。";
    wordList.append(empty);
    return;
  }
  results.forEach((word) => {
    const card = document.createElement("article");
    card.className = "word-card";
    const top = document.createElement("div"); top.className = "word-card-top";
    const title = document.createElement("h3"); title.textContent = word.hanzi;
    const badge = document.createElement("span"); badge.className = "status-badge";
    badge.textContent = word.hakkaPinyin.status === "verified" ? "已核對" : "待核對";
    top.append(title, badge);
    const roman = document.createElement("p"); roman.className = "word-pronunciation";
    roman.textContent = `客語拼音：${word.hakkaPinyin.value || "尚未提供"}`;
    const meta = document.createElement("div"); meta.className = "word-meta";
    [ `腔調：${word.dialect || "待補充"}`, `拼音系統：${word.hakkaPinyin.system || "待補充"}`, `分類：${word.category}` ].forEach((label) => {
      const item = document.createElement("span"); item.textContent = label; meta.append(item);
    });
    const translation = document.createElement("p"); translation.className = "word-translation";
    translation.textContent = `英文：${word.english || "待補充"}`;
    const hanyu = document.createElement("p"); hanyu.className = "word-hanyu";
    hanyu.textContent = `漢語拼音：${word.mandarinPinyin || "—"}　注音：${word.zhuyin || "—"}`;
    card.append(top, roman, meta, translation, hanyu);
    wordList.append(card);
  });
}

async function loadWords() {
  try {
    const response = await fetch("data/hakka-words.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data.words)) throw new Error("words 欄位格式錯誤");
    wordData = data.words;
    [...new Set(wordData.map((word) => word.category).filter(Boolean))].sort().forEach((category) => {
      const option = document.createElement("option"); option.value = category; option.textContent = category;
      categoryFilter.append(option);
    });
    renderWords();
  } catch (error) {
    console.error("無法載入客語詞彙資料：", error);
    $("#word-error").hidden = false;
    $("#result-count").textContent = "詞彙資料載入失敗";
  }
}

searchInput.addEventListener("input", renderWords);
categoryFilter.addEventListener("change", renderWords);
$("#clear-search").addEventListener("click", () => {
  searchInput.value = ""; categoryFilter.value = "all"; renderWords(); searchInput.focus();
});

// 每個主題提供多組草稿，重新產生時隨機挑選。
const ideaBank = {
  "山歌與故鄉": [
    { context: "把熟悉的山路唱成一封寄給故鄉的信。", verse: "晨霧沿著石階慢慢散開，\n阿婆的歌聲從屋後傳來。", chorus: "唱一聲山歌，唱到雲回來，\n故鄉的月光一直都在。" },
    { context: "離家多年後，用旋律重新走一遍童年山路。", verse: "路口那棵樹還守著等待，\n風把舊日名字輕輕吹來。", chorus: "山歌越過山，陪我走回來，\n一聲熟悉的呼喚不曾改。" }
  ],
  "祖孫的記憶": [
    { context: "從一張舊照片出發，寫下祖孫共享的午後。", verse: "相片裡的笑容有一點泛黃，\n你說從前的日子歌聲很長。", chorus: "把故事唱給明天聽，\n你的聲音在我心裡回應。" },
    { context: "用溫柔的對話，記錄長輩傳下來的生活智慧。", verse: "灶邊的火光映著你的手，\n一碗暖暖的茶留住了午後。", chorus: "一代一代把愛傳下去，\n每句叮嚀都是回家的路。" }
  ],
  "茶園晨光": [
    { context: "跟著清晨採茶人的腳步，描繪山城甦醒的時刻。", verse: "露水落在一芽一葉之間，\n山風吹來遠方炊煙。", chorus: "茶香乘著晨光飛，\n把山城的好風景唱給你聽。" },
    { context: "讓一杯茶承載土地、季節與日常勞作的記憶。", verse: "掌心的葉子帶著山的氣味，\n日頭慢慢照亮蜿蜒的路。", chorus: "一杯茶，一座山，\n把平凡日子泡成了溫暖。" }
  ],
  "擂茶相聚": [
    { context: "親友圍坐擂茶，把忙碌生活留在門外。", verse: "木杵一圈一圈敲出節拍，\n笑聲把屋裡的空位填滿。", chorus: "來坐下來，把茶香分享，\n有你在身邊就是好時光。" },
    { context: "從家常滋味寫起，記下彼此相伴的小事。", verse: "穀香和茶香慢慢醒來，\n你問我今天過得好不好。", chorus: "一碗茶湯，一桌家常，\n讓每個遠方都找到方向。" }
  ],
  "節慶團圓": [
    { context: "以返鄉路上的期待，寫一首熱鬧的團圓歌。", verse: "街燈照著歸人的行囊，\n巷口傳來熟悉的聲響。", chorus: "燈火亮起來，親人都回來，\n把想念唱成滿屋的喝采。" },
    { context: "描繪節慶裡的相聚、分享與地方記憶。", verse: "桌上盛著季節的滋味，\n門前的笑聲把夜色點綴。", chorus: "今夜一起唱，明日再出發，\n這份溫暖陪我們走天涯。" }
  ],
  "山城戀曲": [
    { context: "在蜿蜒山路的相遇，譜出一段清新的戀曲。", verse: "雨停以後山路亮晶晶，\n你回頭一笑，風也變輕。", chorus: "沿著山城慢慢走，\n想把每個日落都留給你。" },
    { context: "把兩個人的日常寫成靠近土地的愛情故事。", verse: "你摘下茶葉放進我手裡，\n說春天的味道要慢慢品。", chorus: "和你看雲，和你等風，\n平凡的日子都有了歌。" }
  ],
  custom: [
    { context: "從一段個人記憶出發，找出最想留下的畫面。", verse: "那天的光落在窗台，\n一句沒說完的話還在。", chorus: "把心裡的風景唱出來，\n讓這段旋律陪你走過未來。" },
    { context: "用一個熟悉場景，為自訂主題找到自己的聲音。", verse: "沿著記憶走過熟悉街道，\n耳邊的歌替故事揭曉。", chorus: "每個故事都有它的節拍，\n唱出你的名字就會盛開。" }
  ]
};

const genreSound = { "民謠": "acoustic folk with acoustic guitar, moon lute, and gentle hand percussion", "流行": "warm contemporary pop with piano, acoustic guitar, and a polished soft drum groove", "抒情": "an intimate ballad with piano, strings, and delicate acoustic guitar", "搖滾": "uplifting folk rock with electric guitar, bass, live drums, and a touch of moon lute" };
const moodSound = { "溫暖": "warm and intimate", "懷舊": "nostalgic and reflective", "快樂": "joyful and buoyant", "感動": "deeply moving and heartfelt" };
const rhythmSound = { "民謠": "a relaxed, lilting rhythm", "流行": "a steady mid-tempo groove", "抒情": "a slow, spacious 6/8 ballad pulse", "搖滾": "an energetic mid-tempo rock beat" };
function currentTheme() { return $("#theme-select").value === "custom" ? ($("#custom-theme").value.trim() || "我的故事") : $("#theme-select").value; }
function createPrompt() {
  const genre = $("#genre-select").value; const mood = $("#mood-select").value;
  return `Create an original ${genre.toLowerCase()} song about "${currentTheme()}". The lyrics and lead vocal must be sung in Hakka (客語演唱), with natural Hakka pronunciation and phrasing. Use ${genreSound[genre]}. Keep ${rhythmSound[genre]}. Feature expressive, clear lead vocals with a conversational folk-song quality and gentle harmonies in the chorus. The overall emotion should feel ${moodSound[mood]}. Write a memorable, singable melody inspired by Hakka mountain-song traditions while sounding fresh and contemporary. This is a prompt for an external music tool; this website does not generate audio.`;
}
function updatePrompt() { $("#music-prompt").textContent = createPrompt(); $("#copy-status").textContent = ""; }
function generateIdea() {
  const themeKey = $("#theme-select").value;
  const bank = ideaBank[themeKey] || ideaBank.custom;
  const idea = bank[Math.floor(Math.random() * bank.length)];
  $("#idea-title").textContent = `${currentTheme()} · ${$("#genre-select").value}`;
  $("#idea-context").textContent = idea.context;
  $("#idea-verse").textContent = idea.verse;
  $("#idea-chorus").textContent = idea.chorus;
  updatePrompt();
}

$("#theme-select").addEventListener("change", () => {
  const custom = $("#theme-select").value === "custom";
  $("#custom-theme").hidden = !custom; $(".custom-theme-label").hidden = !custom;
  if (custom) $("#custom-theme").focus(); updatePrompt();
});
$("#custom-theme").addEventListener("input", updatePrompt);
$("#genre-select").addEventListener("change", updatePrompt);
$("#mood-select").addEventListener("change", updatePrompt);
$("#idea-form").addEventListener("submit", (event) => { event.preventDefault(); generateIdea(); });
$("#regenerate-idea").addEventListener("click", generateIdea);

$("#copy-prompt").addEventListener("click", async () => {
  const status = $("#copy-status");
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText($("#music-prompt").textContent);
    else {
      const temporary = document.createElement("textarea"); temporary.value = $("#music-prompt").textContent;
      temporary.style.position = "fixed"; temporary.style.opacity = "0"; document.body.append(temporary); temporary.select();
      const copied = document.execCommand("copy"); temporary.remove(); if (!copied) throw new Error("複製失敗");
    }
    status.textContent = "已複製 Prompt，可以貼到你選擇的音樂工具。";
  } catch (error) {
    console.error("複製 Prompt 失敗：", error); status.textContent = "無法自動複製，請選取上方文字並手動複製。";
  }
});

const menuToggle = $(".menu-toggle"); const nav = $("#primary-nav");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "開啟導覽選單" : "關閉導覽選單");
  nav.classList.toggle("is-open", !expanded);
});
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) { nav.classList.remove("is-open"); menuToggle.setAttribute("aria-expanded", "false"); menuToggle.setAttribute("aria-label", "開啟導覽選單"); }
});

$("#year").textContent = new Date().getFullYear();
updatePrompt();
generateIdea();
loadWords();
