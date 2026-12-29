(function(){
  var saved=localStorage.getItem('golden-brief-lang')||'en';
  function apply(lang){
    document.documentElement.lang=(lang==='bn')?'bn':'en';
    document.querySelectorAll('[data-en]').forEach(function(el){
      el.textContent=(lang==='bn')?el.getAttribute('data-bn'):el.getAttribute('data-en');});
    document.querySelectorAll('[data-en-ph]').forEach(function(el){
      el.placeholder=(lang==='bn')?el.getAttribute('data-bn-ph'):el.getAttribute('data-en-ph');});
    document.querySelectorAll('.lang-switch button').forEach(function(b){
      b.classList.toggle('on',b.getAttribute('data-lang')===lang);});
    localStorage.setItem('golden-brief-lang',lang);
  }
  document.querySelectorAll('.lang-switch button').forEach(function(b){
    b.addEventListener('click',function(){apply(b.getAttribute('data-lang'));});});
  apply(saved);
  // Latest news search + category filter + load more
  var search=document.getElementById('news-search'),grid=document.getElementById('news-grid');
  if(search&&grid){
    var active='all',loaded=false;
    function filter(){
      var q=search.value.trim().toLowerCase(),visible=0;
      grid.querySelectorAll('.card').forEach(function(card){
        var extra=card.getAttribute('data-extra')&&!loaded&&active==='all'&&!q;
        var ok=!extra&&(active==='all'||card.getAttribute('data-cat')===active)&&
               (!q||card.getAttribute('data-search').indexOf(q)>-1||card.textContent.toLowerCase().indexOf(q)>-1);
        card.style.display=ok?'':'none'; if(ok)visible++;});
      var nr=document.getElementById('no-results'); if(nr)nr.hidden=visible>0;
    }
    search.addEventListener('input',filter);
    document.querySelectorAll('.chip').forEach(function(chip){
      chip.addEventListener('click',function(){
        document.querySelectorAll('.chip').forEach(function(c){c.classList.remove('on');});
        chip.classList.add('on'); active=chip.getAttribute('data-filter'); filter();});});
    var lm=document.getElementById('load-more');
    if(lm){lm.addEventListener('click',function(){loaded=true;filter();lm.style.display='none';});}
    filter();
  }
  // Demo forms (newsletter + contact)
  document.querySelectorAll('[data-demo-form]').forEach(function(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var msg=form.querySelector('.form-msg')||form.parentElement.querySelector('.form-msg');
      if(msg)msg.hidden=false; form.reset();});});
  // Reading progress
  var bar=document.getElementById('reading-progress');
  if(bar){window.addEventListener('scroll',function(){
    var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
    bar.style.width=(max>0?(h.scrollTop/max)*100:0)+'%';});}
  // Share / copy link
  var share=document.getElementById('share-btn');
  if(share){share.addEventListener('click',function(){
    var done=function(){var m=document.getElementById('share-msg'); if(m)m.hidden=false;};
    if(navigator.share){navigator.share({title:document.title,url:window.location.href}).then(done).catch(done);}
    else if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(window.location.href).then(done).catch(done);
    }else{done();}});}
})();
