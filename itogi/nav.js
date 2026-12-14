// Переключатель месяцев для «Итогов месяца». Генерирует itogi_archive.py — не править руками.
(function(){
  var ROOT='/mf-trk-6c28ea8aa9';
  var bar=document.getElementById('bar'); if(!bar) return;
  var m=location.pathname.match(/\/itogi\/(\d{4}-\d{2})\//);
  fetch(ROOT+'/itogi/months.json?'+Date.now()).then(function(r){return r.json()}).then(function(L){
    if(!L.length) return;
    var cur=m?m[1]:L[L.length-1].ym;
    var css=document.createElement('style');
    css.textContent='#mnav{display:flex;gap:10px;align-items:center;margin-left:14px}'+
      '#mnav select{appearance:none;-webkit-appearance:none;background:#1C1714 url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2710%27 height=%276%27%3E%3Cpath d=%27M0 0l5 6 5-6z%27 fill=%27%23FF6900%27/%3E%3C/svg%3E") no-repeat right 12px center;'+
      'color:#EADFD6;border:1px solid #4A3E36;border-radius:999px;padding:7px 32px 7px 16px;font:inherit;font-size:15px;cursor:pointer}'+
      '#mnav select:hover{border-color:#FF6900}'+
      '#mnav a.btn{text-decoration:none;display:inline-block}';
    document.head.appendChild(css);
    var box=document.createElement('span'); box.id='mnav';
    var sel=document.createElement('select'); sel.title='Выбрать месяц';
    L.slice().reverse().forEach(function(x){
      var o=document.createElement('option'); o.value=x.ym; o.textContent=x.label+(x.ym===L[L.length-1].ym?' · последний':'');
      if(x.ym===cur) o.selected=true; sel.appendChild(o);
    });
    sel.onchange=function(){ location.href=ROOT+'/itogi/'+sel.value+'/#1'; };
    sel.onkeydown=function(e){e.stopPropagation()};
    var a=document.createElement('a'); a.className='btn'; a.href=ROOT+'/itogi/arhiv/'; a.textContent='Все месяцы';
    box.appendChild(sel); box.appendChild(a); bar.appendChild(box);
    ['click','touchstart','touchend'].forEach(function(ev){box.addEventListener(ev,function(e){e.stopPropagation()})});
  }).catch(function(){});
})();
