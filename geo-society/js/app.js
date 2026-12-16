const avaliacoes=()=>{
 const link=CFG.linkAvaliacoes||CFG.maps;
 const cards=REVIEWS.map(r=>`<figure class="card" style="margin:0"><div style="display:flex;align-items:center;gap:12px">${r.foto?`<img src="${r.foto}" alt="" width="44" height="44" loading="lazy" style="border-radius:50%;flex:none">`:""}<div><strong style="color:var(--tx)">${esc(r.nome)}</strong><div class="hl" aria-label="${r.nota} de 5 estrelas">${"★".repeat(r.nota)}${"☆".repeat(5-r.nota)}</div></div></div><blockquote style="margin:12px 0 0;padding:0">${esc(r.texto)}</blockquote></figure>`).join("");
 return `<div style="margin-top:40px"><h3>Comentários do <span class="hl">Google</span></h3><div class="grid g3" style="margin-top:16px">${cards}</div><div class="row"><a class="btn s" href="${link}" target="_blank" rel="noopener">Ver todos os comentários</a></div></div>`;
};
const enviar=(form,url)=>{
 try{const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove()}catch(x){}
 let m=form.querySelector(".ok");if(!m){m=document.createElement("p");m.className="ok sub";m.setAttribute("role","status");form.appendChild(m)}
 m.innerHTML=`Abrindo o WhatsApp… Se não abrir, <a class="hl" style="text-decoration:underline;font-weight:600" href="${url}" target="_blank" rel="noopener">toque aqui para enviar</a>.`;
};
const wa=t=>`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(t)}`;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LOGO=`<img src="${IMG.logo}" alt="Geo Futebol Society" width="161" height="190" style="display:block;margin:0 auto">`;$("#lg").src=IMG.logo;

