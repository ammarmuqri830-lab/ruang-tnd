// All timestamps are UTC. Only the display is localised to Malaysia.
(() => {
  const host = document.getElementById('ebook');
  if (!host || host.shadowRoot) return;
  const root = host.attachShadow({mode:'open'});
  root.innerHTML = `<link rel="stylesheet" href="/pakej/kedai.css">
<section id="pakej">
<div class="hero"><div class="tag">TEKNOLOGI DAN DIGITAL　 /　 TINGKATAN 1</div>
<h1>Pakej TnD <em>2027</em></h1>
<p>7 e-buku untuk guru dan murid. Rancang PdP, jalankan projek dan rekod perkembangan murid bagi semua 50 SP.</p>
<div class="price"><strong data-price>RM99</strong><span id="offer" hidden>Promosi 7 hari pertama<br>Harga biasa <s>RM99</s> · Jimat RM50</span></div>
<div class="time" hidden><label></label><b role="timer"></b><span></span></div>
<div class="actions"><button class="cta" id="choose">Pilih e-buku dari RM15 ↓</button><button class="play" type="button">▶　Tonton demo</button></div></div>
<div class="shelf"><h2>4 edisi guru, 3 edisi murid</h2><div class="books"><button type="button"><div class="covers"><img loading="lazy" width="520" height="736" style="height:auto" alt="Penyiasat Muda edisi guru" src="/pakej/media/1G.webp"><img loading="lazy" width="520" height="736" style="height:auto" alt="Penyiasat Muda edisi murid" src="/pakej/media/1M.webp"></div><strong>Penyiasat Muda</strong><span>Guru + Murid ⤢</span></button>
<button type="button"><div class="covers"><img loading="lazy" width="520" height="736" style="height:auto" alt="Promo Saji edisi guru" src="/pakej/media/2G.webp"><img loading="lazy" width="520" height="736" style="height:auto" alt="Promo Saji edisi murid" src="/pakej/media/2M.webp"></div><strong>Promo Saji</strong><span>Guru + Murid ⤢</span></button>
<button type="button"><div class="covers"><img loading="lazy" width="520" height="736" style="height:auto" alt="Adiwira Digital edisi guru" src="/pakej/media/3G.webp"><img loading="lazy" width="520" height="736" style="height:auto" alt="Adiwira Digital edisi murid" src="/pakej/media/3M.webp"></div><strong>Adiwira Digital</strong><span>Guru + Murid ⤢</span></button>
<button type="button"><div class="covers"><img loading="lazy" width="520" height="736" style="height:auto" alt="Mission X edisi guru" src="/pakej/media/4G.webp"></div><strong>Mission X</strong><span>Bonus eksklusif ⤢</span></button></div></div>
<h2 style="margin-left:5%">Bonus pakej lengkap sahaja</h2><div class="bonus"><div><b>15</b>permainan mini</div><div><b>20</b>aktiviti PAK21</div><div><b>135</b>soalan berserta skema</div><div><b>Excel PBD</b>50 murid setiap kelas</div></div>
<div id="order"><h2>Pilih pembelian anda</h2>
<div class="choices">
<label><input type="radio" name="plan" value="one"><strong>RM15</strong><b>Satu e-buku</b><small>Pilih satu tajuk dan satu edisi.</small></label>
<label><input type="radio" name="plan" value="pair"><strong>RM30</strong><b>Set guru + murid</b><small>Dua edisi bagi tajuk yang sama.</small></label>
<label><input type="radio" name="plan" value="all" checked><strong data-price>RM99</strong><b>Pakej lengkap</b><small>7 e-buku termasuk Mission X dan semua bonus.</small></label>
</div>
<div class="inputs" hidden><select aria-label="Tajuk buku" id="title"><option>Buku 01 – Penyiasat Muda</option><option>Buku 02 – Promo Saji</option><option>Buku 03 – Adiwira Digital</option></select><select id="edition" aria-label="Edisi"><option>Edisi Guru</option><option>Edisi Murid</option></select></div>
<div class="bottom"><b id="soon" hidden></b><p><b id="summary"></b><br>Tempahan melalui WhatsApp. Sahkan pilihan dan cara pembayaran dengan Cikgu Ammar. Bahan digital sahaja.</p><a class="cta wa" target="_blank" rel="noopener noreferrer"><span></span><small>017-592 1943</small></a></div></div></section>
<dialog id="pop" aria-labelledby="heading"><div><strong id="heading"></strong><button id="close">Tutup ×</button></div><div id="media"></div></dialog>
`;
  const find = selector => root.querySelector(selector);
  const popup = find('#pop'), media = find('#media');
  function show(title, node) {
    find('#heading').textContent = title;
    media.replaceChildren(node);
    popup.showModal();
  }
  root.querySelectorAll('.books button').forEach(btn => {
    btn.onclick = () => {
      const fragment = document.createDocumentFragment();
      btn.querySelectorAll('img').forEach(original => {
        const image = new Image();
        image.src = original.src;
        image.alt = original.alt;
        fragment.append(image);
      });
      show(btn.querySelector('strong').textContent, fragment);
    };
  });
  find('.play').onclick = () => {
    const video = document.createElement('video');
    video.src = '/pakej/media/demo.mp4';
    video.playsInline = video.muted = video.controls = true;
    show('Demo pakej • Rakaman skrin', video);
    video.play().catch(()=>{});
  };
  find('#close').onclick = () => popup.close();
  popup.onclose = () => media.replaceChildren();
  find('#choose').onclick = () => {
    find('#order').scrollIntoView({block:'start'});
    find(':checked').focus({preventScroll:true});
  };
  let offset = 0, start = NaN, lastPrice, lastPhase;
  const day = new Intl.DateTimeFormat('ms-MY',{timeZone:'Asia/Kuala_Lumpur',day:'numeric',month:'long',year:'numeric'});
  const hour = new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kuala_Lumpur',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  const stampMY = t => day.format(t) + ' · ' + hour.format(t) + ' MYT';
  const now = () => Date.now() + offset;
  function updateOrder() {
    const plan = find('input:checked').value;
    const title = find('#title'), edition = find('#edition');
    find('.inputs').hidden = plan === 'all';
    edition.hidden = plan !== 'one';
    const price = plan === 'all' ? lastPrice : plan === 'one' ? 15 : 30;
    const choice = plan === 'all' ? 'Pakej lengkap TnD 2027 (7 e-buku dan bonus)' :
      title.value + ' • ' + (plan === 'pair' ? 'Set Guru + Murid' : edition.value);
    find('#summary').textContent = choice;
    const locked = now() < start;
    find('.wa').hidden = locked;
    find('.bottom p').hidden = locked;
    find('#soon').hidden = !locked;
    if (locked) {
      find('.wa').removeAttribute('href');
      find('#soon').textContent = 'Tempahan WhatsApp dibuka pada ' + stampMY(start) + '.';
      return;
    }
    find('.wa span').textContent = 'Tempah RM' + price + ' melalui WhatsApp ↗';
    find('.wa').href = 'https://wa.me/60175921943?text=' + encodeURIComponent(
      'Salam Cikgu Ammar, saya ingin menempah ' + choice + ' pada harga RM' + price + '. Boleh kongsikan cara pembayaran?');
  }
  root.addEventListener('change', updateOrder);
  const time = find('.time'), duration = 7 * 86400000;
  function tick() {
    if (!Number.isFinite(start)) return;
    const current = now(), end = start + duration;
    const waiting = current < start;
    if (host.hidden) {
      host.hidden = false;
      document.getElementById('ebookNav').hidden = false;
      if (location.hash === '#ebook') host.scrollIntoView();
      if (location.hash === '#peta-sp') document.getElementById('peta-sp')?.scrollIntoView({behavior:'instant'});
    }
    const promo = current < end, price = promo ? 49 : 99;
    const phase = waiting ? 'waiting' : promo ? 'launch' : 'regular';
    if (phase !== lastPhase) {
      lastPhase = phase;
      find('#order h2').textContent = waiting ? 'Pilihan harga' : 'Pilih pembelian anda';
      find('#choose').textContent = waiting ? 'Lihat harga dari RM15 ↓' : 'Pilih e-buku dari RM15 ↓';
      find('#offer').innerHTML = (waiting ? 'Harga pelancaran' : 'Promosi 7 hari pertama') + '<br>Harga biasa <s>RM99</s> · Jimat RM50';
      find('.time span').innerHTML = 'Mula · ' + stampMY(start) + '<br>Tamat · ' + stampMY(end);
      lastPrice = price;
      root.querySelectorAll('[data-price]').forEach(el => el.textContent = 'RM' + price);
      time.hidden = find('#offer').hidden = !promo;
      updateOrder();
    }
    if (!promo) {find('[role=timer]').textContent = ''; return;}
    const s = Math.ceil(((waiting ? start : end)-current)/1000);
    find('.time label').textContent = waiting ? 'Jualan dibuka dalam' : 'Promosi tamat dalam';
    const two = x => String(Math.floor(x)%60).padStart(2,'0');
    find('[role=timer]').textContent = (s>=86400 ? Math.floor(s/86400)+' hari ' : '')+String(Math.floor(s/3600)%24).padStart(2,'0')+' jam '+two(s/60)+' min '+two(s)+' saat';
  }
  find('.wa').addEventListener('click', event => {
    const previous = lastPrice;
    tick();
    if (now() < start || previous !== lastPrice) event.preventDefault();
  });
  async function sync() {
    try {
      const response = await fetch('/pakej/promosi.json', {cache:'no-store'});
      if (!response.ok) return;
      const stamp = Date.parse(response.headers.get('Date'));
      const config = await response.json();
      if (Number.isFinite(stamp)) offset = stamp - Date.now();
      start = Date.parse(config.mula);
      tick();
    } catch { /* Keep the free site available offline. */ }
  }
  sync();
  setInterval(tick,1000);
  window.addEventListener('online', sync);
  document.addEventListener('visibilitychange',()=>{ if(!document.hidden){ tick(); sync(); } });
})();
