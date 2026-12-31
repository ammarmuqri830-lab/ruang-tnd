// All timestamps are UTC. Only the display is localised to Malaysia.
(() => {
  const host = document.getElementById('ebook');
  if (!host || host.shadowRoot) return;
  const root = host.attachShadow({mode:'open'});
  root.innerHTML = `<link rel="stylesheet" href="/pakej/kedai.css?v=g03">
<section id="pakej">
<div class="hero"><div class="tag">TEKNOLOGI DAN DIGITAL　 /　 TINGKATAN 1</div>
<h1>Pakej TnD <em>2027</em></h1>
<p>7 e-buku untuk guru dan murid. Rancang PdP, jalankan projek dan rekod perkembangan murid bagi semua 50 SP.</p>
<div class="price"><strong data-price>RM99</strong><span id="offer" hidden>Promosi 7 hari pertama<br>Harga biasa <s>RM99</s> · Jimat RM50</span></div>
<div class="time" hidden><label></label><b role="timer"></b><span></span></div>
<div class="actions"><button class="cta" id="choose">Pilih e-buku dari RM15 ↓</button><button class="play" type="button">▶　Tonton demo</button></div><a class="ask27 top27" target="_blank" rel="noopener noreferrer" href="https://wa.me/60175921943?text=Salam%20Cikgu%20Ammar%2C%20saya%20ingin%20bertanya%20tentang%20pakej%20TnD%202027.%20Soalan%20saya%3A%20">Tanya Cikgu Ammar di WhatsApp ↗</a></div>
<div class="shelf"><h2>4 edisi guru, 3 edisi murid</h2><div class="books"><button type="button"><div class="covers"><img loading="lazy" width="520" height="736" style="height:auto" alt="Penyiasat Muda edisi guru" src="/pakej/media/1G.webp"><img loading="lazy" width="520" height="736" style="height:auto" alt="Penyiasat Muda edisi murid" src="/pakej/media/1M.webp"></div><strong>Penyiasat Muda</strong><span>Guru + Murid ⤢</span></button>
<button type="button"><div class="covers"><img loading="lazy" width="520" height="736" style="height:auto" alt="Promo Saji edisi guru" src="/pakej/media/2G.webp"><img loading="lazy" width="520" height="736" style="height:auto" alt="Promo Saji edisi murid" src="/pakej/media/2M.webp"></div><strong>Promo Saji</strong><span>Guru + Murid · 5 poster ⤢</span></button>
<button type="button"><div class="covers"><img loading="lazy" width="520" height="736" style="height:auto" alt="Adiwira Digital edisi guru" src="/pakej/media/3G.webp"><img loading="lazy" width="520" height="736" style="height:auto" alt="Adiwira Digital edisi murid" src="/pakej/media/3M.webp"></div><strong>Adiwira Digital</strong><span>Guru + Murid ⤢</span></button>
<button type="button"><div class="covers"><img loading="lazy" width="520" height="736" style="height:auto" alt="Mission X edisi guru" src="/pakej/media/4G.webp"></div><strong>Mission X</strong><span>Bonus eksklusif ⤢</span></button></div></div>
<h2 style="margin-left:5%">Bonus pakej lengkap sahaja</h2><div class="bonus"><div><b>15</b>permainan mini</div><div><b>20</b>aktiviti PAK21</div><div><b>135</b>soalan berserta skema</div><div><b>Excel PBD</b>50 murid setiap kelas</div></div>
<div class="extra27 baru27"><h2>Kemas kini edisi guru</h2><p>7 e-buku, 644 halaman. Empat edisi guru kini dilengkapi panduan pelaksanaan projek, contoh aktiviti dan bahan sokongan.</p>
<div class="kad27"><section><small>BUKU 01 · 93 HALAMAN</small><h3>Penyiasat Muda</h3><ul><li>Sembilan misi baik pulih dengan panduan 60 minit</li><li>Analisis aset dalam Excel</li><li>Templat laporan dalam Word</li></ul></section>
<section><small>BUKU 02 · 90 HALAMAN</small><h3>Promo Saji</h3><ul><li>Contoh aktiviti hidangan dan kiraan kos</li><li>Ujian iklan dengan rekod Excel</li><li>5 contoh poster dan 3 label</li></ul></section>
<section><small>BUKU 03 · 82 HALAMAN</small><h3>Adiwira Digital</h3><ul><li>Projek Scratch dari kosong hingga pelancaran</li><li>Lima permainan dan aktiviti interaktif</li><li>Panduan membuka permainan secara bergambar</li></ul></section>
<section><small>BONUS PAKEJ LENGKAP · 172 HALAMAN</small><h3>Mission X</h3><ul><li>Cabaran Tiga Stesen dengan kad cetak dan jawapan</li><li>Bank soalan KBAT dan aktiviti PAK21</li><li>Kit pengurusan projek dan Excel PBD 50 SP</li></ul></section></div>
<p>Bahan sokongan bebas dan bukan penerbitan rasmi KPM.</p></div><div class="extra27"><h2>Pratonton bahan</h2>
<div class="samples27"><button data-page="1G"><img loading="lazy" alt="" src="/pakej/media/contoh1G.webp">Panduan guru ↗</button><button data-page="1M"><img loading="lazy" alt="" src="/pakej/media/contoh1M.webp">Latihan murid ↗</button></div>
<button id="game27">Tonton permainan Jejak Bintang ▶</button>
<details><summary>Pratonton Excel PBD · Simulasi</summary><p>Simulasi ini menunjukkan cara tab Kelas mengira liputan semakan seorang murid rekaan. Pilih status satu SP untuk melihat kesannya pada liputan semakan.</p>
<label>SP 1.1.1 · Aina <select id="sim27"><option value="">Belum direkod</option><option value="S">S · Semakan selesai</option><option value="B">B · Perlu bimbingan</option><option value="A">A · Amali tertangguh</option></select></label><output id="result27" aria-live="polite">0 daripada 50 SP disemak · 0%</output><p>Simulasi sahaja. Kod S dan B dikira sebagai disemak. Guru menentukan tahap penguasaan.</p></details>
<details><summary>Isi kandungan tujuh e-buku</summary><p>Buku 01 hingga 03 masing-masing mempunyai edisi guru dan edisi murid. Pilih tajuk di bawah untuk melihat unit.</p><div id="toc27"></div></details>
<h2>Cara membeli</h2><ol><li>Pilih pakej, kemudian tekan butang tempahan WhatsApp apabila jualan dibuka.</li><li>Semak mesej dan hantar kepada Cikgu Ammar di 017-592 1943.</li><li>Sahkan jumlah, cara bayaran serta cara dan masa penghantaran sebelum membayar. Selepas bayaran disahkan, terima fail digital melalui kaedah yang dipersetujui.</li></ol>
</div><div id="order"><h2>Pilih pembelian anda</h2>
<div class="choices">
<label><input type="radio" name="plan" value="one"><strong>RM15</strong><b>Satu e-buku</b><small>Pilih satu tajuk dan satu edisi.</small></label>
<label><input type="radio" name="plan" value="pair"><strong>RM30</strong><b>Set guru + murid</b><small>Dua edisi bagi tajuk yang sama.</small></label>
<label><input type="radio" name="plan" value="all" checked><strong data-price>RM99</strong><b>Pakej lengkap</b><small>7 e-buku termasuk Mission X dan semua bonus.</small></label>
</div>
<div class="inputs" hidden><select aria-label="Tajuk buku" id="title"><option>Buku 01 – Penyiasat Muda</option><option>Buku 02 – Promo Saji</option><option>Buku 03 – Adiwira Digital</option></select><select id="edition" aria-label="Edisi"><option>Edisi Guru</option><option>Edisi Murid</option></select></div>
<div class="bottom"><b id="soon" hidden></b><p><b id="summary"></b><br>Tempahan melalui WhatsApp. Sahkan pilihan, bayaran dan penghantaran dengan Cikgu Ammar. Bahan digital sahaja.</p><a class="cta wa" target="_blank" rel="noopener noreferrer"><span></span><small>017-592 1943</small></a></div></div><div class="extra27"><h2>Soalan lazim</h2>
<details><summary>Adakah saya akan menerima buku bercetak?</summary><p>Anda menerima bahan digital. Anda boleh mencetak bahan untuk kelas sendiri. Fail digital untuk kegunaan pembeli sahaja dan tidak boleh diedarkan atau dijual semula.</p></details>
<details><summary>Bagaimana saya membayar dan menerima fail?</summary><p>Tempahan dan pertanyaan dibuat melalui WhatsApp Cikgu Ammar. Sahkan kaedah bayaran, sebarang caj dan penghantaran sebelum membayar. Laman ini tidak memproses bayaran atau menghantar fail secara automatik.</p></details>
<details><summary>Adakah bayaran sekali sahaja?</summary><p>Harga yang dipaparkan ialah harga bagi pilihan tempahan anda. Tiada langganan automatik melalui laman ini. Sahkan terma bayaran dengan Cikgu Ammar di WhatsApp.</p></details>
<details><summary>Bolehkah saya menggunakan telefon?</summary><p>Ya. E-buku PDF boleh dibuka terus pada telefon tanpa mengekstrak ZIP. Gunakan pembaca PDF yang menyokong borang untuk menyimpan jawapan. Komputer disyorkan untuk aktiviti interaktif dan Microsoft Excel.</p></details>
<details><summary>Apakah yang ada dalam fail ZIP?</summary><p>Setiap pembelian disertakan ZIP dengan salinan e-buku dan halaman pelancar MULA.html. Bahan tambahan bergantung pada edisi: Excel, Word atau projek Scratch untuk edisi guru, dan permainan interaktif untuk Buku 03. Edisi murid Buku 01 dan Buku 02 mengandungi e-buku sahaja. Pautan ZIP dibuka dengan akaun Google yang menggunakan e-mel pembelian anda.</p></details>
<details><summary>Perlukah saya sentiasa dalam talian?</summary><p>PDF yang telah disimpan boleh dibaca tanpa internet. Pautan web, peta 50 SP dan WhatsApp memerlukan internet.</p></details>
<details><summary>Adakah Mission X dijual berasingan?</summary><p>Buku 04 ialah bonus edisi guru untuk pakej lengkap sahaja. Pilihan RM15 dan RM30 meliputi Buku 01 hingga 03.</p></details>
<h2>Kenali Cikgu Ammar</h2><p>Ammar Muqri (Cikgu Ammar) membangunkan Ruang TnD untuk membantu guru merancang PdP dan murid Tingkatan 1 meneroka teknologi melalui tiga projek. Nota dan latihan disusun dengan merujuk Dokumen Kurikulum Teknologi dan Digital Tingkatan 1 terbitan KPM.</p><p>Ruang TnD ialah inisiatif pendidikan bebas. Untuk menyemak padanan unit dengan standard pembelajaran, lihat peta 50 SP di bawah.</p><a class="ask27" target="_blank" rel="noopener noreferrer" href="https://wa.me/60175921943?text=Salam%20Cikgu%20Ammar%2C%20saya%20ingin%20bertanya%20tentang%20pakej%20TnD%202027.%20Soalan%20saya%3A%20">Tanya Cikgu Ammar di WhatsApp ↗</a></div></section>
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
  const banners = document.querySelectorAll('.sale27');
  function tick() {
    if (!Number.isFinite(start)) return;
    const current = now(), end = start + duration;
    const waiting = current < start;
    if (host.hidden) {
      host.hidden = false;
      banners.forEach(a=>a.hidden=false);
      document.getElementById('shopDock').hidden=false;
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
    banners.forEach(a=>{
      if(a.dataset.phase!==phase){
        a.dataset.phase=phase;
        a.querySelector('b').innerHTML=promo?'<s>RM99</s> RM49':'RM99';
        a.querySelector('small').textContent='Pakej lengkap';
      }
    });
    if (!promo) {find('[role=timer]').textContent = ''; return;}
    const s = Math.ceil(((waiting ? start : end)-current)/1000);
    find('.time label').textContent = waiting ? 'Jualan dibuka dalam' : 'Promosi tamat dalam';
    const two = x => String(Math.floor(x)%60).padStart(2,'0');
    find('[role=timer]').textContent = (s>=86400 ? Math.floor(s/86400)+' hari ' : '')+String(Math.floor(s/3600)%24).padStart(2,'0')+' jam '+two(s/60)+' min '+two(s)+' saat';
    banners.forEach(a=>a.querySelector('small').textContent=(waiting?'Dibuka dalam ':'Tamat dalam ')+String(Math.floor(s/3600)).padStart(2,'0')+':'+two(s/60)+':'+two(s));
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
  const sample27=root.querySelectorAll('[data-page]');
  sample27.forEach(btn=>btn.onclick=()=>{
    const img=new Image();
    img.src=btn.querySelector('img').src;
    img.className='big27';
    img.alt='Penyiasat Muda • '+btn.innerText;
    show('Buku 01 · '+btn.innerText.slice(0,-2),img);
  });
  find('#game27').onclick=()=>{find('.play').click();find('video').currentTime=5};
  find('#sim27').onchange=e=>{
    const n=['B','S'].includes(e.target.value)?1:0;
    find('#result27').textContent=n+' daripada 50 SP disemak · '+(n*2)+'%';
  };
  const index27=['Jejak kerosakan|Pelan baik pulih|Uji dan nilai|Reka dengan AI|Laporan projek','Pilihan makanan|Resipi dan media|Hidangan dan promosi|Inovasi pemakanan|Suara pengguna','Kenali permainan|Dokumen reka bentuk permainan|Kod dan ralat|Panduan dan pelancaran|Ujian pengguna','Bank permainan mini TnD|Bank aktiviti PAK21|Bank soalan dan cabaran KBAT|Kit PBD dan pengurusan projek'];
  root.querySelectorAll('.books button').forEach((btn,i)=>{
    const d=document.createElement('details'),h=document.createElement('summary');
    h.textContent='0'+(i+1)+' · '+btn.querySelector('strong').textContent+(i===3?' (bonus guru)':'');
    d.append(h);
    index27[i].split('|').forEach((title,k)=>{
      const p=document.createElement('p');p.textContent=(i+1)+'.'+(k+1)+'  '+title;d.append(p);
    });
      if(i===1){
        const info=document.createElement('p');
        info.textContent='Galeri dalam kedua-dua edisi • 5 contoh poster promosi makanan, 3 label untuk digunting, papan cerita video 15 saat, templat boleh taip dan rubrik 10 markah.';
        d.append(info);
      }
      const isi27=document.createElement('p');
      isi27.textContent=['Edisi Guru 93 halaman • Edisi Murid 66 halaman','Edisi Guru 90 halaman • Edisi Murid 75 halaman','Edisi Guru 82 halaman • Edisi Murid 66 halaman','Edisi Guru 172 halaman'][i];
      h.after(isi27);
      find('#toc27').append(d);
  });

  sync();
  setInterval(tick,1000);
  window.addEventListener('online', sync);
  document.addEventListener('visibilitychange',()=>{ if(!document.hidden){ tick(); sync(); } });
})();