const home=()=>`
<section class="hero" style="background:linear-gradient(rgba(14,15,17,.82),var(--bg) 92%),url(${IMG.noite}) center 40%/cover"><div class="wrap"><div class="logo">${LOGO}</div>
<h1>O seu jogo merece um <span class="hl">lugar à altura.</span></h1>
<p>5 quadras, 6 churrasqueiras, salão de festas e lojinha no mesmo endereço. A melhor estrutura da região.</p>
<div class="row" style="justify-content:center"><a class="btn p" href="#reservas">Reservar quadra</a><a class="btn s" href="${wa('Olá! Vim pelo site da Geo Society.')}" target="_blank" rel="noopener">Falar no WhatsApp</a></div></div></section>
<section class="alt"><div class="wrap"><h2>Sobre as <span class="hl">quadras</span></h2>
<p style="max-width:640px">Quadras de society bem cuidadas, com tudo para o seu jogo acontecer do começo ao fim, perto de casa.</p>
<div class="grid g2" style="margin:24px 0;align-items:center"><img class="ph" style="aspect-ratio:4/5" loading="lazy" decoding="async" src="${IMG.noite}" alt="Vista aérea das quadras da Geo Society à noite, com iluminação"><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(180px,1fr))"><div class="card"><h3>5 quadras</h3><p>Society para jogos e campeonatos.</p></div><div class="card"><h3>Iluminação</h3><p>Jogue também à noite.</p></div><div class="card"><h3>Estacionamento</h3><p>Chegue e estacione sem estresse.</p></div><div class="card"><h3>Estrutura completa</h3><p>Churrasqueiras, salão e lojinha.</p></div></div></div>
<div class="grid g3"><img class="ph" loading="lazy" decoding="async" src="${IMG.q}" alt="Quadra de society com grama sintética"><img class="ph" loading="lazy" decoding="async" src="${IMG.c1}" alt="Área de churrasqueira com forno de tijolos"><img class="ph" loading="lazy" decoding="async" src="${IMG.c2}" alt="Salão coberto com churrasqueira"></div></div></section>
<section><div class="wrap"><h2><span class="hl">Eventos</span></h2><p style="max-width:640px">Aniversários, confraternizações, churrascos e campeonatos. Nós cuidamos do espaço, você curte a festa.</p><div class="row"><a class="btn p" href="#eventos">Ver eventos</a></div></div></section>
<section class="alt" id="escolinha"><div class="wrap"><h2>Escolinha de <span class="hl">futebol</span></h2>
<div class="card" style="display:grid;gap:20px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));align-items:center;margin-top:16px">
<div style="text-align:center"><img src="${IMG.escola}" alt="Escudo Meninos da Vila Santos Academy, unidade Liviero" width="168" height="164" loading="lazy" style="border-radius:50%;max-width:100%;height:auto"><h3 style="margin-top:12px">Meninos da Vila Santos Academy</h3><span class="tag">Escola Oficial do Santos FC</span></div>
<div><p style="margin-top:0">Aulas de futebol para crianças e jovens de <strong style="color:var(--tx)">3 a 16 anos</strong>, com turmas de manhã, tarde, noite e aos sábados.</p>
<ul class="ck"><li>Unidade Liviero</li><li>Idades: 3 a 16 anos</li><li>Manhã, tarde, noite e sábados</li><li>R. Francisco Pedroso de Toledo, 555, Quadra 1, Vila Liviero, São Paulo - SP, 04185-150</li></ul>
<div class="row"><a class="btn p" href="${wa('Olá! Quero saber mais sobre a escolinha Meninos da Vila Santos Academy.')}" target="_blank" rel="noopener">Saiba mais pelo WhatsApp</a><a class="btn s" href="https://instagram.com/meninosdavila.liviero" target="_blank" rel="noopener">Ver no Instagram</a></div></div></div></div></section>
<section id="como-chegar"><div class="wrap"><h2>Como <span class="hl">chegar</span></h2>
<p style="max-width:640px;margin:0">Fica na saída 13 da Rodovia Anchieta, na Vila Liviero.</p>
<div class="gm">
<a class="gtile" href="${CFG.maps}" target="_blank" rel="noopener" aria-label="Abrir a Geo Society no Google Maps"><div class="gmapbox"><svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%"><rect width="300" height="220" fill="#1b2233"/><g stroke="#2d3750" stroke-width="3" fill="none"><path d="M0 40L300 90"/><path d="M0 120L300 160"/><path d="M60 0L90 220"/><path d="M170 0L210 220"/><path d="M0 190L300 200"/><path d="M240 0L300 60"/></g><path d="M0 160C80 120 140 190 300 110" stroke="#3a4a6b" stroke-width="10" fill="none"/></svg><span class="glabel">Geo Society</span><span class="gpin"><svg width="34" height="46" viewBox="0 0 24 34" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 22 12 22s12-13 12-22C24 5.400 18.600 0 12 0z" fill="#ea4335"/><circle cx="12" cy="12" r="4.500" fill="#7a1b14"/></svg></span></div><div class="gaddr">${esc(CFG.endereco)}</div></a>
<a class="card gcard" href="${CFG.maps}" target="_blank" rel="noopener"><h3>Horário</h3><p class="big" style="font-size:28px">Funcionamento</p><span class="sub">${esc(CFG.horario)}</span></a>
<div class="card gcard"><h3>Horários de pico</h3><div class="bars" role="img" aria-label="Movimento típico, das 14h às 22h, com pico no início da noite"><i style="height:22%"></i><i style="height:28%"></i><i style="height:36%"></i><i style="height:48%"></i><i class="pk" style="height:62%"></i><i class="pk" style="height:78%"></i><i class="pk" style="height:92%"></i><i style="height:70%"></i><i style="height:46%"></i></div><span class="sub" style="display:flex;justify-content:space-between"><span>14:00</span><span>22:00</span></span></div>
<a class="card gcard gwide" href="${CFG.linkAvaliacoes||CFG.maps}" target="_blank" rel="noopener"><h3>Avaliações</h3><div style="display:flex;align-items:center;gap:12px"><p class="big" style="font-size:48px">${esc(CFG.nota)}</p><span class="stars" style="--p:${Math.round(parseFloat(CFG.nota.replace(",","."))*20)}%" aria-hidden="true">★★★★★</span></div><span class="sub">${esc(CFG.totalAvaliacoes)} avaliações no Google</span></a>
</div>
<div class="row"><a class="btn p" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CFG.mapaBusca)}" target="_blank" rel="noopener">Traçar rota</a><a class="btn s" href="${CFG.maps}" target="_blank" rel="noopener">Abrir no Google Maps</a></div>
${avaliacoes()}</div></section>
<section class="alt"><div class="wrap"><div class="grid g3">
<a class="card short" href="#reservas"><h3>Reservar</h3><p>Quadra, churrasqueira ou salão.</p></a>
<a class="card short" href="#lojinha"><h3>Lojinha</h3><p>Chuteiras e material esportivo.</p></a>
<a class="card short" href="#eventos"><h3>Eventos</h3><p>Festas, campeonatos e mais.</p></a></div></div></section>`;

