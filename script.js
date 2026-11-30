(() => {
  const langButtons = document.querySelectorAll('.lang-btn');
  const translatable = document.querySelectorAll('[data-ru][data-en]');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const progress = document.getElementById('scrollProgress');
  const projectDialog = document.getElementById('projectDialog');
  const imageDialog = document.getElementById('imageDialog');
  const dialogContent = document.getElementById('dialogContent');
  const dialogBack = document.getElementById('dialogBack');
  let currentProject = null;
  let currentEvent = null;
  let currentLang = 'ru';

  const img = (name) => `assets/images/${name}.jpg`;
  const projects = {
    goldentwist: {
      title: 'GoldenTwist Café', type: {ru:'КОММЕРЧЕСКИЙ ПРОЕКТ',en:'CLIENT PROJECT'},
      intro: {ru:'Двуязычное меню с AI-визуалами напитков.',en:'A bilingual menu with AI-assisted drink visuals.'},
      description: {ru:'Клиенту хотелось показать напитки через изображения, но профессиональная съёмка каждой позиции требовала дополнительных затрат. Я предложила AI-визуалы на основе реального ассортимента и подготовила меню на казахском и русском языках. Учла соответствие изображений продуктам и сделала варианты для печати и Instagram Highlights.',en:'The client wanted to present drinks visually, while a professional photoshoot for every item would add cost. I proposed AI-assisted visuals based on the actual menu range and created Kazakh and Russian menu versions, with layouts for print and Instagram Highlights.'},
      cover:'goldentwist-cover', gallery:[
        ['goldentwist-menu','Полный макет меню / Menu layout'],['goldentwist-drinks','AI-визуалы напитков / AI drink visuals'],['goldentwist-instagram','Instagram Highlights'],['goldentwist-a3-portrait','A3 — вертикальная версия / A3 portrait'],['goldentwist-a3-landscape','A3 — горизонтальная версия / A3 landscape'],['goldentwist-mockups','Мокапы меню / Menu mockups']
      ]
    },
    lane: {
      title:'LANE Coffee & Bakery', type:{ru:'КОММЕРЧЕСКИЙ ПРОЕКТ',en:'CLIENT PROJECT'},
      intro:{ru:'Полноценное меню в фирменном стиле кофейни.',en:'A complete menu in the café’s visual identity.'},
      description:{ru:'Разработала многостраничное меню в формате альбома. Создала AI-визуалы на основе реального ассортимента: завтраки, супы и другие позиции. Дополнительно подготовила публикации для социальных сетей, сохраняя фирменную бордово-молочную палитру бренда.',en:'Designed a complete multi-page menu in booklet format. Created AI-assisted food visuals based on the café’s actual offerings, including breakfasts, soups and other menu items. Also designed social media posts while following the brand’s burgundy-and-cream visual identity.'},
      cover:'lane-cover', gallery:[
        ['lane-menu','Развороты меню / Menu spreads'],['lane-food','AI-визуалы блюд / AI food visuals'],['lane-social','Публикации для соцсетей / Social posts'],['lane-breakfast','Завтраки / Breakfast menu'],['lane-soups','Супы и другие позиции / Soups & menu items'],['lane-mockups','Мокапы меню / Menu mockups']
      ]
    },
    cycnet: {
      title:'CYCNET', type:{ru:'ОПЫТ · EVENT BRANDING',en:'ONGOING EXPERIENCE · EVENT BRANDING'},
      intro:{ru:'Пять событий — пять отдельных визуальных историй.',en:'Five events — five distinct visual stories.'},
      description:{ru:'Для каждого события я создавала анонсы, баннеры, стикерпаки и посты, учитывая тему, требования и собственный характер мероприятия. Нажми на событие, чтобы посмотреть отдельные материалы и мокапы.',en:'For each event, I created announcements, banners, sticker packs and social posts, adapting the visuals to its theme and identity. Select an event to explore its individual designs and mockups.'},
      cover:'cycnet-cover', events:[
        {id:'narxoz',title:'Narxoz CTF',tone:'event-narxoz',cover:'cycnet-narxoz-banner',desc:{ru:'Отдельная визуальная концепция для Narxoz CTF: баннер, стикерпак и серия публикаций.',en:'A distinct visual direction for Narxoz CTF, including a banner, sticker pack and social posts.'},gallery:[['cycnet-narxoz-banner','Главный баннер / Main banner'],['cycnet-narxoz-stickers','Стикерпак / Sticker pack'],['cycnet-narxoz-posts','Анонсы и посты / Announcements & posts'],['cycnet-narxoz-mockups','Мокапы и дополнительные форматы / Mockups & adaptations']]},
        {id:'sdu1',title:'SDU CTF — 01',tone:'event-sdu1',cover:'cycnet-sdu1-banner',desc:{ru:'Первая самостоятельная серия материалов SDU CTF: баннер, стикерпак и публикации.',en:'The first standalone SDU CTF project, with its own banner, sticker pack and social posts.'},gallery:[['cycnet-sdu1-banner','Главный баннер / Main banner'],['cycnet-sdu1-stickers','Стикерпак / Sticker pack'],['cycnet-sdu1-posts','Анонсы и посты / Announcements & posts'],['cycnet-sdu1-mockups','Мокапы и дополнительные форматы / Mockups & adaptations']]},
        {id:'freedom',title:'Freedom Cybersecurity Meetup',tone:'event-freedom',cover:'cycnet-freedom-banner',desc:{ru:'Материалы для Freedom Cybersecurity Meetup: от главного баннера до стикерпака.',en:'Visual materials for Freedom Cybersecurity Meetup, from the main banner to sticker pack.'},gallery:[['cycnet-freedom-banner','Главный баннер / Main banner'],['cycnet-freedom-stickers','Стикерпак / Sticker pack'],['cycnet-freedom-mockups','Мокапы и дополнительные форматы / Mockups & adaptations']]},
        {id:'day',title:'Cybersecurity Day',tone:'event-day',cover:'cycnet-day-banner',desc:{ru:'Отдельная серия визуальных материалов для Cybersecurity Day.',en:'A dedicated set of visual materials for Cybersecurity Day.'},gallery:[['cycnet-day-banner','Главный баннер / Main banner'],['cycnet-day-stickers','Стикерпак / Sticker pack'],['cycnet-day-posts','Анонсы и посты / Announcements & posts'],['cycnet-day-mockups','Мокапы и дополнительные форматы / Mockups & adaptations']]},
        {id:'sdu2',title:'SDU CTF — 02',tone:'event-sdu2',cover:'cycnet-sdu2-banner',desc:{ru:'Второй самостоятельный проект SDU CTF — со своим набором баннеров, стикеров и публикаций.',en:'The second standalone SDU CTF project, with its own set of banners, stickers and social posts.'},gallery:[['cycnet-sdu2-banner','Главный баннер / Main banner'],['cycnet-sdu2-stickers','Стикерпак / Sticker pack'],['cycnet-sdu2-posts','Анонсы и посты / Announcements & posts'],['cycnet-sdu2-mockups','Мокапы и дополнительные форматы / Mockups & adaptations']]}
      ],
      extras:[['cycnet-guest-lectures','Посты для гостевых лекций / Guest lecture posts'],['cycnet-id-cards','Студенческие ID-карты / Student ID cards'],['cycnet-space','Оформление пространства / Space graphics']]
    },
    pharmacy:{
      title:'Online Pharmacy',type:{ru:'УЧЕБНЫЙ ГРУППОВОЙ ПРОЕКТ',en:'UNIVERSITY TEAM PROJECT'},
      intro:{ru:'Прототип мобильного приложения онлайн-аптеки.',en:'An online pharmacy mobile app prototype.'},
      description:{ru:'В рамках университетского группового проекта участвовала в разработке прототипа мобильного приложения в Figma. Работала над структурой интерфейса, расположением элементов и базовым пользовательским опытом совместно с командой.',en:'As part of a university team project, I contributed to a Figma prototype for an online pharmacy app, working on interface structure, layout and basic user experience with the team.'},
      cover:'pharmacy-cover',gallery:[['pharmacy-screens','Экраны приложения / App screens'],['pharmacy-flow','Пользовательский сценарий / User flow'],['pharmacy-mockups','Мокапы интерфейса / Interface mockups']]
    }
  };

  function setLanguage(lang){
    currentLang=lang;document.documentElement.lang=lang;
    translatable.forEach(el=>{const value=el.getAttribute(`data-${lang}`);if(value!==null)el.innerHTML=value;});
    langButtons.forEach(btn=>{const active=btn.dataset.lang===lang;btn.classList.toggle('active',active);btn.setAttribute('aria-pressed',String(active));});
    try{localStorage.setItem('aknur-portfolio-language',lang);}catch(_){ }
    if(projectDialog.open){if(currentEvent)renderEvent(currentProject,currentEvent);else if(currentProject)renderProject(currentProject);}
  }
  langButtons.forEach(btn=>btn.addEventListener('click',()=>setLanguage(btn.dataset.lang)));
  let saved='ru';try{saved=localStorage.getItem('aknur-portfolio-language')||'ru';}catch(_){}setLanguage(saved);

  menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')==='true';menuToggle.setAttribute('aria-expanded',String(!open));mobileNav.classList.toggle('open',!open);});
  mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobileNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));
  window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=`${max>0?window.scrollY/max*100:0}%`;},{passive:true});

  function tileMarkup(item){const [file,label]=item;return `<button class="detail-tile" type="button" data-image="${img(file)}" data-caption="${label}"><img src="${img(file)}" alt="${label}" loading="lazy"><span>${label}</span></button>`;}
  function renderProject(id){
    currentProject=id;currentEvent=null;dialogBack.hidden=true;
    const p=projects[id];
    if(id==='cycnet'){
      const events=p.events.map(e=>`<button class="event-card ${e.tone}" type="button" data-event="${e.id}"><img src="${img(e.cover)}" alt="${e.title}" loading="lazy"><span><strong>${e.title}</strong><small>${currentLang==='ru'?'БАННЕР · СТИКЕРПАК · ПОСТЫ':'BANNER · STICKER PACK · POSTS'}</small><b>${currentLang==='ru'?'СМОТРЕТЬ РАБОТЫ ↗':'VIEW DESIGNS ↗'}</b></span></button>`).join('');
      const extras=p.extras.map(tileMarkup).join('');
      dialogContent.innerHTML=`<div class="dialog-title-row"><div><p class="eyebrow"><span class="eyebrow-dot"></span>${p.type[currentLang]}</p><h2>${p.title}</h2></div><p>${p.intro[currentLang]}</p></div><img class="dialog-cover" src="${img(p.cover)}" alt="CYCNET project overview"><p class="dialog-copy">${p.description[currentLang]}</p><div class="gallery-heading"><h3>${currentLang==='ru'?'Выбери событие':'Choose an event'}</h3><span>05 EVENTS</span></div><div class="event-list">${events}</div><div class="gallery-heading"><h3>${currentLang==='ru'?'Другие материалы CYCNET':'Other CYCNET work'}</h3><span>${currentLang==='ru'?'ДОПОЛНИТЕЛЬНО':'ADDITIONAL'}</span></div><div class="detail-gallery">${extras}</div><p class="event-note">${currentLang==='ru'?'Для каждого события предусмотрены отдельные материалы: главный баннер, стикерпак и серия постов. Нажми на карточку события, чтобы открыть галерею.':'Each event has its own banner, sticker pack and social post set. Open an event card to view its gallery.'}</p>`;
    }else{
      const gallery=p.gallery.map(tileMarkup).join('');
      dialogContent.innerHTML=`<div class="dialog-title-row"><div><p class="eyebrow"><span class="eyebrow-dot"></span>${p.type[currentLang]}</p><h2>${p.title}</h2></div><p>${p.intro[currentLang]}</p></div><img class="dialog-cover" src="${img(p.cover)}" alt="${p.title} project cover"><p class="dialog-copy">${p.description[currentLang]}</p><div class="gallery-heading"><h3>${currentLang==='ru'?'Галерея проекта':'Project gallery'}</h3><span>${String(p.gallery.length).padStart(2,'0')} ${currentLang==='ru'?'МАТЕРИАЛОВ':'VISUALS'}</span></div><div class="detail-gallery">${gallery}</div>`;
    }
  }
  function renderEvent(projectId,eventId){
    currentProject=projectId;currentEvent=eventId;dialogBack.hidden=false;
    const event=projects.cycnet.events.find(e=>e.id===eventId);if(!event)return;
    const gallery=event.gallery.map(tileMarkup).join('');
    dialogContent.innerHTML=`<div class="dialog-title-row"><div><p class="eyebrow"><span class="eyebrow-dot"></span>CYCNET / EVENT DESIGN</p><h2>${event.title}</h2></div><p>${event.desc[currentLang]}</p></div><img class="dialog-cover" src="${img(event.cover)}" alt="${event.title} banner"><div class="gallery-heading"><h3>${currentLang==='ru'?'Материалы события':'Event deliverables'}</h3><span>03–04 ${currentLang==='ru'?'КАТЕГОРИИ':'CATEGORIES'}</span></div><div class="detail-gallery">${gallery}</div>`;
  }
  document.querySelectorAll('[data-project]').forEach(card=>card.addEventListener('click',()=>{renderProject(card.dataset.project);projectDialog.showModal();document.body.classList.add('dialog-open');}));
  dialogContent.addEventListener('click',e=>{
    const eventCard=e.target.closest('[data-event]');if(eventCard){renderEvent('cycnet',eventCard.dataset.event);return;}
    const imageTile=e.target.closest('[data-image]');if(imageTile){document.getElementById('expandedImage').src=imageTile.dataset.image;document.getElementById('expandedCaption').textContent=imageTile.dataset.caption;imageDialog.showModal();}
  });
  dialogBack.addEventListener('click',()=>renderProject('cycnet'));
  document.getElementById('dialogClose').addEventListener('click',()=>projectDialog.close());
  projectDialog.addEventListener('close',()=>document.body.classList.remove('dialog-open'));
  projectDialog.addEventListener('click',e=>{if(e.target===projectDialog)projectDialog.close();});
  document.getElementById('imageClose').addEventListener('click',()=>imageDialog.close());
  imageDialog.addEventListener('click',e=>{if(e.target===imageDialog)imageDialog.close();});
})();
