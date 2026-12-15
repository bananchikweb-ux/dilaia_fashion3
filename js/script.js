(function(){
// НАСТРОЙКА: вставьте сюда адрес приёма заявок (например, из Formspree), чтобы заявки с файлом приходили на почту.
var FORM_ENDPOINT='', WHATSAPP='77076376603';
var $=function(i){return document.getElementById(i)};
var nav=$('nav'),burger=$('burger');
burger.onclick=function(){burger.setAttribute('aria-expanded',nav.classList.toggle('open'))};
nav.onclick=function(){nav.classList.remove('open');burger.setAttribute('aria-expanded',false)};
document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var t=$(a.getAttribute('href').slice(1));if(!t)return;e.preventDefault();t.scrollIntoView()})});
$('cards').addEventListener('click',function(e){var c=e.target.closest('.card');if(c)$('f-service').value=c.dataset.s});
var shots=[].slice.call(document.querySelectorAll('.shot')).filter(function(s){return s.querySelector('img')}),cur=0;
$('filters').onclick=function(e){var b=e.target.closest('button');if(!b)return;$('grid').classList.toggle('filtered',!!b.dataset.f);this.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});shots.forEach(function(s){s.hidden=!!b.dataset.f&&s.dataset.c.split(' ').indexOf(b.dataset.f)<0})};
function show(i){var v=shots.filter(function(s){return !s.hidden});cur=(i+v.length)%v.length;var im=v[cur].querySelector('img');$('big').src=im.src;$('big').alt=im.alt;$('cap').textContent=v[cur].textContent.trim()}
shots.forEach(function(s){s.onclick=function(){show(shots.filter(function(x){return !x.hidden}).indexOf(s));$('box').showModal()}});
$('prev').onclick=function(){show(cur-1)};$('next').onclick=function(){show(cur+1)};$('close').onclick=function(){$('box').close()};
$('box').addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
$('box').onclick=function(e){if(e.target===this)this.close()};
var file=null,input=$('f-file'),drop=$('drop');
function setFile(f){$('ferr').textContent='';$('done').hidden=true;
 if(f&&!/\.(png|jpe?g|webp|pdf|ai|psd|svg)$/i.test(f.name)){$('ferr').textContent='Этот формат не подойдёт. Выберите PNG, JPG, PDF, AI, PSD или SVG.';f=null}
 if(f&&f.size>20*1048576){$('ferr').textContent='Файл больше 20 МБ. Сожмите его или отправьте ссылку в описании.';f=null}
 file=f;$('preview').hidden=!f;if(!f){input.value='';return}
 $('fname').textContent=f.name+' · '+(f.size/1048576).toFixed(1)+' МБ';
 var t=$('thumb');t.hidden=!/^image\//.test(f.type);if(!t.hidden){var r=new FileReader();r.onload=function(){t.src=r.result};r.readAsDataURL(f)}}
input.onchange=function(){setFile(input.files[0]||null)};
$('remove').onclick=function(){setFile(null)};
['dragover','dragenter'].forEach(function(n){drop.addEventListener(n,function(e){e.preventDefault();drop.classList.add('over')})});
drop.addEventListener('dragleave',function(){drop.classList.remove('over')});
drop.addEventListener('drop',function(e){e.preventDefault();drop.classList.remove('over');setFile(e.dataTransfer.files[0]||null)});
function check(){var ok=true,first=null;
 [['f-name',function(v){return v.trim().length>1},'Напишите ваше имя'],['f-phone',function(v){return v.replace(/\D/g,'').length>=10},'Укажите номер: не меньше 10 цифр'],['f-service',function(v){return !!v},'Выберите услугу'],['f-qty',function(v){return +v>=1&&Number.isInteger(+v)},'Укажите целое число от 1'],['f-text',function(v){return v.trim().length>2},'Коротко опишите заказ']].forEach(function(r){var el=$(r[0]),good=r[1](el.value);el.setAttribute('aria-invalid',!good);el.parentNode.querySelector('.err').textContent=good?'':r[2];if(!good){ok=false;first=first||el}});
 if(first)first.focus();return ok}
function el(tag,text,cls){var n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}
$('form').addEventListener('input',function(e){if(e.target!==input)$('done').hidden=true});
$('form').addEventListener('submit',function(e){e.preventDefault();if(!check())return;
 var msg='Здравствуйте! Заявка с сайта Dilaia-Fashion\nИмя: '+$('f-name').value.trim()+'\nТелефон: '+$('f-phone').value.trim()+'\nУслуга: '+$('f-service').value+'\nКоличество: '+$('f-qty').value+'\nЗаказ: '+$('f-text').value.trim()+(file?'\nМакет: '+file.name+' (прикреплю в чат)':'');
 var done=$('done');done.textContent='';done.hidden=false;
 if(FORM_ENDPOINT){var data=new FormData($('form'));if(file)data.append('file',file);$('send').disabled=true;done.textContent='Отправляем…';
  fetch(FORM_ENDPOINT,{method:'POST',body:data,headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw 0;$('form').reset();setFile(null);done.hidden=false;done.textContent='Заявка отправлена. Мы свяжемся с вами по указанному номеру.'}).catch(function(){whatsapp(msg,'Не удалось отправить заявку через сайт. Отправьте её в WhatsApp.')}).then(function(){$('send').disabled=false});return}
 whatsapp(msg,'Остался один шаг: отправьте заявку в WhatsApp.')});
function whatsapp(msg,title){var done=$('done');done.textContent='';done.hidden=false;
 done.appendChild(el('h3',title));
 if(file)done.appendChild(el('p','После отправки текста прикрепите в тот же чат файл «'+file.name+'». Сам по себе он не передаётся.'));
 done.appendChild(el('pre',msg));
 var row=el('div','','btns'),a=el('a','Открыть WhatsApp','btn solid');a.href='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(msg);a.target='_blank';a.rel='noopener';
 var c=el('button','Скопировать текст','btn');c.type='button';c.onclick=function(){function sel(){var r=document.createRange();r.selectNodeContents(done.querySelector('pre'));getSelection().removeAllRanges();getSelection().addRange(r);c.textContent='Текст выделен, скопируйте его'}
  try{navigator.clipboard.writeText(msg).then(function(){c.textContent='Скопировано'},sel)}catch(x){sel()}};
 row.appendChild(a);row.appendChild(c);done.appendChild(row);done.scrollIntoView({block:'nearest'})}
})();
