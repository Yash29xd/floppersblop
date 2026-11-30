(function(){
  var d=document,h=d.documentElement,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function $(s,c){return s?(c||d).querySelector(s):null}
  function $$(s,c){return s?[].slice.call((c||d).querySelectorAll(s)):[]}

  /* theme toggle (persists in localStorage as fb.theme) */
  var tBtn=$('#theme-btn');
  function setTheme(next){
    h.dataset.theme=next;
    try{localStorage.setItem('fb.theme',next)}catch(e){}
    if(tBtn)tBtn.setAttribute('aria-label',next==='dark'?'Switch to light mode':'Switch to dark mode');
  }
  if(tBtn){
    setTheme(h.dataset.theme==='dark'?'dark':'light');
    tBtn.addEventListener('click',function(){
      setTheme(h.dataset.theme==='dark'?'light':'dark');
    });
  }

  /* mobile menu: toggle, outside click, link click, Escape */
  var bg=$('.burger'),nv=$('.main-nav');
  function closeNav(focusBtn){
    if(!nv||!nv.classList.contains('open'))return;
    nv.classList.remove('open');
    bg.setAttribute('aria-expanded','false');
    if(focusBtn&&bg)bg.focus();
  }
  if(bg&&nv){
    bg.addEventListener('click',function(){
      var o=nv.classList.toggle('open');
      bg.setAttribute('aria-expanded',o?'true':'false');
    });
    $$('a',nv).forEach(function(a){
      a.addEventListener('click',function(){closeNav(false)});
    });
    d.addEventListener('click',function(e){
      if(nv.classList.contains('open')&&!nv.contains(e.target)&&!bg.contains(e.target))closeNav(false);
    });
    d.addEventListener('keydown',function(e){
      if(e.key==='Escape')closeNav(true);
    });
  }

  /* stats from config.js */
  var S=window.SITE&&SITE.stats,box=$('#stats');
  function fmt(v,dd){return dd?v.toFixed(dd):Math.round(v).toLocaleString('en-US')}
  if(S&&box){
    box.innerHTML=S.map(function(s){
      var t=s.href?'a':'div',ext=/^https?:/.test(s.href||'');
      var val=fmt(s.n,s.d||0)+(s.x||'');
      return '<'+t+' class="stat"'+(s.href?' href="'+s.href+'"'+(ext?' target="_blank" rel="noopener"':''):'')+'><b>'+val+'</b><span>'+s.label+'</span><small>'+(s.asOf?'as of '+s.asOf:'as previously reported')+'</small></'+t+'>';
    }).join('');
  }

  /* accessible tabs with roving tabindex + hidden="until-found" + beforematch + stacked view + deep #hash */
  var tabActivators=[];
  $$('[data-tabs]').forEach(function(root){
    var list=$('[role="tablist"]',root);
    var tabs=$$('[role="tab"]',list);
    var panels=$$('[role="tabpanel"]',root);
    var shell=root.closest('.tabs-shell')||root;
    var viewBtn=$('.view-toggle',root);
    if(!list||!tabs.length)return;

    function setBtnLabel(btn,txt){
      var lbl=$('.btn-lbl',btn);
      if(lbl)lbl.textContent=txt;
      else btn.textContent=txt;
    }
    function getBtnLabel(btn){
      var lbl=$('.btn-lbl',btn);
      return lbl?lbl.textContent:btn.textContent;
    }

    function activate(tab,focusIt){
      if(shell.classList.contains('is-stacked')&&viewBtn){
        shell.classList.remove('is-stacked');
        viewBtn.setAttribute('aria-pressed','false');
        setBtnLabel(viewBtn,viewBtn.dataset.off||'View all');
      }
      tabs.forEach(function(t,idx){
        var on=t===tab;
        t.setAttribute('aria-selected',on?'true':'false');
        t.tabIndex=on?0:-1;
        var p=panels[idx];
        if(p){
          if(on){
            p.removeAttribute('hidden');
            p.tabIndex=0;
          }else{
            p.setAttribute('hidden','until-found');
            p.removeAttribute('tabindex');
          }
        }
      });
      if(focusIt)tab.focus();
      if(tab.scrollIntoView)tab.scrollIntoView({block:'nearest',inline:'nearest'});
    }

    if(viewBtn){
      viewBtn.dataset.off=getBtnLabel(viewBtn);
      viewBtn.addEventListener('click',function(){
        var all=shell.classList.toggle('is-stacked');
        viewBtn.setAttribute('aria-pressed',all?'true':'false');
        setBtnLabel(viewBtn,all?(viewBtn.dataset.on||'Tabbed view'):viewBtn.dataset.off);
        if(all){
          panels.forEach(function(p){p.removeAttribute('hidden')});
        }else{
          var cur=tabs.find(function(t){return t.getAttribute('aria-selected')==='true'})||tabs[0];
          activate(cur,false);
        }
      });
    }

    tabs.forEach(function(t){
      t.addEventListener('click',function(){activate(t,false)});
    });

    list.addEventListener('keydown',function(e){
      var i=tabs.indexOf(d.activeElement);
      if(i===-1)return;
      var next=-1;
      if(e.key==='ArrowRight')next=(i+1)%tabs.length;
      else if(e.key==='ArrowLeft')next=(i-1+tabs.length)%tabs.length;
      else if(e.key==='Home')next=0;
      else if(e.key==='End')next=tabs.length-1;
      if(next!==-1){
        e.preventDefault();
        activate(tabs[next],true);
      }
    });

    root.addEventListener('beforematch',function(e){
      var idx=panels.indexOf(e.target);
      if(idx!==-1&&tabs[idx])activate(tabs[idx],false);
    });

    tabActivators.push({panels:panels,tabs:tabs,activate:activate});
  });

  function openHashTarget(id){
    if(!id)return false;
    var el=d.getElementById(id);
    if(!el)return false;
    tabActivators.forEach(function(g){
      g.panels.forEach(function(p,idx){
        if((p===el||p.contains(el))&&g.tabs[idx])g.activate(g.tabs[idx],false);
      });
    });
    if(el.tagName==='DETAILS')el.setAttribute('open','');
    el.scrollIntoView({block:'start'});
    return true;
  }
  function syncHash(){
    var id=(location.hash||'').slice(1);
    if(id)openHashTarget(id);
  }
  if(location.hash)syncHash();
  addEventListener('hashchange',syncHash);
  d.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="#"]');
    if(!a)return;
    var id=a.getAttribute('href').slice(1);
    if(id&&id!=='main'&&openHashTarget(id)){
      e.preventDefault();
      try{history.replaceState(null,'','#'+id)}catch(err){location.hash='#'+id}
    }
  });

  /* Ensure CV prints all panels cleanly even before dialog snapshots, then restore */
  function expandPrintPanels(){
    $$('.cv-page [role="tabpanel"]').forEach(function(p){p.removeAttribute('hidden')});
  }
  function restorePrintPanels(){
    $$('.cv-page [data-tabs]').forEach(function(root){
      var shell=root.closest('.tabs-shell')||root;
      if(shell.classList.contains('is-stacked'))return;
      var tabs=$$('[role="tab"]',root),panels=$$('[role="tabpanel"]',root);
      tabs.forEach(function(t,i){
        if(t.getAttribute('aria-selected')!=='true'&&panels[i])panels[i].setAttribute('hidden','until-found');
      });
    });
  }
  addEventListener('beforeprint',expandPrintPanels);
  addEventListener('afterprint',restorePrintPanels);
  $$('[data-action="print-cv"]').forEach(function(btn){
    btn.addEventListener('click',function(){
      expandPrintPanels();
      window.print();
    });
  });

  /* Generic category pill filter (Home projects, About milestones) */
  $$('[data-filter-group]').forEach(function(group){
    var targetSel=group.dataset.filterGroup;
    var pills=$$('.fpill',group);
    var items=$$(targetSel);
    var countEl=$(group.dataset.count||'');
    function applyCat(cat){
      var shown=0;
      items.forEach(function(it){
        var cats=(it.dataset.cat||'').split(/\s+/);
        var ok=(cat==='all'||cats.indexOf(cat)!==-1);
        it.hidden=!ok;
        if(ok)shown++;
      });
      if(countEl)countEl.textContent=shown+' of '+items.length+' shown';
    }
    pills.forEach(function(btn){
      btn.addEventListener('click',function(){
        pills.forEach(function(p){p.setAttribute('aria-pressed',p===btn?'true':'false')});
        applyCat(btn.dataset.filter);
      });
    });
  });

  /* OptiBoostCraft 30-mod live filter */
  var modInp=$('.mod-filter');
  if(modInp){
    var mods=$$('.mod-list li'),modCnt=$('.mod-count');
    modInp.addEventListener('input',function(){
      var q=modInp.value.trim().toLowerCase(),n=0;
      mods.forEach(function(li){
        var ok=!q||li.textContent.toLowerCase().indexOf(q)!==-1;
        li.hidden=!ok;
        if(ok)n++;
      });
      if(modCnt)modCnt.textContent=n+' of '+mods.length+' mods';
    });
  }

  /* Contact email template builder */
  var mb=$('.mail-builder');
  if(mb){
    var topicBtns=$$('.fpill',mb),msgBox=$('.msg-preview',mb),mailLink=$('[data-mail-cta]',mb),copyMsg=$('[data-copy-msg]',mb);
    var templates={
      bug:{subj:'[FloppersBlop] Bug report: <Project name>',body:'Project: <Folix / OptiBoostCraft / Website>\nVersion / Browser / MC version:\nWhat happened:\nSteps to reproduce:'},
      perm:{subj:'[FloppersBlop] Permission request',body:'Page or file link:\nWhat I want to do:\nWill it be modified or commercial?:'},
      collab:{subj:'[FloppersBlop] Collaboration idea',body:'Project or idea:\nWhat I can contribute:\nTimeline / links:'},
      hello:{subj:'[FloppersBlop] Hello',body:'Hi Yash,\n\n'}
    };
    function renderMail(k){
      var t=templates[k]||templates.hello;
      if(msgBox)msgBox.textContent='Subject: '+t.subj+'\n\n'+t.body;
      if(mailLink)mailLink.href='mailto:29aryash@gmail.com?subject='+encodeURIComponent(t.subj)+'&body='+encodeURIComponent(t.body);
      if(copyMsg)copyMsg.dataset.copy=t.subj+'\n\n'+t.body;
    }
    topicBtns.forEach(function(b){
      b.addEventListener('click',function(){
        topicBtns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
        renderMail(b.dataset.topic);
      });
    });
    renderMail('bug');
  }

  /* Copy text button with file:// legacy execCommand fallback & icon-safe feedback */
  function fallbackCopy(val){
    try{
      var ta=d.createElement('textarea');
      ta.value=val;
      ta.setAttribute('readonly','');
      ta.style.cssText='position:fixed;left:-9999px;top:-9999px;opacity:0';
      d.body.appendChild(ta);
      ta.select();
      var ok=d.execCommand('copy');
      d.body.removeChild(ta);
      return ok;
    }catch(e){return false}
  }
  function flashCopied(btn){
    var lbl=$('.btn-lbl',btn),target=lbl||btn;
    if(!btn.dataset.origLabel)btn.dataset.origLabel=target.textContent;
    clearTimeout(btn._copyTimer);
    target.textContent='Copied!';
    btn.classList.add('is-copied');
    btn._copyTimer=setTimeout(function(){
      target.textContent=btn.dataset.origLabel;
      btn.classList.remove('is-copied');
    },1600);
  }
  $$('[data-copy]').forEach(function(btn){
    btn.addEventListener('click',function(){
      var val=btn.dataset.copy||'';
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(val).then(function(){
          flashCopied(btn);
        }).catch(function(){
          if(fallbackCopy(val))flashCopied(btn);
        });
      }else if(fallbackCopy(val)){
        flashCopied(btn);
      }
    });
  });

  /* Fail-safe entrance release */
  var appEls=$$('.appear');
  if(appEls.length){
    appEls.forEach(function(el){
      el.addEventListener('animationend',function(e){
        if(e.target===el)el.classList.add('is-in');
      },{once:true});
    });
    requestAnimationFrame(function(){
      requestAnimationFrame(function(){
        var active=appEls.some(function(el){
          return el.getAnimations&&el.getAnimations().some(function(a){return a.playState==='running'||a.playState==='finished'});
        });
        if(!active)appEls.forEach(function(el){el.classList.add('is-in')});
      });
    });
  }

  /* FAQ & legal accordion controls (with category filter sync on FAQ) */
  var tools=$('.tools');
  if(tools){
    var items=$$(tools.dataset.target||'details');
    var expBtn=$('[data-action="expand"]',tools);
    var colBtn=$('[data-action="collapse"]',tools);
    var searchInp=$('.fsearch',tools);
    var countEl=$('.fcount',tools);
    var emptyEl=$('.fempty');
    var resetBtn=$('[data-action="reset"]');
    var catBtns=$$('.faq-cats .fpill');
    var activeCat='all';

    function applyFilter(){
      var q=searchInp?searchInp.value.trim().toLowerCase():'',shown=0;
      items.forEach(function(it){
        var catOk=(activeCat==='all'||(it.dataset.cat||'').split(/\s+/).indexOf(activeCat)!==-1);
        var txtOk=!q||it.textContent.toLowerCase().indexOf(q)!==-1;
        var match=catOk&&txtOk;
        it.hidden=!match;
        if(match){shown++;if(q)it.setAttribute('open','')}
      });
      if(countEl)countEl.textContent=shown+' of '+items.length+' shown';
      if(emptyEl)emptyEl.hidden=shown>0;
    }

    if(expBtn)expBtn.addEventListener('click',function(){items.forEach(function(it){if(!it.hidden)it.setAttribute('open','')})});
    if(colBtn)colBtn.addEventListener('click',function(){items.forEach(function(it){it.removeAttribute('open')})});
    if(searchInp)searchInp.addEventListener('input',applyFilter);
    catBtns.forEach(function(b){
      b.addEventListener('click',function(){
        catBtns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
        activeCat=b.dataset.cat;
        applyFilter();
      });
    });
    if(resetBtn)resetBtn.addEventListener('click',function(){
      if(searchInp)searchInp.value='';
      activeCat='all';
      catBtns.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.cat==='all'?'true':'false')});
      applyFilter();
      if(searchInp)searchInp.focus();
    });
  }

  /* back to top button */
  var topBtn=d.createElement('button');
  topBtn.type='button';
  topBtn.className='topbtn';
  topBtn.setAttribute('aria-label','Back to top');
  topBtn.textContent='\u2191 Top';
  d.body.appendChild(topBtn);
  topBtn.addEventListener('click',function(){
    window.scrollTo({top:0,behavior:rm?'auto':'smooth'});
  });
  var scrollTick=0;
  function checkScroll(){
    scrollTick=0;
    topBtn.classList.toggle('on',window.scrollY>420);
  }
  addEventListener('scroll',function(){
    if(!scrollTick)scrollTick=requestAnimationFrame(checkScroll);
  },{passive:true});
  checkScroll();
})();