let mandiData = {};

fetch("/data/kanpur.json?ts=" + Date.now())
  .then(r => {
    if(!r.ok) throw new Error("Failed to load mandi data");
    return r.json();
  })
  .then(data => {
    mandiData = data;
    showCrop("wheat", document.querySelector('.mandi-tabs button'));
  })
  .catch(err => console.error(err));

function decodeHTML(str){
  const t = document.createElement("textarea");
  t.innerHTML = str;
  return t.value;
}

function timeAgo(dateStr){
  const d = new Date(dateStr);
  const now = new Date();

  const sameDay = d.toDateString() === now.toDateString();
  const hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2,"0");
  const time = hours + ":" + minutes;

  if(sameDay) return "आज " + time + " अपडेट हुआ";

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if(d.toDateString() === yesterday.toDateString()) return "कल " + time + " अपडेट हुआ";

  const days = Math.floor((now - d) / 86400000);
  return days + " दिन पहले अपडेट हुआ";
}

function showCrop(key, btn){
  const d = mandiData[key];
  if(!d) return;

  const avg = Math.round((d.min + d.max) / 2);

  const rateEl = document.getElementById('todayRate');
  rateEl.classList.remove("pulse");
  void rateEl.offsetWidth;
  rateEl.classList.add("pulse");

  document.getElementById('todayRate').innerHTML = decodeHTML("₹ " + d.today + " / <b>q</b>");
  document.getElementById('cropTitle').innerText = decodeHTML(d.name + " - कानपुर मंडी");
  document.getElementById('minRate').innerText = d.min;
  document.getElementById('maxRate').innerText = d.max;
  document.getElementById('avgRate').innerText = avg;

  const upEl = document.getElementById('lastUpdated');
  upEl.innerText = decodeHTML("Update: " + timeAgo(d.updated));

  const trendEl = document.getElementById('trendArrow');
  const diff = d.today - d.yesterday;

  if(diff > 0){
    trendEl.innerText = decodeHTML("₹ +" + diff + " की बढ़ोतरी");
    trendEl.className = "trend up";
  } else if(diff < 0){
    trendEl.innerText = decodeHTML("₹ " + Math.abs(diff) + " की गिरावट");
    trendEl.className = "trend down";
  } else {
    trendEl.innerText = decodeHTML("कोई बदलाव नहीं");
    trendEl.className = "trend flat";
  }

  document.querySelectorAll('.mandi-tabs button').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  }