const reservas=()=>`
<section><div class="wrap"><h2><span class="hl">Reservas</span></h2><p>Escolha o espaço, preencha e envie. Abrimos o WhatsApp com tudo pronto.</p>
<div class="tabs" id="tabs">${["Quadra","Churrasqueira","Salão de festas"].map((t,i)=>`<button class="chip${i?"":" on"}" data-t="${t}">${t}</button>`).join("")}</div>
<div class="grid g2" style="align-items:start">
<form class="card" id="fr"><label for="n">Nome</label><input id="n" required autocomplete="name">
<label for="w">Seu WhatsApp</label><input id="w" type="tel" required inputmode="tel" autocomplete="tel">
<label for="t">Tipo de reserva</label><select id="t"><option>Quadra</option><option>Churrasqueira</option><option>Salão de festas</option></select>
<div class="two"><div><label for="d">Data</label><input id="d" type="date" required></div><div><label for="h">Horário</label><input id="h" type="time" required></div></div>
<label for="o">Observações</label><textarea id="o"></textarea>
<div class="row"><button class="btn p" type="submit">Enviar pelo WhatsApp</button></div></form>
<div class="card"><h3>Informações úteis</h3><ul class="ck"><li>Valores: Consulte o valor</li><li>Capacidade de cada espaço: [PREENCHER]</li><li>O que está incluso: [PREENCHER]</li><li>Política de cancelamento: [PREENCHER]</li></ul></div></div></div></section>`;

let filtro="Todas";
const cards=()=>PRODUTOS.filter(p=>p.imagem).filter(p=>filtro==="Todas"||p.categoria===filtro||(filtro==="Edição limitada"&&p.selo==="Edição limitada")).map(p=>`
<article class="card prod"><div class="ph" ${(p.imagem)?`style="background:#f4f4f4 url('${esc(p.imagem)}') center/cover no-repeat"`:""}>${(p.imagem)?"":"Foto em breve"}${p.selo?`<span class="tag">${esc(p.selo)}</span>`:""}</div>
<h3>${esc(p.nome)}</h3>${p.descricao?`<p class="sub" style="margin:0">${esc(p.descricao)}</p>`:""}<span class="sub">Society · ${esc(p.categoria)} · Tamanhos: ${esc(p.tamanhos)}</span><span class="price">${p.preco?esc(p.preco):"Consulte o valor"}</span>
<div class="row" style="margin-top:10px"><a class="btn p" style="width:100%" target="_blank" rel="noopener" href="${wa(`Olá! Tenho interesse na chuteira ${p.nome}. Está disponível? Qual o tamanho?`)}">Consultar no WhatsApp</a></div></article>`).join("")||`<p>Nenhum produto nesta categoria ainda.</p>`;
const lojinha=()=>`<section><div class="wrap"><h2>Lojinha <span class="hl">Geo</span></h2><p>Chuteiras só de society, para infantil e adulto.</p>
<div class="filters" id="fl">${["Todas","Infantil","Adulto","Edição limitada"].map(f=>`<button class="chip${f===filtro?" on":""}" data-f="${f}">${f}</button>`).join("")}</div>
<div class="grid g3" id="pg">${cards()}</div>
<div class="card" style="margin-top:32px"><h3>Outros itens esportivos</h3><ul class="ck"><li>Luvas de goleiro</li><li>Caneleira</li><li>Camisa térmica</li><li>Bermuda</li><li>Calça de goleiro</li></ul><div class="row"><a class="btn s" target="_blank" rel="noopener" href="${wa('Olá! Quero saber dos itens esportivos (luvas de goleiro, caneleira, camisa térmica, bermuda, calça de goleiro).')}">Consultar itens</a></div></div></div></section>`;

