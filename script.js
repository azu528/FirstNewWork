const 職缺資料 = [
  {公司:"台積電",職稱:"半導體製程工程師",類別:"工程技術",地點:"新竹",型態:"正職職缺",色彩:"#a052aa",圖示:"TS",能力:["問題分析","製程改善","跨部門協作"],關鍵字:["半導體","製程整合","良率分析"],分數:7,建議:"建議在專題經驗中補上數據分析或製程優化成果。"},
  {公司:"趨勢科技",職稱:"軟體工程師",類別:"工程技術",地點:"台北",型態:"正職職缺",色彩:"#d83b4c",圖示:"T",能力:["程式開發","系統思考","團隊協作"],關鍵字:["JavaScript","資料結構","版本控制"],分數:8,建議:"你的專案經歷很有基礎，建議用具體成果描述開發影響。"},
  {公司:"街口支付",職稱:"產品設計師",類別:"設計創意",地點:"台北",型態:"正職職缺",色彩:"#49af92",圖示:"J",能力:["使用者研究","介面設計","溝通表達"],關鍵字:["使用者流程","設計系統","原型製作"],分數:8,建議:"建議將作品集連結置於履歷上方，突顯完整設計流程。"},
  {公司:"聯發科技",職稱:"資料分析師",類別:"數據研究",地點:"新竹",型態:"新鮮人招募",色彩:"#e25c29",圖示:"M",能力:["數據解讀","邏輯推理","簡報表達"],關鍵字:["資料視覺化","統計分析","資料庫"],分數:6,建議:"建議補上分析工具與專題成果，讓數據能力更容易被看見。"},
  {公司:"蝦皮購物",職稱:"電商行銷專員",類別:"商業行銷",地點:"台北",型態:"正職職缺",色彩:"#f26f22",圖示:"S",能力:["行銷企劃","市場洞察","成效追蹤"],關鍵字:["社群行銷","活動企劃","數據成效"],分數:7,建議:"建議在社團或專案經驗中補上觸及率、轉換率等量化成果。"},
  {公司:"遠端學院",職稱:"社群內容企劃",類別:"人文社會",地點:"遠端",型態:"彈性工時",色彩:"#557fc4",圖示:"R",能力:["內容企劃","文字表達","自我管理"],關鍵字:["內容策略","社群經營","文案撰寫"],分數:9,建議:"你的經歷與職缺相當契合，建議將最具代表性的作品提前呈現。"}
];

let 目前類別 = "全部";
let 已收藏 = new Set();
const 職缺列表 = document.querySelector("#職缺列表");
const 關鍵字輸入 = document.querySelector("#關鍵字");
const 地點選單 = document.querySelector("#地點篩選");
const 提示框 = document.querySelector("#提示");
const 履歷職缺選單 = document.querySelector("#履歷職缺");

function 顯示職缺() {
  const 關鍵字 = 關鍵字輸入.value.trim();
  const 地點 = 地點選單.value;
  const 篩選後 = 職缺資料.filter(職缺 => {
    const 符合類別 = 目前類別 === "全部" || 職缺.類別 === 目前類別;
    const 符合地點 = 地點 === "全部" || 職缺.地點 === 地點;
    const 符合關鍵字 = `${職缺.公司}${職缺.職稱}${職缺.類別}`.includes(關鍵字);
    return 符合類別 && 符合地點 && 符合關鍵字;
  });
  職缺列表.innerHTML = 篩選後.map((職缺, 索引) => `
    <article class="職缺卡">
      <button class="收藏 ${已收藏.has(職缺.職稱) ? "已收藏" : ""}" data-職缺="${職缺.職稱}" aria-label="收藏職缺">${已收藏.has(職缺.職稱) ? "♥" : "♡"}</button>
      <div class="公司列"><div class="公司圖示" style="background:${職缺.色彩}">${職缺.圖示}</div><p class="公司名">${職缺.公司}</p></div>
      <h3>${職缺.職稱}</h3>
      <div class="職缺資訊"><span>⌖ ${職缺.地點}</span><span>${職缺.型態}</span></div>
      <div class="標籤"><span>${職缺.類別}</span><span>${索引 % 2 ? "歡迎新手" : "熱門職缺"}</span></div>
    </article>`).join("");
  document.querySelector("#無結果").hidden = 篩選後.length > 0;
}

function 顯示提示(文字) {
  提示框.textContent = 文字;
  提示框.classList.add("顯示");
  window.clearTimeout(window.提示計時器);
  window.提示計時器 = window.setTimeout(() => 提示框.classList.remove("顯示"), 2200);
}

function 更新履歷報告() {
  const 目標職缺 = 職缺資料.find(職缺 => 職缺.職稱 === 履歷職缺選單.value);
  document.querySelector("#適合度分數").textContent = 目標職缺.分數;
  document.querySelector("#適合度評語").textContent = 目標職缺.分數 >= 8 ? "很有潛力，繼續保持！" : "再補強亮點，就更出色！";
  document.querySelector("#優化建議").textContent = 目標職缺.建議;
  document.querySelector("#能力標籤").innerHTML = 目標職缺.能力.map(能力 => `<span>${能力}</span>`).join("");
  document.querySelector("#關鍵字標籤").innerHTML = 目標職缺.關鍵字.map(關鍵字 => `<span>${關鍵字}</span>`).join("");
}

document.querySelector("#分類列").addEventListener("click", 事件 => {
  if (事件.target.tagName !== "BUTTON") return;
  document.querySelectorAll("#分類列 button").forEach(按鈕 => 按鈕.classList.remove("分類啟用"));
  事件.target.classList.add("分類啟用");
  目前類別 = 事件.target.dataset.category;
  顯示職缺();
});

document.querySelector("#搜尋按鈕").addEventListener("click", 顯示職缺);
關鍵字輸入.addEventListener("keydown", 事件 => { if (事件.key === "Enter") 顯示職缺(); });
地點選單.addEventListener("change", 顯示職缺);
document.querySelector(".熱門標籤").addEventListener("click", 事件 => {
  if (事件.target.tagName === "BUTTON") { 關鍵字輸入.value = 事件.target.textContent; 顯示職缺(); }
});
職缺列表.addEventListener("click", 事件 => {
  const 按鈕 = 事件.target.closest(".收藏");
  if (!按鈕) return;
  const 職稱 = 按鈕.dataset.職缺;
  if (已收藏.has(職稱)) { 已收藏.delete(職稱); 顯示提示("已從收藏清單移除"); }
  else { 已收藏.add(職稱); 顯示提示("已加入收藏，祝你投遞順利！"); }
  顯示職缺();
});
document.querySelector("#個人按鈕").addEventListener("click", () => 顯示提示(`你目前收藏了 ${已收藏.size} 個職缺`));
履歷職缺選單.innerHTML = 職缺資料.map(職缺 => `<option value="${職缺.職稱}">${職缺.公司}｜${職缺.職稱}</option>`).join("");
履歷職缺選單.addEventListener("change", 更新履歷報告);
document.querySelector("#優化按鈕").addEventListener("click", () => 顯示提示("已根據目標職缺整理履歷優化方向！"));
更新履歷報告();
顯示職缺();
