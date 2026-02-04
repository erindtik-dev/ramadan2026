const calendar = document.getElementById("calendar");
const modal = document.getElementById("dayModal");

const cities = {
  tirana: { syfyr:"05:10", iftar:"17:40", fajr:"05:20", maghrib:"17:42" },
  durres: { syfyr:"05:12", iftar:"17:42", fajr:"05:22", maghrib:"17:44" },
  shkoder:{ syfyr:"05:05", iftar:"17:35", fajr:"05:15", maghrib:"17:37" },
  prishtina:{ syfyr:"05:00", iftar:"17:30", fajr:"05:10", maghrib:"17:32" }
};

const duas = [
  "O Allah, prano agjërimin tim dhe më fal.",
  "O Zot, më pastro zemrën dhe më forco besimin.",
  "O Allah, më mëshiro mua dhe familjen time.",
  "O Zot, më udhëzo drejt asaj që të kënaq Ty.",
  "O Allah, më jep durim dhe qetësi.",
  "O Zot, më fal gabimet e mia të fshehta dhe të dukshme."
];

// krijimi i 30 ditëve
for (let i = 1; i <= 30; i++) {
  const d = document.createElement("div");
  d.textContent = i;
  d.onclick = () => openDay(i);
  calendar.appendChild(d);
}

function openDay(day) {
  const city = document.getElementById("citySelect").value;
  const data = cities[city];

  document.getElementById("dayTitle").innerText = "Dita " + day;
  document.getElementById("syfyr").innerText = data.syfyr;
  document.getElementById("iftar").innerText = data.iftar;
  document.getElementById("fajr").innerText = data.fajr;
  document.getElementById("maghrib").innerText = data.maghrib;
  document.getElementById("dua").innerText = duas[(day-1) % duas.length];

  modal.style.display = "flex";
}

modal.onclick = () => {
  modal.style.display = "none";
};

// audio
const audio = document.getElementById("duaAudio");
function toggleAudio(){
  audio.paused ? audio.play() : audio.pause();
}