const eventos=()=>`<section><div class="wrap"><h2><span class="hl">Eventos</span></h2><p>Escolha o tipo de evento e peça um orçamento.</p>
<div class="grid g3" style="margin-top:20px">${["Aniversários","Confraternizações","Churrascos","Campeonatos","Eventos de empresa"].map(e=>`<div class="card"><h3>${e}</h3></div>`).join("")}</div>
<h2 style="margin-top:56px">Pacotes e <span class="hl">promoções</span></h2>
<div class="grid g3">${[1,2].map(i=>`<div class="card"><h3>Pacote ${i}</h3><p>[PREENCHER] descrição e valor.</p><div class="row"><a class="btn p" target="_blank" rel="noopener" href="${wa('Olá! Quero um orçamento para evento (Pacote '+i+').')}">Pedir orçamento no WhatsApp</a></div></div>`).join("")}</div>
<h2 style="margin-top:56px">Monte seu <span class="hl">time</span></h2><p>Quer entrar em jogos e times? Conte um pouco sobre você.</p>
<form class="card" id="ft" style="max-width:560px;margin-top:16px"><label for="tn">Nome</label><input id="tn" required><label for="tw">Seu WhatsApp</label><input id="tw" type="tel" required inputmode="tel">
<div class="two"><div><label for="tp">Posição</label><select id="tp"><option>Goleiro</option><option>Fixo</option><option>Ala</option><option>Pivô</option></select></div><div><label for="tl">Nível</label><select id="tl"><option>Iniciante</option><option>Intermediário</option><option>Avançado</option></select></div></div>
<div class="row"><button class="btn p" type="submit">Enviar pelo WhatsApp</button></div></form></div></section>`;

const R={inicio:home,reservas,lojinha,eventos};
function go(){
 let h=(location.hash||"#inicio").slice(1);const anchor=h==="como-chegar"||h==="escolinha";
 const r=anchor?"inicio":(R[h]?h:"inicio");
 $("#app").innerHTML=R[r]();
 document.querySelectorAll("[data-r]").forEach(a=>a.classList.toggle("on",a.dataset.r===r));
 const titles={inicio:"Geo Society | Quadras de society, churrasqueira e salão de festas",reservas:"Reservas | Geo Society",lojinha:"Lojinha de chuteiras | Geo Society",eventos:"Eventos e Monte seu time | Geo Society"};
 document.title=titles[r];$("#mob").classList.remove("open");$("#bg").setAttribute("aria-expanded","false");
 if(anchor){const e=$("#"+h);e&&e.scrollIntoView()}else window.scrollTo(0,0);
 bind(r);
}
function bind(r){
 if(r==="reservas"){
  const tp=$("#t");$("#d").min=new Date().toISOString().slice(0,10);
  $("#tabs").onclick=e=>{const b=e.target.closest("[data-t]");if(!b)return;tp.value=b.dataset.t;document.querySelectorAll("#tabs .chip").forEach(c=>c.classList.toggle("on",c===b))};
  $("#fr").onsubmit=e=>{e.preventDefault();const d=$("#d").value.split("-").reverse().join("/");
   enviar(e.target,wa(`Olá! Quero reservar.\nNome: ${$("#n").value}\nWhatsApp: ${$("#w").value}\nTipo: ${tp.value}\nData: ${d}\nHorário: ${$("#h").value}\nObservações: ${$("#o").value||"-"}`))};
 }
 if(r==="lojinha")$("#fl").onclick=e=>{const b=e.target.closest("[data-f]");if(!b)return;filtro=b.dataset.f;
  document.querySelectorAll("#fl .chip").forEach(c=>c.classList.toggle("on",c===b));$("#pg").innerHTML=cards()};
 if(r==="eventos")$("#ft").onsubmit=e=>{e.preventDefault();
  enviar(e.target,wa(`Olá! Quero entrar em jogos e times.\nNome: ${$("#tn").value}\nWhatsApp: ${$("#tw").value}\nPosição: ${$("#tp").value}\nNível: ${$("#tl").value}`))};
}
$("#bg").onclick=()=>{const o=$("#mob").classList.toggle("open");$("#bg").setAttribute("aria-expanded",o)};
$("#fwa").href=$("#wafab").href=wa("Olá! Vim pelo site da Geo Society.");
$("#fcta").href=wa("Olá! Quero reservar na Geo Society.");
const tel=CFG.whatsapp.replace(/^55/,"");$("#ftel").textContent="("+tel.slice(0,2)+") "+tel.slice(2,7)+"-"+tel.slice(7);$("#ftel").href="tel:+"+CFG.whatsapp;
$("#flogo").src=IMG.logo;
$("#fig").href=CFG.instagram;$("#fad").textContent=CFG.endereco;$("#fad").href=CFG.maps;$("#fhr").textContent="Horário: "+CFG.horario;
addEventListener("hashchange",go);go();
