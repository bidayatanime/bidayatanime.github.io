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
      hero_tag:"حلقة جديدة كل يوم، مجانًا على يوتيوب.",
      lang_label:"English",
      ep_title:"كل الحلقات", ep_intro:"كل حلقة في مكان واحد، الأحدث أولًا: حكايات أنمي عن كيف بدأت الأشياء.",
      filter_all:"الكل", filter_new:"جديد هذا الأسبوع", filter_ar:"بالعربية", filter_en:"بالإنجليزية",
      filter_series:"حسب السلسلة",
      search_ph:"ابحث عن حلقة أو موضوع…", search_intro:"ابحث في العناوين والأوصاف والسلاسل، بالعربية أو الإنجليزية.",
      popular:"الأكثر بحثًا", top_searches:"أكثر الحلقات مشاهدة",
      no_results:"لا توجد حلقات مطابقة.", empty_eps:"لا توجد حلقات بعد.",
      up_next:"شاهد بعدها", related:"من نفس السلسلة", on_youtube:"شاهد على يوتيوب",
      languages:"لغتان", minutes:"دقيقة",
      no_video:"لم يُضَف فيديو يوتيوب لهذه الحلقة بعد. أضفه من الاستوديو ليظهر المشغّل هنا.",
      mylist_title:"قائمتي", mylist_intro:"الحلقات التي أضفتها على هذا الجهاز.", mylist_empty:"قائمتك فارغة. اضغط «أضف إلى قائمتي» في أي حلقة.",
      about_h1:"حكايات أنمي عن كيف بدأت الأشياء",
      footer_blurb:"حكايات أنمي سينمائية عن كيف بدأت الأشياء: من أول شرارة كهرباء إلى أول طيران. حلقة جديدة كل يوم، مجانًا على يوتيوب.",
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
      placeholder:"يُستكمل مع ربط الخدمة", demo_note:"نسخة أولية — الحلقات هنا بيانات تجريبية لعرض الشكل فقط"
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
      hero_tag:"A new episode every day, free on YouTube.",
      lang_label:"العربية",
      ep_title:"All episodes", ep_intro:"Every episode in one place, newest first: anime stories about where things began.",
      filter_all:"All", filter_new:"New this week", filter_ar:"Arabic", filter_en:"English",
      filter_series:"By series",
      search_ph:"Search episodes, topics, series…", search_intro:"Search titles, descriptions and series, in Arabic or English.",
      popular:"Popular searches", top_searches:"Top searches",
      no_results:"No matching episodes.", empty_eps:"No episodes yet.",
      up_next:"Up next", related:"More from this series", on_youtube:"Watch on YouTube",
      languages:"2 languages", minutes:"min",
      no_video:"No YouTube video attached to this episode yet. Add it in the studio and the player appears here.",
      mylist_title:"My list", mylist_intro:"Episodes you added on this device.", mylist_empty:"Your list is empty. Tap “Add to my list” on any episode.",
      about_h1:"Anime stories about where things began",
      footer_blurb:"Cinematic anime stories about how things began: from the first spark of electricity to the first flight. A new episode every day, free on YouTube.",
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
      placeholder:"Completed once the service is connected", demo_note:"First build — the episodes here are sample data to show the layout"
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
    document.title = state.lang==="ar" ? "بدايات أنمي — Bidayat Anime" : "Bidayat Anime — anime stories about where things began";
    var bar=document.getElementById("demoBar");
    if(bar) bar.textContent = state.site && state.site.demo ? t("demo_note") : "";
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
      '<ul class="teaser-list"><li>• '+esc(state.lang==="ar"?"حلقة جديدة كل يوم":"A new episode every day")+"</li>"+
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
      grid.innerHTML = list.length ? list.map(function(e){ return tcardHTML(e); }).join("") : '<p class="empty">'+esc(t("no_results"))+"</p>";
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
      : '<div class="player"><div class="player-poster"><img src="'+esc(ep.poster_wide||poster(ep))+'" alt="'+esc(txt(ep,"title"))+'"></div>'+
        '<div class="player-play"><span><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/></svg></span></div>'+
        '<div class="player-note">'+esc(t("no_video"))+"</div></div>";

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
      box.innerHTML = list.length ? list.map(function(e){ return tcardHTML(e); }).join("") : '<p class="empty">'+esc(t("no_results"))+"</p>";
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
      (list.length ? '<div class="lib-grid">'+list.map(function(e){ return tcardHTML(e); }).join("")+"</div>"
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

  function placeholderNote(msg){
    return '<p class="fineprint" style="color:var(--accent)">'+esc(msg||t("placeholder"))+"</p>";
  }

  function money(v){ return v===null||v===undefined||v==="" ? null : "$"+Number(v).toLocaleString("en-US"); }
  function viewSupport(){
    var sup=(state.site&&state.site.support)||{};
    var amounts=(sup.amounts&&sup.amounts.length?sup.amounts:[5,10,50,100,300,500,1000,1500]);
    var raisedTxt=money(sup.raised)||"[ ____ ]", goalTxt=money(sup.goal)||"[ ____ ]";
    var pct=(sup.raised&&sup.goal)?Math.max(1,Math.min(100,Math.round(sup.raised/sup.goal*100))):8;
    var supportersTxt=sup.supporters?Number(sup.supporters).toLocaleString("en-US"):"[ ____ ]";
    app.innerHTML = '<div class="wrap" style="padding-block:36px 10px"><div class="two-col"><div>'+
      '<div class="support-hero"><img src="'+esc(thumb(state.eps[0]||{}))+'" alt=""><div class="inner">'+
      '<span class="eyebrow">'+esc(t("support"))+"</span>"+
      "<h2>"+esc(state.lang==="ar"?"صناعة هذه الحكايات عمل حقيقي.":"Making these stories takes real work.")+"</h2>"+
      "<p>"+esc(state.lang==="ar"?"كل حلقة تستغرق أسابيع من الرسم والتحريك والصوت. دعمك يدفع الحلقة التالية.":"Each episode takes weeks of drawing, animation and sound. Your support pays for the next one.")+"</p>"+
      '<div class="quote">'+esc(state.lang==="ar"?"«حلقة جديدة كل يوم، مجانًا على يوتيوب» — وهدفه أن تبقى مجانية.":"“A new episode every day, free on YouTube” — and the goal is to keep it that way.")+"</div>"+
      "</div></div>"+
      '<div class="stat-card"><h3>'+esc(state.lang==="ar"?"ادعم الجيل القادم.":"Support the next generation.")+"</h3>"+
      '<div class="stat">'+esc(raisedTxt)+'</div><div class="fineprint">'+esc((state.lang==="ar"?"ما تم جمعه من هدف ":"raised of ")+goalTxt)+"</div>"+
      '<div class="bar"><i style="width:'+pct+'%"></i></div>'+
      '<div class="fineprint">'+esc(supportersTxt+" "+(state.lang==="ar"?"داعم":"supporters"))+"</div></div></div>"+
      '<div class="panel"><h3>'+esc(state.lang==="ar"?"اختر مبلغك":"Choose your support")+'</h3><div class="panel-title">'+esc(state.lang==="ar"?"اجعل الحلقة القادمة ممكنة":"Make the next episode possible")+"</div>"+
      '<div class="amounts">'+amounts.map(function(a,i){ return '<button type="button" class="'+(i===1?"on":"")+'">'+a+"<small>"+esc(sup.currency||"USD")+"</small></button>"; }).join("")+"</div>"+
      '<label class="field"><span>$</span><input type="number" placeholder="'+esc(state.lang==="ar"?"مبلغ آخر":"Custom amount")+'" inputmode="decimal"></label>'+
      '<button class="pay-primary" type="button">'+esc(state.lang==="ar"?"ادفع بالبطاقة":"Pay with card / Apple Pay / Google Pay")+"</button>"+
      '<button class="pay-crypto" type="button">'+esc(state.lang==="ar"?"ادفع بعملة رقمية":"Pay with crypto")+"</button>"+
      placeholderNote(state.lang==="ar"?"الدفع يحتاج حساب مزوّد دفع (Stripe أو PayPal) ولم يُربط بعد.":"Payments need a payment provider account (Stripe or PayPal) and are not connected yet.")+
      "</div></div></div>";
  }

  function viewPartners(){
    var tiers=[[250,2],[500,5],[1000,12],[2500,30],[5000,70],[10000,"all"]];
    app.innerHTML = '<div class="wrap" style="padding-block:36px 10px"><div class="two-col"><div>'+
      '<div class="support-hero"><img src="'+esc(thumb(state.eps[2]||state.eps[0]||{}))+'" alt=""><div class="inner">'+
      '<span class="eyebrow">'+esc(t("partners"))+"</span>"+
      "<h2>"+esc(state.lang==="ar"?"ساعد بدايات أنمي في صناعة حلقات جديدة.":"Help Bidayat Anime make new episodes.")+"</h2>"+
      "<p>"+esc(state.lang==="ar"?"شعارك في نهاية الحلقة وعلى جدار الشكر. من 250 دولارًا.":"Your logo in the end credits and on our wall of thanks. From $250.")+"</p></div></div>"+
      '<div class="social-stats">'+
      ["youtube","tiktok","instagram","facebook"].map(function(k){
        var v=((state.site.social||{}).followers||{})[k]||"[ __ ]";
        return '<div><strong>'+esc(v)+'</strong><span>'+k.charAt(0).toUpperCase()+k.slice(1)+"</span></div>";
      }).join("")+"</div>"+
      "</div>"+
      '<div class="panel"><h3>'+esc(state.lang==="ar"?"اختر مستواك":"Choose your level")+'</h3><div class="panel-title">'+esc(state.lang==="ar"?"ارعَ الحلقة القادمة":"Sponsor the next episode")+"</div>"+
      '<div class="amounts">'+tiers.map(function(tr,i){ return '<button type="button" class="'+(i===0?"on":"")+'">'+tr[0].toLocaleString("en-US")+"<small>"+(tr[1]==="all"?(state.lang==="ar"?"كل الحلقات":"all episodes"):(tr[1]+(state.lang==="ar"?" حلقة":" episodes")))+"</small></button>"; }).join("")+"</div>"+
      '<label class="field"><span>$</span><input type="number" placeholder="'+esc(state.lang==="ar"?"مبلغ آخر":"Other amount")+'" inputmode="decimal"></label>'+
      '<button class="pay-primary" type="button">'+esc(state.lang==="ar"?"تابع":"Continue")+"</button>"+
      placeholderNote(state.lang==="ar"?"الرعاية تحتاج مزوّد دفع وحسابًا للشركة، ولم يُربطا بعد.":"Sponsorship needs a payment provider and a company account, not connected yet.")+
      "</div></div></div>";
  }

  function viewNewsletter(){
    app.innerHTML = '<div class="wrap"><div class="legal">'+
      "<h1>"+esc(t("newsletter_title"))+"</h1><p>"+esc(t("newsletter_note"))+"</p>"+
      '<form class="newsletter" onsubmit="return false"><label class="field"><input type="email" placeholder="'+esc(t("email_ph"))+'"></label>'+
      '<button class="btn btn-primary" type="button">'+esc(t("notify"))+"</button></form>"+
      placeholderNote(state.lang==="ar"?"النشرة تحتاج خدمة بريد (Mailchimp أو Buttondown) ولم تُربط بعد.":"The newsletter needs an email service (Mailchimp or Buttondown) and is not connected yet.")+
      "</div></div>";
  }

  function viewLegal(kind){
    var isAr = state.lang==="ar";
    var title = kind==="terms" ? t("terms") : t("privacy");
    var body = isAr
      ? (kind==="terms"
        ? "<p class=\"updated\">مسودة أولية — تحتاج مراجعة قبل النشر.</p><h2>الخدمة</h2><p>موقع بدايات أنمي يعرض حلقات مصوّرة منشورة على يوتيوب. المشاهدة عبر يوتيوب تخضع لشروط يوتيوب.</p><h2>المحتوى</h2><p>كل الحقوق محفوظة لبدايات أنمي. لا يُعاد نشر الحلقات دون إذن.</p><h2>الحسابات</h2><p>لا يحتاج الموقع إلى حساب للمشاهدة. قائمة «قائمتي» تُحفظ على جهازك فقط.</p><h2>التواصل</h2><p>[بريد التواصل القانوني]</p>"
        : "<p class=\"updated\">مسودة أولية — تحتاج مراجعة قبل النشر.</p><h2>من نحن</h2><p>بدايات أنمي ([الاسم القانوني])، [العنوان].</p><h2>ما نجمعه</h2><p>لا نستخدم حسابات ولا تتبّعًا إعلانيًا. نخزّن على جهازك: اللغة المختارة، وقائمة الحلقات، وموافقتك على ملفات الارتباط.</p><h2>الاستضافة</h2><p>[مزوّد الاستضافة] يعالج بيانات تقنية (عنوان IP، سجلات الخادم).</p><h2>حقوقك</h2><p>يمكنك طلب حذف أي بيانات بالتواصل معنا على [بريد التواصل].</p>")
      : (kind==="terms"
        ? "<p class=\"updated\">Draft, needs a legal review before launch.</p><h2>The service</h2><p>Bidayat Anime shows animated episodes published on YouTube. Watching on YouTube is governed by YouTube's terms.</p><h2>Content</h2><p>All rights reserved. Episodes may not be re-uploaded without permission.</p><h2>Accounts</h2><p>No account is needed to watch. “My list” is stored on your device only.</p><h2>Contact</h2><p>[legal contact email]</p>"
        : "<p class=\"updated\">Draft, needs a legal review before launch.</p><h2>Who we are</h2><p>Bidayat Anime ([legal entity]), [address].</p><h2>What we collect</h2><p>No accounts and no advertising trackers. On your device we store: your language, your list, and your cookie choice.</p><h2>Hosting</h2><p>[hosting provider] processes technical data (IP address, server logs).</p><h2>Your rights</h2><p>Ask us to delete any data at [contact email].</p>");
    app.innerHTML = '<div class="wrap"><div class="legal"><h1>'+esc(title)+"</h1>"+body+"</div></div>";
  }

  function viewStudio(){
    var cfg = state.analytics || {};
    var ar = state.lang==="ar";
    app.innerHTML = '<div class="wrap"><div class="studio-wrap">'+
      "<h1>"+esc(t("studio_h1"))+"</h1><p>"+esc(t("studio_intro"))+"</p>"+
      '<div class="studio-tabs"><a class="on" href="#/studio">'+esc(ar?"نظرة عامة":"Overview")+'</a><a href="#/studio/analytics">'+esc(ar?"التحليلات":"Analytics")+'</a></div>'+
      '<div class="studio-box"><h3>'+esc(ar?"إضافة حلقة":"Add an episode")+"</h3><p>"+esc(ar
        ? "الاستوديو يعمل على app.pagescms.org بحساب bidayatanime@gmail.com. كل حفظ هناك يُحدّث الموقع تلقائيًا."
        : "The studio runs on app.pagescms.org under bidayatanime@gmail.com. Every save there updates this site by itself.")+"</p>"+
        '<p><a class="btn btn-primary" href="https://app.pagescms.org/github/bidayatanime/bidayatanime.github.io/main" target="_blank" rel="noopener">'+esc(ar?"افتح الاستوديو":"Open the studio")+"</a></p></div>"+
      '<div class="studio-box"><h3>'+esc(ar?"الحقول التي تملأها لكل حلقة":"Fields you fill for each episode")+"</h3><ol>"+
      (ar
        ? "<li>العنوان بالعربية والعنوان بالإنجليزية</li><li>الوصف بالعربية والإنجليزية</li><li>صورة الغلاف</li><li>معرّف فيديو يوتيوب لكل قناة</li><li>السلسلة والمدة وتاريخ النشر</li><li>هل تظهر كحلقة جديدة؟ وهل تظهر في الواجهة الرئيسية؟</li>"
        : "<li>Arabic title and English title</li><li>Arabic and English description</li><li>Cover image</li><li>YouTube video id for each channel</li><li>Series, duration, publish date</li><li>Mark as new? Feature on the home page?</li>")+
      "</ol></div></div></div>";
  }

  /* ---------- analytics ---------- */
  function analyticsCards(cfg){
    var ar = state.lang==="ar";
    var yt = cfg.youtube||{}, ga = cfg.ga4||{};
    var ytReady = yt.apiKey && yt.channelId, gaReady = ga.propertyId && ga.clientId;
    function card(title, body, ready, hint){
      return '<div class="an-card"><div class="an-head"><h3>'+esc(title)+'</h3><span class="an-dot '+(ready?"on":"")+'"></span></div>'+body+
        (!ready ? '<p class="an-hint">'+esc(hint)+'</p>' : "")+'</div>';
    }
    var ytBody = ytReady ? '<div class="an-nums" id="ytNums"><span>—</span></div><div id="ytTable" class="an-table"></div>'
      : '<div class="an-nums"><span>—</span><span>—</span><span>—</span></div>';
    var gaBody = gaReady ? '<div class="an-nums" id="gaNums"><span>—</span><span>—</span><span>—</span></div><div id="gaSources" class="an-table"></div>'
      : '<div class="an-nums"><span>—</span><span>—</span><span>—</span></div>';
    var rtBody = gaReady ? '<div class="an-big" id="gaRealtime">—</div>' : '<div class="an-big">—</div>';
    return '<div class="an-grid">'+
      card(ar?"القناة على يوتيوب":"YouTube channel", ytBody, !!ytReady, ar?"يحتاج مفتاح YouTube Data API ومعرّف القناة":"Needs a YouTube Data API key and the channel id")+
      card(ar?"زيارات الموقع":"Site traffic", gaBody, !!gaReady, ar?"يحتاج خاصية GA4 ومعرّف عميل OAuth":"Needs a GA4 property and an OAuth client id")+
      card(ar?"على الموقع الآن":"On the site right now", rtBody, !!gaReady, ar?"نفس إعداد GA4":"Same GA4 setup")+
      "</div>";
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
    else if(p.indexOf("/terms")===0) viewLegal("terms");
    else if(p.indexOf("/privacy")===0) viewLegal("privacy");
    else if(p.indexOf("/studio/analytics")===0) viewAnalytics();
    else if(p.indexOf("/studio")===0) viewStudio();
    else viewNotFound();
    setActiveNav(p);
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
    document.querySelectorAll("[data-setlang]").forEach(function(b){ b.addEventListener("click", function(){ setLang(b.getAttribute("data-setlang")); }); });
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

  if(window.__DATA__){ boot(window.__DATA__); }
  else {
    Promise.all([
      fetch("data/site.json").then(function(r){ return r.json(); }),
      fetch("data/episodes.json").then(function(r){ return r.json(); }),
      fetch("data/analytics.json").then(function(r){ return r.ok ? r.json() : {}; }).catch(function(){ return {}; })
    ]).then(function(res){ boot({site:res[0], episodes:res[1], analytics:res[2]}); })
    .catch(function(err){
      app.innerHTML = '<div class="wrap page-head"><h1>Bidayat Anime</h1><p>Could not load site data ('+esc(err.message)+"). Serve the folder over HTTP, or open the standalone preview file.</p></div>";
    });
  }
})();
