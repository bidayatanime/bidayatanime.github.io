/* Bidayat Anime — static site. No build step, no backend. */
(function () {
  "use strict";

  var T = {
    ar: {
      brand:"بدايات أنمي", skip:"تخطَّ إلى المحتوى",
      nav_home:"الرئيسية", nav_episodes:"الحلقات", nav_new:"جديد", nav_support:"ادعمنا", nav_about:"عن القناة",
      menu_manage:"إدارة الملفات الشخصية", menu_plan:"خطتي", menu_plan_free:"مجانية", menu_plan_sub:"كل الحلقات بلا إعلانات", menu_premium:"احصل على Premium",
      menu_mine:"بدايات أنمي الخاص بي", menu_contrib:"مساهماتي", menu_partners:"الشركاء", menu_settings:"الإعدادات", menu_help:"المساعدة", menu_signout:"تسجيل الخروج من بدايات أنمي",
      studio:"الاستوديو", search:"بحث", youtube:"يوتيوب", account:"الحساب",
      watch:"شاهد الحلقة", more:"تفاصيل الحلقة", mylist_add:"أضف إلى قائمتي", mylist:"قائمتي",
      new_badge:"حلقة جديدة", see_all:"شاهد الكل",
      row_new:"جديد", row_all:"أحدث الحلقات", top10:"أفضل 10 حلقات",
      hero_tag:"حلقات جديدة، مجانًا على يوتيوب.",
      lang_label:"English",
      ep_title:"كل الحلقات", ep_intro:"كل حلقة في مكان واحد، الأحدث أولًا: حكايات أنمي عن كيف بدأت الأشياء.",
      filter_all:"الكل", filter_new:"جديد هذا الأسبوع", filter_ar:"بالعربية", filter_en:"بالإنجليزية",
      filter_series:"حسب السلسلة",
      search_ph:"ابحث عن حلقة أو موضوع…", search_intro:"ابحث في العناوين والأوصاف والسلاسل، بالعربية أو الإنجليزية.",
      popular:"الأكثر بحثًا", top_searches:"أكثر الحلقات مشاهدة",
      no_results:"لا توجد حلقات مطابقة.", empty_eps:"لا توجد حلقات بعد.",
      up_next:"شاهد بعدها", related:"من نفس السلسلة", on_youtube:"شاهد على يوتيوب",
      languages:"لغتان", minutes:"دقيقة",
      no_video:"شاهد الحلقة كاملة على يوتيوب — اضغط لتفتح القناة.",
      mylist_title:"قائمتي", mylist_intro:"الحلقات التي أضفتها على هذا الجهاز.", mylist_empty:"قائمتك فارغة. اضغط «أضف إلى قائمتي» في أي حلقة.",
      about_h1:"حكايات أنمي عن كيف بدأت الأشياء",
      footer_blurb:"حكايات أنمي سينمائية عن كيف بدأت الأشياء: من أول شرارة كهرباء إلى أول طيران. حلقات جديدة، مجانًا على يوتيوب.",
      footer_explore:"استكشف", footer_channels:"القنوات", footer_about:"الموقع", footer_legal:"قانوني",
      footer_contact:"تواصل معنا", ch_ar:"القناة العربية", ch_en:"English channel",
      footer_rights:"© 2026 بدايات أنمي. كل الحقوق محفوظة.",
      newsletter_title:"حلقات جديدة على بريدك", newsletter_note:"رسالة واحدة عند كل حلقة جديدة. يمكنك الإلغاء في أي وقت.",
      email_ph:"بريدك الإلكتروني", notify:"أبلغني",
      support:"ادعمنا", partners:"الشركاء", terms:"الشروط والأحكام", privacy:"سياسة الخصوصية", newsletter:"النشرة البريدية",
      cookie_text:"نستخدم ملفات تعريف ارتباط تقنية فقط لتذكّر لغتك وقائمتك على هذا الجهاز.",
      reject:"رفض", accept:"موافق",
      studio_h1:"استوديو بدايات أنمي",
      studio_intro:"من هنا تضيف الحلقات وتعدّلها بدون كود. الاستوديو يعمل على نفس مستودع الموقع: كل حفظ يُحدّث الصفحات خلال دقيقة.",
      not_found:"الصفحة غير موجودة", back_home:"العودة للرئيسية",
      placeholder:"يُستكمل مع ربط الخدمة"
    },
    en: {
      brand:"Bidayat Anime", skip:"Skip to content",
      nav_home:"Home", nav_episodes:"Episodes", nav_new:"New", nav_support:"Support us", nav_about:"About",
      menu_manage:"Manage profiles", menu_plan:"My plan", menu_plan_free:"Free", menu_plan_sub:"Everything, ad-free", menu_premium:"Get Premium",
      menu_mine:"My Bidayat Anime", menu_contrib:"My contributions", menu_partners:"Partners", menu_settings:"Settings", menu_help:"Help", menu_signout:"Sign out of Bidayat Anime",
      studio:"Studio", search:"Search", youtube:"YouTube", account:"Account",
      watch:"Watch episode", more:"Episode details", mylist_add:"Add to my list", mylist:"My list",
      new_badge:"New episode", see_all:"See all",
      row_new:"New", row_all:"Latest episodes", top10:"Top 10 episodes",
      hero_tag:"New episodes, free on YouTube.",
      lang_label:"العربية",
      ep_title:"All episodes", ep_intro:"Every episode in one place, newest first: anime stories about where things began.",
      filter_all:"All", filter_new:"New this week", filter_ar:"Arabic", filter_en:"English",
      filter_series:"By series",
      search_ph:"Search episodes, topics, series…", search_intro:"Search titles, descriptions and series, in Arabic or English.",
      popular:"Popular searches", top_searches:"Top searches",
      no_results:"No matching episodes.", empty_eps:"No episodes yet.",
      up_next:"Up next", related:"More from this series", on_youtube:"Watch on YouTube",
      languages:"2 languages", minutes:"min",
      no_video:"Watch the full episode on YouTube — tap to open the channel.",
      mylist_title:"My list", mylist_intro:"Episodes you added on this device.", mylist_empty:"Your list is empty. Tap “Add to my list” on any episode.",
      about_h1:"Anime stories about where things began",
      footer_blurb:"Cinematic anime stories about how things began: from the first spark of electricity to the first flight. New episodes, free on YouTube.",
      footer_explore:"Explore", footer_channels:"Channels", footer_about:"Site", footer_legal:"Legal",
      footer_contact:"Contact", ch_ar:"Arabic channel", ch_en:"English channel",
      footer_rights:"© 2026 Bidayat Anime. All rights reserved.",
      newsletter_title:"New episodes by email", newsletter_note:"One email per new episode. Unsubscribe any time.",
      email_ph:"Your email", notify:"Notify me",
      support:"Support us", partners:"Partners", terms:"Terms and conditions", privacy:"Privacy policy", newsletter:"Newsletter",
      cookie_text:"We use technical cookies only, to remember your language and your list on this device.",
      reject:"Reject", accept:"Accept",
      studio_h1:"Bidayat Anime studio",
      studio_intro:"Add and edit episodes here without touching code. The studio works on the site's own repository: every save updates the site in about a minute.",
      not_found:"Page not found", back_home:"Back to home",
      placeholder:"Completed once the service is connected"
    }
  };

  var state = { lang:"ar", eps:[], site:null };

  function t(k){ return (T[state.lang] && T[state.lang][k]) || (T.ar[k] || k); }
  function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
  function txt(o,b){ return state.lang==="ar" ? (o[b+"_ar"]||o[b+"_en"]||"") : (o[b+"_en"]||o[b+"_ar"]||""); }
  function ytId(ep){ return state.lang==="en" ? (ep.youtube_en||ep.youtube_ar||"") : (ep.youtube_ar||ep.youtube_en||""); }
  function poster(ep){ return ep.poster || "assets/logo.svg"; }
  function thumb(ep){ return ep.thumb || ep.poster_wide || ep.poster || "assets/logo.svg"; }
  function store(k,v){ try { if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k,v); } catch(e){ return null; } }
  function fmtDate(d){ if(!d) return ""; var dt=new Date(d+"T00:00:00"); try { return dt.toLocaleDateString(state.lang==="ar"?"ar-EG":"en-GB",{day:"numeric",month:"long",year:"numeric"}); } catch(e){ return d; } }
  function byDate(a,b){ return (b.published||"").localeCompare(a.published||""); }

  var app = document.getElementById("app");

  function applyLang(lang){
    state.lang = lang==="en"?"en":"ar";
    var html=document.documentElement;
    html.lang=state.lang; html.dir=state.lang==="ar"?"rtl":"ltr";
    document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent=t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-label]").forEach(function(el){ el.setAttribute("aria-label",t(el.getAttribute("data-i18n-label"))); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function(el){ el.setAttribute("placeholder",t(el.getAttribute("data-i18n-placeholder"))); });
    var lb=document.getElementById("langLabel"); if(lb) lb.textContent=t("lang_label");
    document.querySelectorAll("[data-setlang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-setlang")===state.lang); });
    document.title = state.lang==="ar" ? "بدايات أنمي — Bidayat Anime" : "Bidayat Anime — anime stories about where things began";
    store("ba-lang", state.lang);
  }

  /* ---------- my list ---------- */
  var ICON_PLUS='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var ICON_CHECK='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="m5 13 4 4L19 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function mylistGet(){ try{ return JSON.parse(store("ba-mylist")||"[]"); }catch(e){ return []; } }
  function inList(slug){ return mylistGet().indexOf(slug)>-1; }
  function paintList(){
    document.querySelectorAll("[data-mylist]").forEach(function(el){
      var on = inList(el.getAttribute("data-mylist"));
      el.classList.toggle("is-on", on);
      el.setAttribute("aria-pressed", on?"true":"false");
      var ic = el.querySelector(".ic"); if(ic) ic.innerHTML = on?ICON_CHECK:ICON_PLUS;
      var lbl = el.querySelector(".lbl");
      if(lbl) lbl.textContent = on ? "\u2713 "+t("mylist") : t("mylist_add");
      el.setAttribute("aria-label", (on?t("mylist"):t("mylist_add")));
    });
  }
  function toggleList(slug){
    var list = mylistGet(), i = list.indexOf(slug);
    if(i>-1) list.splice(i,1); else list.push(slug);
    store("ba-mylist", JSON.stringify(list));
    paintList();
  }
  function addBtnHTML(ep, cls, extra){
    return '<span class="'+cls+'" role="button" tabindex="0" data-mylist="'+esc(ep.slug)+'" aria-pressed="false" aria-label="'+esc(t("mylist_add"))+'"'+(extra||"")+'><span class="ic">'+ICON_PLUS+'</span></span>';
  }

  /* ---------- components ---------- */
  function cardHTML(ep){
    var badge = ep.is_new ? '<span class="card-badge">'+esc(t("new_badge"))+"</span>" : "";
    return '<a class="card" data-slug="'+esc(ep.slug)+'" data-yt="'+esc(ytId(ep))+'" href="#/episode/'+esc(ep.slug)+'">'+
      '<div class="card-poster"><img src="'+esc(poster(ep))+'" alt="'+esc(txt(ep,"title"))+'" loading="lazy">'+badge+
      '<span class="card-dur">'+esc(ep.duration||"")+'</span>'+
      '<span class="card-play"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/></svg></span>'+addBtnHTML(ep,"card-add")+hoverPanelHTML(ep)+'</div>'+
      '<h3 class="card-title">'+esc(txt(ep,"title"))+"</h3>"+
      '<span class="card-sub">'+esc(txt(ep,"series"))+"</span></a>";
  }

  function tcardHTML(ep, showSub){
    var badge = ep.is_new ? '<span class="card-badge">'+esc(t("new_badge"))+"</span>" : "";
    return '<a class="tcard" data-slug="'+esc(ep.slug)+'" data-yt="'+esc(ytId(ep))+'" href="#/episode/'+esc(ep.slug)+'">'+
      '<div class="tcard-thumb"><img src="'+esc(thumb(ep))+'" alt="'+esc(txt(ep,"title"))+'" loading="lazy">'+badge+
      '<span class="tcard-dur">'+esc(ep.duration||"")+'</span>'+addBtnHTML(ep,"card-add tcard-add")+hoverPanelHTML(ep)+'</div>'+
      '<div class="tcard-cat">'+esc(txt(ep,"series"))+"</div>"+
      '<div class="tcard-title">'+esc(txt(ep,"title"))+"</div>"+
      (showSub!==false ? '<div class="tcard-sub">'+esc(ep.duration||"")+'</div>' : "")+"</a>";
  }

  function hoverPanelHTML(ep){
    return '<div class="card-hover">'+
      '<div class="ch-title">'+esc(txt(ep,"title"))+'</div>'+
      '<div class="ch-meta">'+esc(txt(ep,"series"))+(ep.duration?' · '+esc(ep.duration):"")+'</div>'+
      '<div class="ch-actions">'+addBtnHTML(ep,"ch-add")+
        '<span class="ch-play">'+esc(t("watch"))+'<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/></svg></span>'+
      '</div></div>';
  }

  var hoverTimer=null;
  function previewOn(card){
    var id = card.getAttribute("data-yt"); if(!id) return;
    var box = card.querySelector(".card-poster, .tcard-thumb"); if(!box) return;
    if(box.querySelector("iframe.yt-preview")) return;
    var f=document.createElement("iframe");
    f.className="yt-preview";
    f.src="https://www.youtube-nocookie.com/embed/"+encodeURIComponent(id)+"?autoplay=1&mute=1&controls=0&modestbranding=1&playsinline=1&rel=0&loop=1&playlist="+encodeURIComponent(id);
    f.setAttribute("allow","autoplay; encrypted-media");
    f.setAttribute("tabindex","-1");
    f.setAttribute("aria-hidden","true");
    f.setAttribute("frameborder","0");
    box.appendChild(f);
  }
  function previewOff(card){
    var f = card.querySelector("iframe.yt-preview"); if(f) f.parentNode.removeChild(f);
  }
  function wireHoverPreview(){
    if(window.matchMedia && !window.matchMedia("(hover:hover)").matches) return;
    document.addEventListener("mouseover", function(ev){
      var card = ev.target.closest ? ev.target.closest(".card, .tcard") : null;
      if(!card || card.contains(ev.relatedTarget)) return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(function(){ previewOn(card); }, 450);
    });
    document.addEventListener("mouseout", function(ev){
      var card = ev.target.closest ? ev.target.closest(".card, .tcard") : null;
      if(!card || card.contains(ev.relatedTarget)) return;
      clearTimeout(hoverTimer);
      previewOff(card);
    });
  }

  function rowHTML(title, eps, seeAllHref){
    if(!eps.length) return "";
    return '<section class="row-section"><div class="wrap"><div class="row-head"><h2>'+esc(title)+"</h2>"+
      (seeAllHref ? '<a class="row-link" href="'+seeAllHref+'">'+esc(t("see_all"))+' <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></a>' : "")+
      '<div class="row-arrows"><button type="button" data-scroll="-1" aria-label="prev"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="m15 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>'+
      '<button type="button" data-scroll="1" aria-label="next"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div></div>'+
      '<div class="row-scroller">'+eps.map(cardHTML).join("")+"</div></div></section>";
  }

  function top10HTML(eps){
    if(!eps.length) return "";
    var items = eps.slice(0,10).map(function(ep,i){
      return '<div class="top10-item"><span class="top10-num">'+(i+1)+'</span>'+
        '<span class="top10-thumb"><img src="'+esc(thumb(ep))+'" alt=""></span>'+
        '<span class="top10-body"><span>'+esc(txt(ep,"series"))+'</span><strong>'+esc(txt(ep,"title"))+"</strong>"+
        "<em>"+esc(ep.duration||"")+" · "+esc(t("languages"))+"</em></span>"+
        '<a class="top10-play" href="#/episode/'+esc(ep.slug)+'" aria-label="'+esc(t("watch"))+'"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/></svg></a></div>';
    }).join("");
    return '<section class="row-section"><div class="wrap"><div class="row-head"><h2>'+esc(t("top10"))+"</h2></div>"+
      '<div class="top10">'+items+"</div></div></section>";
  }

  function wireRowArrows(){
    document.querySelectorAll("[data-scroll]").forEach(function(btn){
      btn.addEventListener("click", function(){
        var scroller = btn.closest(".row-head").parentNode.querySelector(".row-scroller");
        if(!scroller) return;
        var rtl = getComputedStyle(scroller).direction==="rtl";
        var dir = parseInt(btn.getAttribute("data-scroll"),10)*(rtl?-1:1);
        scroller.scrollBy({left: dir*Math.max(240, scroller.clientWidth*0.8), behavior:"smooth"});
      });
    });
  }

  function heroHTML(ep, featured){
    var yt = ytId(ep) ? "https://www.youtube.com/watch?v="+ytId(ep) : (state.site.channels[state.lang]||state.site.channels.ar).url;
    var strip = featured.map(function(e,i){
      return '<a href="#/episode/'+esc(e.slug)+'" class="'+(i===0?"on":"")+'" aria-label="'+esc(txt(e,"title"))+'"><img src="'+esc(thumb(e))+'" alt=""></a>';
    }).join("");
    return '<div class="hero-media"><img src="'+esc(ep.poster_wide||poster(ep))+'" alt=""></div>'+
      '<div class="wrap"><div class="hero-inner">'+
      '<span class="eyebrow">'+esc(txt(ep,"series"))+"</span>"+
      "<h1>"+esc(txt(ep,"title"))+"</h1>"+
      '<div class="hero-meta">'+esc(ep.duration||"")+" · "+esc(t("languages"))+" · "+esc(fmtDate(ep.published))+"</div>"+
      '<p class="hero-tag">'+esc(txt(ep,"desc")).slice(0,180)+"…</p>"+
      '<div class="hero-actions"><a class="btn btn-primary" href="#/episode/'+esc(ep.slug)+'">'+
      '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/></svg>'+esc(t("watch"))+"</a>"+
      '<a class="btn btn-secondary" href="#/episode/'+esc(ep.slug)+'">'+esc(t("more"))+"</a>"+
      addBtnHTML(ep,"btn-round"," data-hero-add=\"1\"")+'</div>'+
      '<div class="hero-strip">'+strip+"</div>"+
      "</div></div>";
  }

  function viewHome(){
    var eps = state.eps.slice().sort(byDate);
    if(!eps.length){
      app.innerHTML = '<div class="wrap page-head"><h1>'+esc(t("row_all"))+"</h1><p>"+esc(t("empty_eps"))+"</p></div>";
      return;
    }
    var featured = eps.filter(function(e){ return e.featured; });
    if(!featured.length) featured = eps.slice(0,3);
    var series = {};
    eps.forEach(function(e){ var k=txt(e,"series")||"—"; (series[k]=series[k]||[]).push(e); });
    var newEps = eps.filter(function(e){ return e.is_new; });

    var html = '<section class="hero" id="hero">'+heroHTML(featured[0], eps.slice(0,8))+"</section>";
    if(newEps.length) html += rowHTML(t("row_new"), newEps, "#/episodes?tab=new");
    html += rowHTML(t("row_all"), eps.slice(0,12), "#/episodes");
    Object.keys(series).forEach(function(k){ if(series[k].length>1) html += rowHTML(k, series[k], "#/episodes?series="+encodeURIComponent(k)); });
    html += top10HTML(eps.slice(0,10));
    html += '<section class="row-section"><div class="wrap"><div class="teaser">'+
      "<div><h2>"+esc(t("hero_tag"))+"</h2><p>"+esc(t("footer_blurb"))+"</p>"+
      '<ul class="teaser-list"><li>• '+esc(state.lang==="ar"?"حلقات جديدة":"New episodes")+"</li>"+
      "<li>• "+esc(state.lang==="ar"?"بالعربية والإنجليزية":"In Arabic and English")+"</li>"+
      "<li>• "+esc(state.lang==="ar"?"مجانًا على يوتيوب":"Free on YouTube")+"</li>"+
      "<li>• "+esc(state.lang==="ar"?"بدون حساب":"No account needed")+"</li></ul>"+
      '<div class="hero-actions"><a class="btn btn-primary" href="'+esc(state.site.channels.ar.url)+'" target="_blank" rel="noopener">'+esc(t("ch_ar"))+"</a>"+
      '<a class="btn btn-secondary" href="'+esc(state.site.channels.en.url)+'" target="_blank" rel="noopener">'+esc(t("ch_en"))+"</a></div></div>"+
      '<div class="teaser-art"><img src="'+esc(thumb(eps[0]))+'" alt=""></div></div></div></section>';
    app.innerHTML = html;

    var hero = document.getElementById("hero");
    hero.addEventListener("click", function(ev){
      var a = ev.target.closest(".hero-strip a"); if(!a) return;
      ev.preventDefault();
      var idx = Array.prototype.indexOf.call(hero.querySelectorAll(".hero-strip a"), a);
      hero.innerHTML = heroHTML(featured[idx], eps.slice(0,8));
      hero.querySelectorAll(".hero-strip a").forEach(function(el,i){ el.classList.toggle("on", i===idx); });
    });
    wireRowArrows();
  }

  function viewEpisodes(params){
    var tab = params.get("tab") || "all";
    var seriesFilter = params.get("series") || "";
    var eps = state.eps.slice().sort(byDate);
    var seriesList = [];
    eps.forEach(function(e){ var k=txt(e,"series"); if(k && seriesList.indexOf(k)<0) seriesList.push(k); });

    function typeChips(){
      var base=[["all",t("filter_all")],["new",t("filter_new")],["ar",t("filter_ar")],["en",t("filter_en")]];
      return base.map(function(c){
        return '<button type="button" class="chip chip-type'+(tab===c[0]&&!seriesFilter?" on":"")+'" data-tab="'+c[0]+'">'+esc(c[1])+"</button>";
      }).join("");
    }
    function seriesChips(){
      return '<button type="button" class="chip'+(seriesFilter?"":" on")+'" data-series="">'+esc(t("filter_all"))+"</button>"+
        seriesList.map(function(s){
          return '<button type="button" class="chip'+(seriesFilter===s?" on":"")+'" data-series="'+esc(s)+'">'+esc(s)+"</button>";
        }).join("");
    }
    function matches(e,q){
      if(seriesFilter){ if(txt(e,"series")!==seriesFilter) return false; }
      else if(tab==="new" && !e.is_new) return false;
      else if(tab==="ar" && (e.channels||[]).indexOf("ar")<0) return false;
      else if(tab==="en" && (e.channels||[]).indexOf("en")<0) return false;
      if(q){ var hay=(txt(e,"title")+" "+txt(e,"desc")+" "+txt(e,"series")).toLowerCase(); if(hay.indexOf(q.toLowerCase())<0) return false; }
      return true;
    }

    app.innerHTML = '<div class="wrap"><div class="page-head"><div class="crumbs" style="padding-top:0"><a href="#/">'+esc(t("nav_home"))+"</a> / <span>"+esc(t("ep_title"))+"</span></div>"+
      "<h1>"+esc(t("ep_title"))+"</h1><p>"+esc(t("ep_intro"))+"</p></div>"+
      '<div class="filters"><div class="chips" id="typeChips">'+typeChips()+"</div></div>"+
      '<div class="filters" style="margin-top:0"><div class="chips" id="seriesChips">'+seriesChips()+"</div>"+
      '<label class="filter-search"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M16.5 16.5 21 21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'+
      '<input id="epSearch" type="search" placeholder="'+esc(t("search_ph"))+'"></label></div>'+
      '<div class="lib-grid" id="epGrid"></div></div>';

    var grid=document.getElementById("epGrid"), tc=document.getElementById("typeChips"), sc=document.getElementById("seriesChips"), input=document.getElementById("epSearch");
    function paint(){
      var list=eps.filter(function(e){ return matches(e,input.value.trim()); });
      grid.innerHTML = list.length ? list.map(function(e){ return tcardHTML(e,false); }).join("") : '<p class="empty">'+esc(t("no_results"))+"</p>";
    }
    tc.addEventListener("click", function(ev){ var b=ev.target.closest("[data-tab]"); if(!b) return; tab=b.getAttribute("data-tab"); seriesFilter=""; tc.innerHTML=typeChips(); sc.innerHTML=seriesChips(); paint(); });
    sc.addEventListener("click", function(ev){ var b=ev.target.closest("[data-series]"); if(!b) return; seriesFilter=b.getAttribute("data-series"); tab="all"; tc.innerHTML=typeChips(); sc.innerHTML=seriesChips(); paint(); });
    input.addEventListener("input", paint);
    paint();
  }

  function viewEpisode(slug){
    var ep = state.eps.filter(function(e){ return e.slug===slug; })[0];
    if(!ep) return viewNotFound();
    var all = state.eps.slice().sort(byDate);
    var upNext = all.filter(function(e){ return e.slug!==slug; }).slice(0,6);
    var sameSeries = all.filter(function(e){ return e.slug!==slug && txt(e,"series")===txt(ep,"series"); });
    var id = ytId(ep);
    var channelUrl = state.site.channels[id?state.lang:"ar"].url;

    var player = id
      ? '<div class="player"><iframe src="https://www.youtube-nocookie.com/embed/'+esc(id)+'?rel=0" title="'+esc(txt(ep,"title"))+'" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>'
      : '<a class="player player-link" href="'+esc(channelUrl)+'" target="_blank" rel="noopener" aria-label="'+esc(t("on_youtube"))+'">'+
        '<span class="player-poster"><img src="'+esc(ep.poster_wide||poster(ep))+'" alt="'+esc(txt(ep,"title"))+'"></span>'+
        '<span class="player-play"><span><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/></svg></span></span>'+
        '<span class="player-note">'+esc(t("no_video"))+"</span></a>";

    var upNextHTML = upNext.map(function(e){
      return '<a href="#/episode/'+esc(e.slug)+'"><img src="'+esc(thumb(e))+'" alt=""><span><strong>'+esc(txt(e,"title"))+"</strong><span>"+esc(e.duration||"")+" · "+esc(txt(e,"series"))+"</span></span></a>";
    }).join("");

    app.innerHTML = '<div class="wrap ep-hero"><div class="crumbs"><a href="#/">'+esc(t("nav_home"))+'</a> / <a href="#/episodes">'+esc(t("nav_episodes"))+"</a> / <span>"+esc(txt(ep,"series"))+"</span></div>"+player+"</div>"+
      '<div class="wrap"><div class="ep-body"><div class="ep-main">'+
      "<h1>"+esc(txt(ep,"title"))+"</h1>"+
      '<ul class="meta-list"><li>'+esc(ep.duration||"")+"</li><li>"+esc(t("languages"))+"</li><li>"+esc(txt(ep,"series"))+"</li><li>"+esc(fmtDate(ep.published))+"</li></ul>"+
      '<p class="ep-desc">'+esc(txt(ep,"desc"))+"</p>"+
      '<div class="ep-actions"><a class="btn btn-primary" href="'+esc(channelUrl)+'" target="_blank" rel="noopener">'+
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8C22 15.2 22 12 22 12s0-3.2-.4-4.8Z" fill="currentColor"/><path d="M10 15.5v-7l6 3.5-6 3.5Z" fill="var(--bg)"/></svg>'+esc(t("on_youtube"))+"</a>"+
      '<button class="btn btn-secondary" type="button" data-mylist="'+esc(ep.slug)+'"><span class="ic">'+ICON_PLUS+'</span><span class="lbl">'+esc(t("mylist_add"))+"</span></button></div>"+
      '<div class="tag-row"><span class="tag">'+esc(txt(ep,"series"))+'</span><span class="tag">'+(ep.channels.indexOf("ar")>-1?"العربية":"")+(ep.channels.length>1?" · English":"")+"</span></div>"+
      "</div>"+
      '<aside class="ep-aside"><h3>'+esc(t("up_next"))+'</h3><div class="upnext">'+upNextHTML+"</div></aside></div></div>"+
      (sameSeries.length ? rowHTML(t("related"), sameSeries, "") : "");
    wireRowArrows();
    paintList();
  }

  function viewSearch(params){
    var q = params.get("q") || "";
    var type = params.get("type") || "all";
    var seriesList=[]; state.eps.forEach(function(e){ var k=txt(e,"series"); if(k&&seriesList.indexOf(k)<0) seriesList.push(k); });
    function typeChips(){
      var base=[["all",t("filter_all")]].concat(seriesList.map(function(s){ return [s,s]; }));
      return base.map(function(c){ return '<button type="button" class="chip'+(type===c[0]?" on":"")+'" data-type="'+esc(c[0])+'">'+esc(c[1])+"</button>"; }).join("");
    }
    var popular = [];
    state.eps.forEach(function(e){ txt(e,"title").split(/[:\s]+/).slice(0,3).forEach(function(w){ if(w.length>3 && popular.indexOf(w)<0) popular.push(w); }); });

    app.innerHTML = '<div class="wrap"><div class="page-head"><h1>'+esc(t("search"))+"</h1>"+
      '<label class="filter-search" style="margin-inline-start:0;max-width:560px;margin-top:18px"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M16.5 16.5 21 21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'+
      '<input id="bigSearch" type="search" value="'+esc(q)+'" placeholder="'+esc(t("search_ph"))+'"></label>'+
      '<div class="filters" style="margin-top:16px"><div class="chips" id="searchTypes">'+typeChips()+"</div></div>"+
      "<p>"+esc(t("search_intro"))+"</p></div>"+
      '<h3 style="font-size:.95rem;color:var(--muted);margin-bottom:10px">'+esc(t("popular"))+"</h3>"+
      '<div class="chips" id="popularChips">'+popular.slice(0,6).map(function(w){ return '<button type="button" class="chip" data-word="'+esc(w)+'">'+esc(w)+"</button>"; }).join("")+"</div>"+
      '<h3 style="font-size:.95rem;color:var(--muted);margin:30px 0 12px">'+esc(t("top_searches"))+"</h3>"+
      '<div class="lib-grid" id="bigResults"></div></div>';

    var box=document.getElementById("bigResults"), inp=document.getElementById("bigSearch"), types=document.getElementById("searchTypes");
    function paint(){
      var qq=inp.value.trim().toLowerCase();
      var list=state.eps.filter(function(e){
        if(type!=="all" && txt(e,"series")!==type) return false;
        return !qq || (txt(e,"title")+" "+txt(e,"desc")+" "+txt(e,"series")).toLowerCase().indexOf(qq)>-1;
      });
      box.innerHTML = list.length ? list.map(function(e){ return tcardHTML(e,false); }).join("") : '<p class="empty">'+esc(t("no_results"))+"</p>";
    }
    inp.addEventListener("input", paint);
    types.addEventListener("click", function(ev){ var b=ev.target.closest("[data-type]"); if(!b) return; type=b.getAttribute("data-type"); types.innerHTML=typeChips(); paint(); });
    document.getElementById("popularChips").addEventListener("click", function(ev){ var b=ev.target.closest("[data-word]"); if(!b) return; inp.value=b.getAttribute("data-word"); paint(); });
    paint(); inp.focus();
  }

  function viewMyList(){
    var slugs=[]; try{ slugs=JSON.parse(store("ba-mylist")||"[]"); }catch(e){ slugs=[]; }
    var list=state.eps.filter(function(e){ return slugs.indexOf(e.slug)>-1; });
    app.innerHTML = '<div class="wrap"><div class="page-head"><h1>'+esc(t("mylist_title"))+"</h1><p>"+esc(t("mylist_intro"))+"</p></div>"+
      (list.length ? '<div class="lib-grid">'+list.map(function(e){ return tcardHTML(e,false); }).join("")+"</div>"
        : '<p class="empty">'+esc(t("mylist_empty"))+"</p>")+"</div>";
  }

  function viewAbout(){
    app.innerHTML = '<div class="wrap"><div class="about-wrap">'+
      "<h1>"+esc(t("about_h1"))+"</h1><p>"+esc(t("footer_blurb"))+"</p>"+
      "<p>"+esc(state.lang==="ar"
        ? "كل حلقة تتبع اختراعًا واحدًا من أول فكرة إلى اللحظة التي غيّرت العالم: الكهرباء، الكاميرا، أول طيران، الذهب، النفط، روما، الكون، وأول البشر. كل فيلم يُنشر بالعربية والإنجليزية."
        : "Every episode follows one invention from the first idea to the moment it changed the world: electricity, the camera, the first flight, gold, oil, Rome, the universe, and the first humans. Every film is published in Arabic and English.")+"</p>"+
      '<div class="about-cards">'+
      '<div class="about-card"><h3>'+esc(t("ch_ar"))+"</h3><p>"+esc(state.site.channels.ar.handle)+'</p><a class="btn btn-primary" href="'+esc(state.site.channels.ar.url)+'" target="_blank" rel="noopener">YouTube</a></div>'+
      '<div class="about-card"><h3>'+esc(t("ch_en"))+"</h3><p>"+esc(state.site.channels.en.handle)+'</p><a class="btn btn-primary" href="'+esc(state.site.channels.en.url)+'" target="_blank" rel="noopener">YouTube</a></div>'+
      '<div class="about-card"><h3>'+esc(t("footer_contact"))+"</h3><p>"+esc(state.site.email)+'</p><a class="btn btn-secondary" href="mailto:'+esc(state.site.email)+'">'+esc(state.site.email)+"</a></div>"+
      "</div></div></div>";
  }

  function mailtoLink(subject, body){
    return "mailto:"+esc(state.site.email)+"?subject="+encodeURIComponent(subject)+(body?"&body="+encodeURIComponent(body):"");
  }

  function viewSupport(){
    var ar = state.lang==="ar";
    var ch = state.site.channels;
    var ways = [
      { h: ar?"شاهد وشارك":"Watch and share",
        d: ar?"أبسط دعم ومجاني: شاهد الحلقة كاملة، اشترك في القناة، وأرسل الحلقة لشخص واحد يحب هذا النوع. المشاهدات هي ما يجعل الحلقة التالية ممكنة."
          :"The simplest support, and it costs nothing: watch the episode, subscribe, and send it to one person who likes this kind of story. Views are what make the next episode possible.",
        a: ar?"القناة العربية":"Arabic channel", href: ch.ar.url, out: true },
      { h: ar?"Super Thanks على يوتيوب":"Super Thanks on YouTube",
        d: ar?"من داخل أي فيديو على يوتيوب يمكنك إرسال Super Thanks، أو الانضمام إلى عضوية القناة إن كانت مفعّلة. المبلغ يصل إلى القناة مباشرة."
          :"Inside any video on YouTube you can send a Super Thanks, or join channel membership where it is enabled. The money goes straight to the channel.",
        a: ar?"افتح يوتيوب":"Open YouTube", href: ch.ar.url, out: true },
      { h: ar?"رعاية حلقة":"Sponsor an episode",
        d: ar?"رعاية حلقة كاملة أو سلسلة كاملة، مع شعارك في نهاية الحلقة وعلى صفحة الشركاء. راسلنا ونرسل لك التفاصيل والتوافر."
          :"Sponsor a full episode or a whole series, with your logo in the end credits and on the partners page. Email us for details and availability.",
        a: ar?"راسلنا":"Email us", href: mailtoLink(ar?"رعاية حلقة — بدايات أنمي":"Sponsoring an episode — Bidayat Anime"), out: false },
      { h: ar?"تعاون أو صحافة":"Collaboration or press",
        d: ar?"كتابة عن القناة، ترجمة، أو تعاون على حلقة: راسلنا بالتفاصيل ونرد على كل رسالة."
          :"Writing about the channel, translation, or working on an episode: email us with the details and we answer every message.",
        a: ar?"راسلنا":"Email us", href: mailtoLink(ar?"تعاون — بدايات أنمي":"Collaboration — Bidayat Anime"), out: false }
    ];
    var uses = ar
      ? ["الرسم والتحريك لكل حلقة","التعليق الصوتي بالعربية والإنجليزية","الموسيقى والمؤثرات","الترجمة والمراجعة اللغوية"]
      : ["Drawing and animation for each episode","Voice recording in Arabic and English","Music and sound effects","Translation and language review"];
    app.innerHTML = '<div class="wrap" style="padding-block:36px 10px"><div class="two-col"><div>'+
      '<div class="support-hero"><img src="'+esc(thumb(state.eps[0]||{}))+'" alt=""><div class="inner">'+
      '<span class="eyebrow">'+esc(t("support"))+"</span>"+
      "<h1>"+esc(ar?"صناعة هذه الحكايات عمل حقيقي.":"Making these stories takes real work.")+"</h1>"+
      "<p>"+esc(ar?"كل حلقة تستغرق أسابيع من الرسم والتحريك والصوت، وتُنشر مجانًا على يوتيوب. دعمك يدفع الحلقة التالية."
        :"Each episode takes weeks of drawing, animation and sound, and goes out free on YouTube. Your support pays for the next one.")+"</p>"+
      "</div></div></div>"+
      '<div class="panel"><h3>'+esc(ar?"إلى أين يذهب الدعم":"Where the support goes")+"</h3>"+
      '<ul class="teaser-list">'+uses.map(function(u){ return "<li>• "+esc(u)+"</li>"; }).join("")+"</ul>"+
      '<p class="fineprint">'+esc(ar?"لا نعرض أرقامًا أو مبالغ لم تُجمع فعليًا. أي مبلغ تراه على يوتيوب هو المبلغ الحقيقي الذي وصل."
        :"We do not show totals that were not actually raised. Any amount you see on YouTube is the real amount that arrived.")+"</p></div>"+
      "</div>"+
      '<div class="about-cards" style="margin-top:8px">'+ways.map(function(w){
        return '<div class="about-card"><h3>'+esc(w.h)+"</h3><p>"+esc(w.d)+'</p><a class="btn btn-secondary" href="'+esc(w.href)+'"'+(w.out?' target="_blank" rel="noopener"':"")+">"+esc(w.a)+"</a></div>";
      }).join("")+"</div></div>";
  }

  function viewPartners(){
    var ar = state.lang==="ar";
    var gets = ar
      ? ["شعارك في نهاية الحلقة (5 ثوانٍ، ثابتة وواضحة)","ذكرك في وصف الحلقة على يوتيوب","شعارك على صفحة الشركاء في الموقع","منشور تعريفي على حساب القناة عند نشر الحلقة"]
      : ["Your logo in the end credits (5 seconds, still and clear)","A mention in the episode description on YouTube","Your logo on the partners page of this site","An introduction post on the channel when the episode goes out"];
    var levels = [
      [ ar?"رعاية حلقة":"One episode", ar?"حلقة واحدة كاملة، شعارك في نهايتها وعلى صفحة الشركاء.":"A single full episode, your logo in its credits and on the partners page." ],
      [ ar?"رعاية سلسلة":"A series", ar?"ثلاث حلقات أو أكثر من نفس السلسلة، مع ذكرك في كل حلقة.":"Three or more episodes of the same series, with your mention in each one." ],
      [ ar?"رعاية موسم":"A season", ar?"الموسم كامل، وشعارك في مقدمة الحلقات أيضًا.":"The whole season, with your logo in the opening of each episode too." ]
    ];
    var fit = ar
      ? ["قنوات ومحتوى تعليمي","منتجات فنية وأدوات رسم","تطبيقات وكتب","علامات تريد الوصول إلى جمهور عربي وإنجليزي"]
      : ["Education channels and content","Art products and drawing tools","Apps and books","Brands that want an Arabic and English audience"];
    app.innerHTML = '<div class="wrap" style="padding-block:36px 10px"><div class="page-head" style="padding-top:0"><div class="crumbs" style="padding-top:0"><a href="#/">'+esc(t("nav_home"))+'</a> / <span>'+esc(t("partners"))+"</span></div>"+
      "<h1>"+esc(ar?"الشراكة مع بدايات أنمي":"Partner with Bidayat Anime")+"</h1>"+
      "<p>"+esc(ar?"بدايات أنمي حكايات أنمي عن كيف بدأت الأشياء، تُنشر بالعربية والإنجليزية على قناتين. الشراكات تدفع تكلفة الإنتاج وتبقي الحلقات مجانية."
        :"Bidayat Anime tells anime stories about how things began, in Arabic and English on two channels. Partnerships cover production and keep the episodes free.")+"</p></div>"+
      '<div class="two-col"><div class="panel"><h3>'+esc(ar?"ما تحصل عليه":"What you get")+"</h3>"+
      '<ul class="teaser-list">'+gets.map(function(g){ return "<li>• "+esc(g)+"</li>"; }).join("")+"</ul>"+
      "<h3 style=\"margin-top:18px\">"+esc(ar?"كيف تبدأ":"How it starts")+"</h3><ol>"+
      (ar?["ترسل لنا رسالة بما تريد رعايته.","نرد بالتوافر والموعد والأسعار مكتوبة.","نوقّع الاتفاق، ثم يظهر شعارك من الحلقة التالية."]
         :["You email us with what you want to sponsor.","We reply with availability, timing and written pricing.","We sign the agreement; your logo appears from the next episode."]).map(function(s){ return "<li>"+esc(s)+"</li>"; }).join("")+"</ol></div>"+
      '<div class="panel"><h3>'+esc(ar?"المستويات":"Levels")+"</h3>"+
      levels.map(function(l){ return '<div class="partner-level"><strong>'+esc(l[0])+"</strong><p>"+esc(l[1])+"</p></div>"; }).join("")+
      '<a class="pay-primary" style="text-decoration:none;display:block;text-align:center" href="'+mailtoLink(ar?"شراكة — بدايات أنمي":"Partnership — Bidayat Anime")+'">'+esc(ar?"راسلنا لبدء الشراكة":"Email us to start")+"</a>"+
      '<p class="fineprint">'+esc(ar?"الأسعار تُتفق في الرسالة حسب عدد الحلقات والمدة. لا نطلب أي مبلغ قبل اتفاق مكتوب."
        :"Pricing is agreed in the email depending on the number of episodes and the period. We never ask for a payment before a written agreement.")+"</p></div></div>"+
      '<div class="panel" style="margin-top:18px"><h3>'+esc(ar?"من يناسبنا":"Who it fits")+"</h3>"+
      '<div class="chips">'+fit.map(function(f){ return '<span class="chip">'+esc(f)+"</span>"; }).join("")+"</div></div></div>";
  }

  function viewNewsletter(){
    var ar = state.lang==="ar";
    app.innerHTML = '<div class="wrap"><div class="legal">'+
      "<h1>"+esc(t("newsletter_title"))+"</h1><p>"+esc(t("newsletter_note"))+"</p>"+
      '<form class="newsletter" id="nlForm"><label class="field"><input id="nlEmail" type="email" required placeholder="'+esc(t("email_ph"))+'"></label>'+
      '<button class="btn btn-primary" type="submit">'+esc(t("notify"))+"</button></form>"+
      "<h2>"+esc(ar?"كيف تعمل":"How it works")+"</h2>"+
      "<p>"+esc(ar?"لا يوجد نموذج يُرسل إلى خادم: نفتح لك رسالة بريد جاهزة إلى "+state.site.email+" وفيها بريدك، وترسلها أنت. نضيفك إلى القائمة، ورسالة واحدة عند كل حلقة جديدة، ويمكنك الإلغاء بالرد بكلمة «إلغاء»."
        :"There is no form that posts to a server: we open a ready email to "+state.site.email+" that contains your address, and you send it. We add you to the list; one email per new episode, and replying “unsubscribe” removes you.")+"</p>"+
      "<p>"+esc(ar?"بريدك لا يُشارك مع أي طرف آخر ولا يُستخدم لغير إشعار الحلقات.":"Your address is never shared with anyone else, and is used only for episode notices.")+"</p>"+
      "</div></div>";
    var f=document.getElementById("nlForm");
    f.addEventListener("submit", function(ev){
      ev.preventDefault();
      var email=(document.getElementById("nlEmail").value||"").trim();
      if(!email) return;
      location.href = mailtoLink(ar?"اشتراك في النشرة — بدايات أنمي":"Newsletter subscription — Bidayat Anime",
        (ar?"أضف هذا البريد إلى قائمة النشرة: ":"Please add this address to the newsletter list: ")+email);
    });
  }

  function viewLegal(kind){
    var ar = state.lang==="ar";
    var title = kind==="terms" ? t("terms") : t("privacy");
    var mail = '<a class="linklike" href="mailto:'+esc(state.site.email)+'">'+esc(state.site.email)+"</a>";
    var body = ar
      ? (kind==="terms"
        ? "<p class=\"updated\">آخر تحديث: ديسمبر 2026</p>"+
          "<h2>الخدمة</h2><p>موقع بدايات أنمي موقع تعريفي يعرض حلقاتنا المصوّرة المنشورة على قناتينا في يوتيوب. المشاهدة داخل يوتيوب تخضع لشروط يوتيوب وسياساته، وليست جزءًا من هذا الموقع.</p>"+
          "<h2>المحتوى والحقوق</h2><p>كل الحلقات والصور والنصوص على هذا الموقع مملوكة لبدايات أنمي. يمكنك المشاهدة والمشاركة برابط الموقع، ولا يجوز إعادة رفع الحلقات أو استخدامها تجاريًا دون إذن مكتوب.</p>"+
          "<h2>الحسابات</h2><p>المشاهدة لا تحتاج حسابًا. قائمة «قائمتي» ولغتك المختارة تُحفظ في متصفحك على جهازك فقط، ولا تُرسل إلى أي خادم.</p>"+
          "<h2>الروابط الخارجية</h2><p>الموقع يحتوي روابط إلى يوتيوب وإلى البريد الإلكتروني. لا نتحكم في محتوى المواقع الخارجية ولا نتحمل مسؤوليته.</p>"+
          "<h2>الاستوديو</h2><p>صفحة الاستوديو مخصّصة لفريق العمل وتفتح أداة تحرير المحتوى. لا تحتوي على بيانات مشاهدي الموقع.</p>"+
          "<h2>التغييرات</h2><p>قد نحدّث هذه الشروط عند إضافة ميزات جديدة، ويظهر تاريخ آخر تحديث في أعلى الصفحة.</p>"+
          "<h2>التواصل</h2><p>لأي سؤال عن هذه الشروط: "+mail+"</p>"
        : "<p class=\"updated\">آخر تحديث: ديسمبر 2026</p>"+
          "<h2>من نحن</h2><p>بدايات أنمي مشروع مستقل لإنتاج حكايات أنمي عن كيف بدأت الأشياء، ويعمل عبر قناتين على يوتيوب. التواصل: "+mail+"</p>"+
          "<h2>ما نجمعه</h2><p>لا حسابات ولا تتبّع إعلاني. نحفظ في متصفحك على جهازك ثلاثة أشياء فقط: اللغة التي اخترتها، وقائمة الحلقات التي أضفتها، واختيارك في شريط ملفات تعريف الارتباط. يمكنك مسحها من صفحة الإعدادات في أي وقت.</p>"+
          "<h2>ملفات تعريف الارتباط</h2><p>لا نستخدم ملفات تعريف ارتباط من طرف ثالث. ما نستخدمه تخزين محلي تقني فقط، وغرضه تذكّر اختياراتك على هذا الجهاز.</p>"+
          "<h2>الاستضافة</h2><p>الموقع مستضاف على GitHub Pages (GitHub, Inc.)، ويُسجّل مزوّد الاستضافة بيانات تقنية معتادة مثل عنوان IP وسجلات الطلب لأغراض الأمان والتشغيل.</p>"+
          "<h2>يوتيوب</h2><p>مشغّل الفيديو من يوتيوب، وعند تشغيل فيديو تُطبَّق سياسات يوتيوب وملفات تعريف الارتباط الخاصة به، ولسنا نتحكم فيها.</p>"+
          "<h2>حقوقك</h2><p>يمكنك طلب معرفة ما يُحفظ عنك أو حذفه بمراسلتنا على "+mail+"، وسنرد خلال سبعة أيام.</p>")
      : (kind==="terms"
        ? "<p class=\"updated\">Last updated: December 2026</p>"+
          "<h2>The service</h2><p>Bidayat Anime is a showcase site for our animated episodes published on our two YouTube channels. Watching on YouTube is governed by YouTube's terms and policies, not by this site.</p>"+
          "<h2>Content and rights</h2><p>All episodes, artwork and text on this site belong to Bidayat Anime. You may watch and share the site link; re-uploading episodes or using them commercially needs written permission.</p>"+
          "<h2>Accounts</h2><p>No account is needed to watch. “My list” and your chosen language are stored in your browser on your device only, and are never sent to a server.</p>"+
          "<h2>External links</h2><p>The site links to YouTube and to email. We do not control external sites and are not responsible for their content.</p>"+
          "<h2>Studio</h2><p>The studio page is for the production team and opens the content editor. It holds no visitor data.</p>"+
          "<h2>Changes</h2><p>We may update these terms when features are added; the last update date is shown at the top of this page.</p>"+
          "<h2>Contact</h2><p>Questions about these terms: "+mail+"</p>"
        : "<p class=\"updated\">Last updated: December 2026</p>"+
          "<h2>Who we are</h2><p>Bidayat Anime is an independent project making anime stories about how things began, published on two YouTube channels. Contact: "+mail+"</p>"+
          "<h2>What we collect</h2><p>No accounts and no advertising trackers. We store three things in your browser on your device: your chosen language, the episodes you added to your list, and your choice in the cookie bar. You can clear them from the settings page at any time.</p>"+
          "<h2>Cookies</h2><p>No third-party cookies. What we use is technical local storage, and its only purpose is remembering your choices on this device.</p>"+
          "<h2>Hosting</h2><p>The site is hosted on GitHub Pages (GitHub, Inc.), which records the usual technical data such as IP address and request logs for security and operation.</p>"+
          "<h2>YouTube</h2><p>The video player is YouTube's; playing a video applies YouTube's own policies and cookies, which we do not control.</p>"+
          "<h2>Your rights</h2><p>You can ask what is stored about you, or ask us to delete it, by emailing "+mail+". We answer within seven days.</p>");
    app.innerHTML = '<div class="wrap"><div class="legal"><h1>'+esc(title)+"</h1>"+body+"</div></div>";
  }

  function viewSettings(){
    var ar = state.lang==="ar";
    var n = mylistGet().length;
    var cookie = store("ba-cookie") || "";
    var cookieTxt = cookie==="accepted" ? (ar?"موافق":"Accepted") : cookie==="rejected" ? (ar?"مرفوض":"Rejected") : (ar?"لم تختر بعد":"Not chosen yet");
    app.innerHTML = '<div class="wrap"><div class="page-head"><h1>'+esc(ar?"الإعدادات":"Settings")+"</h1><p>"+esc(ar?"كل ما هنا يُحفظ على جهازك فقط، ولا يُرسل إلى أي خادم.":"Everything here is stored on your device only and never sent to a server.")+"</p></div>"+
      '<div class="settings-grid">'+
      '<div class="panel"><h3>'+esc(ar?"اللغة":"Language")+"</h3><p>"+esc(ar?"لغة الموقع والواجهة.":"The language of the site and its interface.")+"</p>"+
      '<div class="chips"><button type="button" class="chip'+(state.lang==="ar"?" on":"")+'" data-setlang="ar">العربية</button>'+
      '<button type="button" class="chip'+(state.lang==="en"?" on":"")+'" data-setlang="en">English</button></div></div>'+
      '<div class="panel"><h3>'+esc(ar?"قائمتي":"My list")+"</h3><p>"+esc(ar?"عدد الحلقات المحفوظة: ":"Episodes saved: ")+"<strong>"+n+"</strong></p>"+
      '<div class="chips"><a class="chip" href="#/mylist">'+esc(ar?"افتح قائمتي":"Open my list")+"</a>"+
      '<button type="button" class="chip" id="clearList">'+esc(ar?"امسح القائمة":"Clear the list")+"</button></div></div>"+
      '<div class="panel"><h3>'+esc(ar?"ملفات تعريف الارتباط":"Cookies")+"</h3><p>"+esc(ar?"اختيارك الحالي: ":"Your current choice: ")+"<strong>"+esc(cookieTxt)+"</strong></p>"+
      '<div class="chips"><button type="button" class="chip" id="resetCookie">'+esc(ar?"أعد السؤال":"Ask me again")+"</button></div></div>"+
      '<div class="panel"><h3>'+esc(ar?"الحساب والاستوديو":"Account and studio")+"</h3><p>"+esc(state.site.email)+"</p>"+
      '<div class="chips"><a class="chip" href="studio.html">'+esc(t("studio"))+'</a><a class="chip" href="'+mailtoLink(ar?"استفسار — بدايات أنمي":"Question — Bidayat Anime")+'">'+esc(ar?"راسلنا":"Email us")+"</a></div></div>"+
      "</div></div>";
    var cl=document.getElementById("clearList");
    if(cl) cl.addEventListener("click", function(){ store("ba-mylist","[]"); paintList(); viewSettings(); });
    var rc=document.getElementById("resetCookie");
    if(rc) rc.addEventListener("click", function(){ try{ localStorage.removeItem("ba-cookie"); }catch(e){} var bar=document.getElementById("cookieBar"); if(bar) bar.hidden=false; viewSettings(); });
  }

  function viewHelp(){
    var ar = state.lang==="ar";
    var faq = ar ? [
      ["كيف أشاهد الحلقات؟","كل حلقة تُشاهد من صفحتها داخل الموقع، أو مباشرة من قناتنا على يوتيوب. المشاهدة مجانية ولا تحتاج حسابًا."],
      ["هل توجد ترجمة؟","كل حلقة تُنشر بنسختين: عربية على القناة العربية وإنجليزية على القناة الإنجليزية. زر «شاهد على يوتيوب» يفتح نسخة لغتك الحالية."],
      ["متى تصدر الحلقة الجديدة؟","نجهّز كل مجموعة من الحلقات كاملة قبل أن تصدر، ثم تنزل معًا. تظهر أحدث الحلقات أولًا في صفحة الحلقات وفي الصفحة الرئيسية."],
      ["لماذا لا يعمل الفيديو داخل الصفحة؟","إذا كانت الحلقة لم تُربط بفيديو يوتيوب بعد، يظهر غلاف الحلقة وزر يوتيوب بدلًا من المشغّل. اضغط «شاهد على يوتيوب» لمشاهدة ما هو متاح على القناة."],
      ["كيف أضيف حلقة إلى قائمتي؟","اضغط علامة + على الحلقة أو زر «أضف إلى قائمتي» في صفحتها. القائمة تُحفظ على جهازك، وتجدها في «قائمتي» أو من قائمة الحساب."],
      ["كيف أدعم القناة؟","صفحة «ادعمنا» تشرح الطرق المتاحة الآن: المشاهدة والمشاركة، وSuper Thanks على يوتيوب، ورعاية حلقة عبر البريد."],
      ["كيف أبلّغ عن مشكلة أو أقترح موضوعًا؟","راسلنا على البريد ونقرأ كل رسالة."]
    ] : [
      ["How do I watch the episodes?","Every episode plays from its own page on this site, or directly on our YouTube channels. Watching is free and needs no account."],
      ["Are there subtitles?","Each episode is published twice: Arabic on the Arabic channel and English on the English channel. “Watch on YouTube” opens the version for the language you are using."],
      ["When does a new episode come out?","We finish each set of episodes completely before they go out, then they publish together. The newest episodes appear first on the episodes page and on the home page."],
      ["Why does the video not play inside the page?","If an episode has not been linked to a YouTube video yet, its cover and a YouTube button appear instead of the player. Use “Watch on YouTube” for what is already on the channel."],
      ["How do I add an episode to my list?","Tap the + on the episode, or “Add to my list” on its page. The list is stored on your device and appears under “My list” and in the account menu."],
      ["How can I support the channel?","The support page explains what is available now: watching and sharing, Super Thanks on YouTube, and sponsoring an episode by email."],
      ["How do I report a problem or suggest a topic?","Email us; we read every message."]
    ];
    app.innerHTML = '<div class="wrap"><div class="page-head"><h1>'+esc(ar?"المساعدة":"Help")+"</h1><p>"+esc(ar?"أجوبة سريعة على أكثر ما يُسأل. لم تجد سؤالك؟ راسلنا.":"Quick answers to the usual questions. Not here? Email us.")+"</p></div>"+
      '<div class="faq">'+faq.map(function(f){ return "<details><summary>"+esc(f[0])+"</summary><p>"+esc(f[1])+"</p></details>"; }).join("")+"</div>"+
      '<div class="panel" style="margin-top:22px"><h3>'+esc(ar?"تواصل معنا":"Contact us")+"</h3><p>"+esc(ar?"نرد على كل رسالة، عادة خلال يومين.":"We answer every message, usually within two days.")+"</p>"+
      '<div class="chips"><a class="chip" href="'+mailtoLink(ar?"سؤال — بدايات أنمي":"A question — Bidayat Anime")+'">'+esc(state.site.email)+"</a>"+
      '<a class="chip" href="#/support">'+esc(t("support"))+'</a><a class="chip" href="#/settings">'+esc(ar?"الإعدادات":"Settings")+"</a></div></div></div>";
  }

  function viewStudio(){
    var ar = state.lang==="ar";
    var can = ar ? ["إضافة حلقة جديدة أو تعديل حلقة موجودة","العنوان والوصف بالعربية والإنجليزية","معرّف فيديو يوتيوب لكل قناة","رفع صورة الغلاف من جهازك","النشر أو الإخفاء، وترتيب الظهور","إعدادات الموقع: الاسم والوصف والقنوات والبريد"]
                 : ["Add a new episode or edit an existing one","Title and description in Arabic and English","A YouTube video id for each channel","Upload the cover from your computer","Publish or hide, and set the order","Site settings: name, tagline, channels and email"];
    app.innerHTML = '<div class="wrap"><div class="studio-wrap">'+
      "<h1>"+esc(ar?"استوديو بدايات أنمي":"Bidayat Anime studio")+"</h1>"+
      "<p>"+esc(ar?"الاستوديو صفحة على الموقع نفسه. تسجّل الدخول بحساب العمل، وتضيف الحلقات وتعدّلها وتنشرها من هناك، والتغيير يظهر على الموقع في نفس اللحظة."
        :"The studio is its own page on this site. Sign in with the work account, add, edit and publish episodes there, and the change appears on the site straight away.")+"</p>"+
      '<div class="studio-box"><h3>'+esc(ar?"الدخول":"Sign in")+"</h3>"+
      '<p>'+esc(ar?"الحساب: ":"Account: ")+"<strong>"+esc(state.site.email)+"</strong></p>"+
      '<p><a class="btn btn-primary" href="studio.html">'+esc(ar?"افتح الاستوديو":"Open the studio")+"</a></p></div>"+
      '<div class="studio-box"><h3>'+esc(ar?"ماذا تفعل هناك":"What you do there")+"</h3><ul class=\"teaser-list\">"+
      can.map(function(x){ return "<li>• "+esc(x)+"</li>"; }).join("")+"</ul></div>"+
      '<div class="studio-box"><h3>'+esc(ar?"التحليلات":"Analytics")+"</h3><p>"+esc(ar?"أرقام القناة والموقع في صفحة واحدة.":"Channel and site numbers on one page.")+
      '</p><p><a class="btn btn-secondary" href="#/studio/analytics">'+esc(ar?"افتح التحليلات":"Open analytics")+"</a></p></div>"+
      "</div></div>";
  }

  /* ---------- analytics ---------- */
  function analyticsCards(cfg){
    var ar = state.lang==="ar";
    var yt = cfg.youtube||{}, ga = cfg.ga4||{};
    var ytReady = !!(yt.apiKey && yt.channelId), gaReady = !!(ga.propertyId && ga.clientId);
    function card(title, shows, need, ready, extra){
      return '<div class="an-card"><div class="an-head"><h3>'+esc(title)+'</h3><span class="an-pill'+(ready?" on":"")+'">'+
        esc(ready?(ar?"متصل":"Connected"):(ar?"غير متصل":"Not connected"))+'</span></div>'+
        '<ul class="teaser-list an-shows">'+shows.map(function(s){ return "<li>• "+esc(s)+"</li>"; }).join("")+"</ul>"+
        (ready ? (extra||"") : '<p class="an-hint">'+esc(ar?"يحتاج: ":"Needs: ")+esc(need)+"</p>")+"</div>";
    }
    var ytBody = ytReady ? '<div class="an-nums" id="ytNums"><span>—</span></div><div id="ytTable" class="an-table"></div>' : "";
    var gaBody = gaReady ? '<div class="an-nums" id="gaNums"><span>—</span><span>—</span><span>—</span></div><div id="gaSources" class="an-table"></div>' : "";
    var rtBody = gaReady ? '<div class="an-big" id="gaRealtime">—</div>' : "";
    var steps = ar
      ? ["مفتاح YouTube Data API v3 من Google Cloud، مقيّد بنطاق الموقع ومعرّف القناة (مجاني، بدون فوترة).",
         "معرّف القناة (UC…) من إعدادات القناة في يوتيوب، لعرض المشتركون والمشاهدات وأداء كل فيديو.",
         "خاصية GA4 جديدة على الموقع، ومعرّف القياس G-… ليبدأ تسجيل زيارات الموقع.",
         "معرّف عميل OAuth (نوع Web، وأصل الموقع) ومعرّف الخاصية الرقمي، لجلب الزوار و«على الموقع الآن» عبر Analytics Data API."]
      : ["A YouTube Data API v3 key from Google Cloud, restricted to the site origin and the channel id (free, no billing).",
         "The channel id (UC…) from the channel settings, for subscribers, views and per-video performance.",
         "A new GA4 property on the site, and the G-… measurement id so site visits start recording.",
         "An OAuth client id (Web, with the site origin) and the numeric property id, to pull users and “on the site right now” through the Analytics Data API."];
    return '<div class="an-grid">'+
      card(ar?"القناة على يوتيوب":"YouTube channel",
        ar?["المشتركون في القناة","إجمالي المشاهدات وعدد الفيديوهات","مشاهدات وإعجابات وتعليقات آخر ١٠ حلقات"]
          :["Channel subscribers","Total views and video count","Views, likes and comments for the last 10 episodes"],
        ar?"مفتاح YouTube Data API ومعرّف القناة":"a YouTube Data API key and the channel id", ytReady, ytBody)+
      card(ar?"زيارات الموقع":"Site traffic",
        ar?["الزوار ومشاهدات الصفحة في آخر ٢٨ يومًا","من أين يأتي الزوار (يوتيوب، بحث، مباشر)","أي صفحة يفتحها الزائر أكثر"]
          :["Users and page views over the last 28 days","Where visitors come from (YouTube, search, direct)","Which page visitors open most"],
        ar?"خاصية GA4 ومعرّف عميل OAuth":"a GA4 property and an OAuth client id", gaReady, gaBody)+
      card(ar?"على الموقع الآن":"On the site right now",
        ar?["عدد الزوار الموجودين في هذه اللحظة","يتحدّث كل دقيقة عبر Realtime API"]
          :["How many visitors are on the site this minute","Refreshed every minute through the Realtime API"],
        ar?"نفس إعداد GA4":"the same GA4 setup", gaReady, rtBody)+
      "</div>"+
      '<div class="studio-box"><h3>'+esc(ar?"كيف تُربط الأرقام":"How the numbers get connected")+"</h3><ol>"+
      steps.map(function(s){ return "<li>"+esc(s)+"</li>"; }).join("")+"</ol>"+
      '<p class="fineprint">'+esc(ar?"كل ما في القائمة مجاني ولا يحتاج بطاقة دفع. الأرقام لا تظهر حتى تُضاف هذه المعرّفات إلى data/analytics.json."
        :"Everything in the list is free and needs no payment card. The numbers stay hidden until these ids are added to data/analytics.json.")+"</p></div>";
  }

  function ytLoad(cfg){
    var yt = cfg.youtube||{};
    if(!yt.apiKey || !yt.channelId) return;
    var K = encodeURIComponent(yt.apiKey), C = encodeURIComponent(yt.channelId);
    fetch("https://www.googleapis.com/youtube/v3/channels?part=statistics&id="+C+"&key="+K).then(function(r){ return r.json(); }).then(function(d){
      var s = d.items && d.items[0] && d.items[0].statistics; if(!s) return;
      var box = document.getElementById("ytNums"); if(!box) return;
      box.innerHTML = '<span><b>'+Number(s.subscriberCount||0).toLocaleString("en-US")+"</b>"+(state.lang==="ar"?" مشترك":" subscribers")+"</span>"+
        '<span><b>'+Number(s.viewCount||0).toLocaleString("en-US")+"</b>"+(state.lang==="ar"?" مشاهدة":" views")+"</span>"+
        '<span><b>'+Number(s.videoCount||0).toLocaleString("en-US")+"</b>"+(state.lang==="ar"?" فيديو":" videos")+"</span>";
    }).catch(function(){});
    fetch("https://www.googleapis.com/youtube/v3/search?part=snippet&channelId="+C+"&order=date&maxResults=10&type=video&key="+K)
      .then(function(r){ return r.json(); }).then(function(d){
        var ids = (d.items||[]).map(function(i){ return i.id && i.id.videoId; }).filter(Boolean);
        if(!ids.length) return;
        return fetch("https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id="+ids.join(",")+"&key="+K).then(function(r){ return r.json(); }).then(function(v){
          var rows = (v.items||[]).map(function(it){
            var st = it.statistics||{};
            return "<tr><td>"+esc(it.snippet.title)+"</td><td>"+Number(st.viewCount||0).toLocaleString("en-US")+"</td><td>"+Number(st.likeCount||0).toLocaleString("en-US")+"</td><td>"+Number(st.commentCount||0).toLocaleString("en-US")+"</td></tr>";
          }).join("");
          var box = document.getElementById("ytTable"); if(!box) return;
          box.innerHTML = "<table><thead><tr><th>"+(state.lang==="ar"?"الحلقة":"Episode")+"</th><th>"+(state.lang==="ar"?"مشاهدات":"Views")+"</th><th>"+(state.lang==="ar"?"إعجابات":"Likes")+"</th><th>"+(state.lang==="ar"?"تعليقات":"Comments")+"</th></tr></thead><tbody>"+rows+"</tbody></table>";
        });
      }).catch(function(){});
  }

  function gaLoad(cfg){
    var ga = cfg.ga4||{};
    if(!ga.propertyId || !ga.clientId) return;
    function run(token){
      var h = {Authorization:"Bearer "+token,"Content-Type":"application/json"};
      fetch("https://analyticsdata.googleapis.com/v1beta/properties/"+encodeURIComponent(ga.propertyId)+":runRealtimeReport",{method:"POST",headers:h,body:JSON.stringify({metrics:[{name:"activeUsers"}]})})
        .then(function(r){ return r.json(); }).then(function(d){
          var el = document.getElementById("gaRealtime"); if(!el) return;
          el.textContent = Number((d.rows&&d.rows[0]&&d.rows[0].metricValues[0].value)||0).toLocaleString("en-US");
        }).catch(function(){});
      fetch("https://analyticsdata.googleapis.com/v1beta/properties/"+encodeURIComponent(ga.propertyId)+":runReport",{method:"POST",headers:h,body:JSON.stringify({dateRanges:[{startDate:"28daysAgo",endDate:"today"}],metrics:[{name:"activeUsers"},{name:"screenPageViews"}],dimensions:[{name:"sessionDefaultChannelGroup"}]})})
        .then(function(r){ return r.json(); }).then(function(d){
          var rows = (d.rows||[]).map(function(r){ return "<tr><td>"+esc(r.dimensionValues[0].value)+"</td><td>"+Number(r.metricValues[0].value).toLocaleString("en-US")+"</td><td>"+Number(r.metricValues[1].value).toLocaleString("en-US")+"</td></tr>"; }).join("");
          var box = document.getElementById("gaSources"); if(box) box.innerHTML = "<table><thead><tr><th>"+(state.lang==="ar"?"المصدر":"Source")+"</th><th>"+(state.lang==="ar"?"زوار":"Users")+"</th><th>"+(state.lang==="ar"?"مشاهدات":"Views")+"</th></tr></thead><tbody>"+rows+"</tbody></table>";
          var nums = document.getElementById("gaNums");
          if(nums && d.rows){ var u=0,v=0; d.rows.forEach(function(r){ u+=Number(r.metricValues[0].value); v+=Number(r.metricValues[1].value); });
            nums.innerHTML = '<span><b>'+u.toLocaleString("en-US")+"</b>"+(state.lang==="ar"?" زائر (28 يوم)":" users (28 days)")+"</span><span><b>"+v.toLocaleString("en-US")+"</b>"+(state.lang==="ar"?" مشاهدة صفحة":" page views")+"</span>"; }
        }).catch(function(){});
    }
    if(window.google && google.accounts && google.accounts.oauth2){
      var c = google.accounts.oauth2.initTokenClient({client_id:ga.clientId,scope:"https://www.googleapis.com/auth/analytics.readonly",callback:function(resp){ if(resp && resp.access_token) run(resp.access_token); }});
      c.requestAccessToken();
    }
  }

  function viewAnalytics(){
    var cfg = state.analytics || {};
    var ar = state.lang==="ar";
    app.innerHTML = '<div class="wrap"><div class="studio-wrap">'+
      "<h1>"+esc(ar?"تحليلات الاستوديو":"Studio analytics")+"</h1>"+
      "<p>"+esc(ar?"أرقام القناة والموقع في مكان واحد.":"Channel and site numbers in one place.")+"</p>"+
      '<div class="studio-tabs"><a href="#/studio">'+esc(ar?"نظرة عامة":"Overview")+'</a><a class="on" href="#/studio/analytics">'+esc(ar?"التحليلات":"Analytics")+"</a></div>"+
      analyticsCards(cfg)+"</div></div>";
    if(cfg.youtube && cfg.youtube.apiKey) ytLoad(cfg);
    if(cfg.ga4 && cfg.ga4.clientId) gaLoad(cfg);
  }

  function viewNotFound(){
    app.innerHTML = '<div class="wrap page-head"><h1>'+esc(t("not_found"))+'</h1><p>'+esc(state.lang==="ar"?"تحقق من العنوان، أو ارجع للرئيسية.":"Check the address, or go back home.")+'</p><p><a class="linklike" href="#/">'+esc(t("back_home"))+"</a></p></div>";
  }

  function parseHash(){
    var h = location.hash.replace(/^#/,"") || "/";
    var qi = h.indexOf("?");
    return { path: qi>-1 ? h.slice(0,qi) : h, query: new URLSearchParams(qi>-1 ? h.slice(qi+1) : "") };
  }

  function setActiveNav(path){
    var key = path==="/"?"home" : path.indexOf("/episodes")===0?"episodes" : path.indexOf("/about")===0?"about"
      : path.indexOf("/support")===0?"support" : path.indexOf("/mylist")===0?"mylist" : path.indexOf("/search")===0?"search" : "";
    document.querySelectorAll("[data-nav]").forEach(function(a){ a.classList.toggle("active", a.getAttribute("data-nav")===key); });
  }

  function setMeta(title, desc){
    document.title = title;
    function put(sel, val){ var el=document.querySelector(sel); if(el) el.setAttribute("content", val); }
    put('meta[name="description"]', desc);
    put('meta[property="og:title"]', title);
    put('meta[property="og:description"]', desc);
    put('meta[name="twitter:title"]', title);
    put('meta[name="twitter:description"]', desc);
  }
  function metaFor(p){
    var ar = state.lang==="ar";
    var B = ar ? "بدايات أنمي" : "Bidayat Anime";
    var D = (state.site && (ar ? state.site.tagline_ar : state.site.tagline_en)) || "";
    var m = {};
    m["/"] = [ar?"بدايات أنمي — حكايات عن كيف بدأت الأشياء":"Bidayat Anime — anime stories about where things began", D];
    m["/episodes"] = [ar?"كل الحلقات — "+B:"All episodes — "+B, ar?"كل حلقة من حلقات بدايات أنمي في مكان واحد، الأحدث أولًا، بالعربية والإنجليزية.":"Every Bidayat Anime episode in one place, newest first, in Arabic and English."];
    m["/search"] = [ar?"بحث — "+B:"Search — "+B, ar?"ابحث في عناوين الحلقات ومواضيعها.":"Search episode titles and topics."];
    m["/mylist"] = [ar?"قائمتي — "+B:"My list — "+B, ar?"الحلقات التي أضفتها على هذا الجهاز.":"The episodes you added on this device."];
    m["/about"] = [ar?"عن القناة — "+B:"About — "+B, ar?"من هي بدايات أنمي وكيف تُصنع الحلقات.":"Who Bidayat Anime is and how the episodes are made."];
    m["/support"] = [ar?"ادعمنا — "+B:"Support us — "+B, ar?"طرق دعم بدايات أنمي: المشاهدة والمشاركة، وSuper Thanks، ورعاية حلقة.":"Ways to support Bidayat Anime: watching and sharing, Super Thanks, and sponsoring an episode."];
    m["/partners"] = [ar?"الشركاء — "+B:"Partners — "+B, ar?"الشراكة مع بدايات أنمي: شعارك في نهاية الحلقة وعلى الموقع.":"Partnering with Bidayat Anime: your logo in the credits and on the site."];
    m["/newsletter"] = [ar?"النشرة البريدية — "+B:"Newsletter — "+B, ar?"رسالة واحدة عند كل حلقة جديدة.":"One email per new episode."];
    m["/terms"] = [ar?"الشروط والأحكام — "+B:"Terms — "+B, ar?"شروط استخدام موقع بدايات أنمي.":"The terms for using the Bidayat Anime site."];
    m["/privacy"] = [ar?"سياسة الخصوصية — "+B:"Privacy — "+B, ar?"ما يُحفظ على جهازك وما لا نجمعه.":"What is stored on your device and what we do not collect."];
    m["/settings"] = [ar?"الإعدادات — "+B:"Settings — "+B, ar?"اللغة وقائمتي وملفات تعريف الارتباط.":"Language, my list and cookies."];
    m["/help"] = [ar?"المساعدة — "+B:"Help — "+B, ar?"أجوبة على أسئلة المشاهدة والدعم.":"Answers about watching and support."];
    m["/studio"] = [ar?"الاستوديو — "+B:"Studio — "+B, ar?"إضافة الحلقات وتعديلها بدون كود.":"Add and edit episodes without code."];
    m["/studio/analytics"] = [ar?"تحليلات الاستوديو — "+B:"Studio analytics — "+B, ar?"أرقام القناة والموقع.":"Channel and site numbers."];
    var v = m[p];
    if(!v && p.indexOf("/episode/")===0){
      var slug = decodeURIComponent(p.slice("/episode/".length));
      var ep = state.eps.filter(function(e){ return e.slug===slug; })[0];
      if(ep) v = [txt(ep,"title")+" — "+B, txt(ep,"desc")||D];
    }
    if(!v) v = [ar?"الصفحة غير موجودة — "+B:"Page not found — "+B, D];
    setMeta(v[0], v[1]);
  }

  function route(){
    var r = parseHash(), p = r.path;
    hideMini();
    setTimeout(paintList, 0);
    window.scrollTo(0,0);
    if(p==="/"||p==="") viewHome();
    else if(p.indexOf("/episodes")===0) viewEpisodes(r.query);
    else if(p.indexOf("/episode/")===0) viewEpisode(decodeURIComponent(p.slice("/episode/".length)));
    else if(p.indexOf("/search")===0) viewSearch(r.query);
    else if(p.indexOf("/mylist")===0) viewMyList();
    else if(p.indexOf("/about")===0) viewAbout();
    else if(p.indexOf("/support")===0) viewSupport();
    else if(p.indexOf("/partners")===0) viewPartners();
    else if(p.indexOf("/newsletter")===0) viewNewsletter();
    else if(p.indexOf("/settings")===0) viewSettings();
    else if(p.indexOf("/help")===0) viewHelp();
    else if(p.indexOf("/terms")===0) viewLegal("terms");
    else if(p.indexOf("/privacy")===0) viewLegal("privacy");
    else if(p.indexOf("/studio/analytics")===0) viewAnalytics();
    else if(p.indexOf("/studio")===0) viewStudio();
    else viewNotFound();
    setActiveNav(p);
    metaFor(p);
  }

  /* ---------- chrome ---------- */
  function openSearch(){ document.getElementById("searchOverlay").hidden=false; var i=document.getElementById("searchInput"); i.value=""; i.focus(); renderSearch(""); }
  function closeSearch(){ document.getElementById("searchOverlay").hidden=true; }
  function renderSearch(q){
    var box=document.getElementById("searchResults");
    var list=state.eps.filter(function(e){
      if(!q) return true;
      return (txt(e,"title")+" "+txt(e,"desc")+" "+txt(e,"series")).toLowerCase().indexOf(q.toLowerCase())>-1;
    }).slice(0,8);
    box.innerHTML = list.length ? list.map(function(e){
      return '<a class="sr-item" href="#/episode/'+esc(e.slug)+'"><img src="'+esc(thumb(e))+'" alt=""><span><strong>'+esc(txt(e,"title"))+"</strong><span>"+esc(e.duration||"")+" · "+esc(txt(e,"series"))+"</span></span></a>";
    }).join("") : '<p class="empty">'+esc(t("no_results"))+"</p>";
  }

  function hideMini(){ var m=document.getElementById("mini"); if(m){ m.hidden=true; var f=m.querySelector("iframe"); if(f) f.src=""; } }
  function showMini(ep){
    var m=document.getElementById("mini"); if(!m) return;
    var id=ytId(ep);
    m.hidden=false;
    m.querySelector(".mini-video").innerHTML = id
      ? '<iframe src="https://www.youtube-nocookie.com/embed/'+esc(id)+'?autoplay=1&mute=1&rel=0" title="" allow="autoplay; encrypted-media" allowfullscreen></iframe>'
      : '<img src="'+esc(thumb(ep))+'" alt="" style="width:100%;height:100%;object-fit:cover">';
    m.querySelector(".mini-body").innerHTML = "<strong>"+esc(txt(ep,"title"))+"</strong><span>"+esc(ep.duration||"")+" · "+esc(txt(ep,"series"))+"</span>";
  }
  function watchMini(){
    var p=document.querySelector(".player"); if(!p) return;
    var slug=(location.hash.split("/episode/")[1]||"").split("?")[0];
    var ep=state.eps.filter(function(e){ return e.slug===decodeURIComponent(slug); })[0];
    if(!ep) return;
    if(typeof IntersectionObserver==="undefined") return;
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting) hideMini(); else showMini(ep); });
    },{threshold:0});
    io.observe(p);
  }

  function setLang(lang){ applyLang(lang); closeLangMenu(); route(); }
  function closeLangMenu(){ var m=document.getElementById("langMenu"); if(m) m.hidden=true; }

  function wireChrome(){
    document.getElementById("searchBtn").addEventListener("click", openSearch);
    document.getElementById("searchClose").addEventListener("click", closeSearch);
    document.getElementById("searchInput").addEventListener("input", function(e){ renderSearch(e.target.value); });
    document.getElementById("searchOverlay").addEventListener("click", function(e){ if(e.target.id==="searchOverlay") closeSearch(); });
    document.addEventListener("keydown", function(e){ if(e.key==="Escape"){ closeSearch(); closeLangMenu(); } });
    var av=document.getElementById("avatarBtn"), avm=document.getElementById("avatarMenu");
    if(av&&avm){
      av.addEventListener("click", function(e){ e.stopPropagation(); avm.hidden=!avm.hidden; av.setAttribute("aria-expanded", avm.hidden?"false":"true"); });
      avm.addEventListener("click", function(){ avm.hidden=true; av.setAttribute("aria-expanded","false"); });
      document.addEventListener("click", function(e){ if(!avm.hidden && !avm.contains(e.target) && e.target!==av){ avm.hidden=true; av.setAttribute("aria-expanded","false"); } });
    }
    document.getElementById("langBtn").addEventListener("click", function(e){
      e.stopPropagation();
      var m=document.getElementById("langMenu"); m.hidden=!m.hidden;
    });
    document.addEventListener("click", function(e){ if(!e.target.closest(".lang-wrap")) closeLangMenu(); });
    document.addEventListener("click", function(ev){
      var b = ev.target.closest ? ev.target.closest("[data-setlang]") : null;
      if(!b) return;
      ev.preventDefault();
      setLang(b.getAttribute("data-setlang"));
    });
    document.getElementById("searchResults").addEventListener("click", function(e){ if(e.target.closest(".sr-item")) closeSearch(); });
    var ck=document.getElementById("cookieBar");
    if(ck){
      if(store("ba-cookie")) ck.hidden=true;
      ck.querySelector(".cookie-accept").addEventListener("click", function(){ store("ba-cookie","accepted"); ck.hidden=true; });
      ck.querySelector(".cookie-reject").addEventListener("click", function(){ store("ba-cookie","rejected"); ck.hidden=true; });
    }
    document.addEventListener("click", function(ev){
      var el = ev.target.closest ? ev.target.closest("[data-mylist]") : null;
      if(!el) return;
      ev.preventDefault(); ev.stopPropagation();
      toggleList(el.getAttribute("data-mylist"));
    });
    document.addEventListener("keydown", function(ev){
      if(ev.key!=="Enter" && ev.key!==" ") return;
      var el = ev.target.closest ? ev.target.closest("[data-mylist]") : null;
      if(!el) return;
      ev.preventDefault(); toggleList(el.getAttribute("data-mylist"));
    });
    var mc=document.querySelector(".mini-close"); if(mc) mc.addEventListener("click", hideMini);
    var nb=document.getElementById("newsletterBtn");
    if(nb) nb.addEventListener("click", function(){ location.hash="#/newsletter"; });
  }

  function boot(data){
    state.site = data.site;
    state.analytics = data.analytics || {};
    state.eps = (data.episodes && data.episodes.episodes) || [];
    wireChrome();
    applyLang(store("ba-lang") || (state.site && state.site.default_language) || "ar");
    wireHoverPreview();
    window.addEventListener("hashchange", function(){ route(); watchMini(); });
    route(); watchMini();
  }

  function mapEp(r){
    return {
      slug:r.slug,
      title_ar:r.title_ar||"", title_en:r.title_en||"",
      desc_ar:r.desc_ar||"", desc_en:r.desc_en||"",
      series_ar:r.series_ar||"", series_en:r.series_en||"",
      duration:r.duration||"",
      youtube_ar:r.youtube_ar||"", youtube_en:r.youtube_en||"",
      poster:r.poster||"", thumb:r.thumb||"", poster_wide:r.poster_wide||"",
      channels:r.channels&&r.channels.length?r.channels:["ar"],
      published:r.published_at||"", is_new:!!r.is_new, featured:!!r.featured
    };
  }
  function localData(){
    return Promise.all([
      fetch("data/site.json").then(function(r){ return r.json(); }),
      fetch("data/episodes.json").then(function(r){ return r.json(); }),
      fetch("data/analytics.json").then(function(r){ return r.ok ? r.json() : {}; }).catch(function(){ return {}; })
    ]).then(function(res){ return {site:res[0], episodes:res[1], analytics:res[2]}; });
  }
  function remoteData(cfg){
    var h={apikey:cfg.anonKey, Authorization:"Bearer "+cfg.anonKey};
    return Promise.all([
      fetch(cfg.url+"/rest/v1/site_settings?select=data&id=eq.1",{headers:h}).then(function(r){ return r.json(); }),
      fetch(cfg.url+"/rest/v1/episodes?select=*&is_published=eq.true&order=sort_order.asc,published_at.desc",{headers:h}).then(function(r){ return r.json(); }),
      fetch("data/analytics.json").then(function(r){ return r.ok ? r.json() : {}; }).catch(function(){ return {}; })
    ]).then(function(res){
      var site=(res[0]&&res[0][0]&&res[0][0].data)||null;
      var eps=(res[1]||[]).map(mapEp);
      if(!site || !eps.length) throw new Error("studio data not ready");
      return {site:site, episodes:{episodes:eps}, analytics:res[2]};
    });
  }
  function loadData(){
    var cfg=window.SUPABASE_CONFIG||{};
    if(cfg.url && cfg.anonKey) return remoteData(cfg).catch(function(){ return localData(); });
    return localData();
  }

  if(window.__DATA__){ boot(window.__DATA__); }
  else {
    loadData().then(boot)
    .catch(function(err){
      app.innerHTML = '<div class="wrap page-head"><h1>Bidayat Anime</h1><p>Could not load site data ('+esc(err.message)+"). Serve the folder over HTTP, or open the standalone preview file.</p></div>";
    });
  }
})();
