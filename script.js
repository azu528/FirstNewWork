const 職缺資料 = [
  {公司:"台積電",職稱:"半導體製程工程師",類別:"工程技術",地點:"新竹",型態:"正職職缺",色彩:"#a052aa",圖示:"TS"},
  {公司:"趨勢科技",職稱:"軟體工程師",類別:"工程技術",地點:"台北",型態:"正職職缺",色彩:"#d83b4c",圖示:"T"},
  {公司:"街口支付",職稱:"產品設計師",類別:"設計創意",地點:"台北",型態:"正職職缺",色彩:"#49af92",圖示:"J"},
  {公司:"聯發科技",職稱:"資料分析師",類別:"數據研究",地點:"新竹",型態:"新鮮人招募",色彩:"#e25c29",圖示:"M"},
  {公司:"蝦皮購物",職稱:"電商行銷專員",類別:"商業行銷",地點:"台北",型態:"正職職缺",色彩:"#f26f22",圖示:"S"},
  {公司:"遠端學院",職稱:"社群內容企劃",類別:"人文社會",地點:"遠端",型態:"彈性工時",色彩:"#557fc4",圖示:"R"}
];

let 目前類別 = "全部";
let 已收藏 = new Set();
const 職缺列表 = document.querySelector("#職缺列表");
const 關鍵字輸入 = document.querySelector("#關鍵字");
const 地點選單 = document.querySelector("#地點篩選");
const 提示框 = document.querySelector("#提示");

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
顯示職缺();
