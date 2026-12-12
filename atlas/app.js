const organs=[
 ['Ротова порожнина','mouth','Травлення починається тут. Зуби подрібнюють їжу, язик змішує її зі слиною та формує грудку для ковтання. Амілаза слини починає розщеплювати крохмаль.'],
 ['Шлунок','stomach','М’язові стінки перемішують їжу зі шлунковим соком. Хлоридна кислота створює кисле середовище, у якому пепсин починає розщеплювати білки.'],
 ['Печінка й підшлункова залоза','glands','Печінка утворює жовч, яка подрібнює великі краплі жиру на дрібні. Підшлункова залоза виділяє сік із ферментами для розщеплення білків, жирів і вуглеводів. Обидва секрети надходять до дванадцятипалої кишки.'],
 ['Тонка кишка','small','За дванадцятипалою кишкою йдуть порожня та клубова. Складки й ворсинки слизової збільшують поверхню всмоктування. Продукти травлення потрапляють у кров і лімфу.'],
 ['Товста кишка','colon','До її складу входять сліпа, ободова та пряма кишки. Тут всмоктуються вода й солі, працюють кишкові бактерії та формуються калові маси.']
];
const $=s=>document.querySelector(s);
function selectOrgan(i){
 const [name,img,description]=organs[i];
 $('#detail').innerHTML='<img src="assets/'+img+'.jpg" alt="'+name+'"><div><small>Будова та функції</small><h3>'+name+'</h3><p>'+description+'</p></div>';
 [...$('#organs').children].forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
}
organs.forEach(([name],i)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>selectOrgan(i);$('#organs').append(b)});
selectOrgan(0);
document.querySelectorAll('[data-organ]').forEach(a=>a.onclick=()=>selectOrgan(Number(a.dataset.organ)));
function menu(open){$('#nav').classList.toggle('open',open);$('.menu').setAttribute('aria-expanded',open)}
$('.menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
$('#nav').onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('.menu').focus()}});
const questions=[
 ['Де починається розщеплення крохмалю?',['У шлунку','У ротовій порожнині','У товстій кишці'],1,'Амілаза слини діє на крохмаль уже під час жування.'],
 ['Який орган утворює жовч?',['Печінка','Жовчний міхур','Підшлункова залоза'],0,'Жовч утворюється в печінці та накопичується у жовчному міхурі.'],
 ['Що збільшує поверхню всмоктування тонкої кишки?',['Зуби','Слинні залози','Кишкові ворсинки'],2,'Ворсинки слизової оболонки містять кровоносні й лімфатичні капіляри.']
];
let step=0,score=0;
function question(focus=false){
 $('progress').value=step;
 const q=$('#question'), f=$('#feedback');f.replaceChildren();
 if(step===questions.length){q.innerHTML='<h3 tabindex="-1">Твій результат — '+score+' із '+questions.length+'</h3><button>Спробувати ще раз</button>';q.querySelector('button').onclick=()=>{score=step=0;question(true)}}
 else{const [title,choices,answer,why]=questions[step];q.innerHTML='<small>Запитання '+(step+1)+' з 3</small><h3 tabindex="-1">'+title+'</h3>';
 choices.forEach((choice,i)=>{const b=document.createElement('button');b.textContent=choice;q.append(b);b.onclick=()=>{q.querySelectorAll('button').forEach(el=>el.disabled=true);b.classList.add(i===answer?'correct':'incorrect');q.querySelectorAll('button')[answer].classList.add('correct');if(i===answer)score++;f.textContent=(i===answer?'Правильно. ':'Правильна відповідь — '+choices[answer]+'. ')+why;const next=document.createElement('button');next.textContent=step===2?'Результат':'Наступне запитання';next.onclick=()=>{step++;question(true)};f.append(next);next.focus()}})}
 if(focus)q.querySelector('h3').focus();
}
question();
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrived');observer.unobserve(e.target)}}));
document.querySelectorAll('.block h2,.lesson').forEach(e=>observer.observe(e));
let scheduled=false;
addEventListener('scroll',()=>{if(scheduled||reduced.matches||scrollY>900)return;scheduled=true;requestAnimationFrame(()=>{$('.specimen').style.setProperty('--shift',Math.min(scrollY*.04,16)+'px');scheduled=false})},{passive:true});
const cta=$('.cta');cta.onpointermove=e=>{if(e.pointerType!=='mouse'||reduced.matches)return;const r=cta.getBoundingClientRect();cta.style.transform='translate('+((e.clientX-r.left-r.width/2)*.07)+'px,'+((e.clientY-r.top-r.height/2)*.1)+'px)'};cta.onpointerleave=()=>cta.style.transform='';
const reader = $('#reader');
let lessonNumber = 1;
let slideNumber = 1;
const lessonLengths = [22, 26];
function displaySlide() {
 const total = lessonLengths[lessonNumber - 1];
 $('#slide').src = 'assets/' + lessonNumber + '/p-' + String(slideNumber).padStart(2, '0') + '.jpg';
 $('#slide').alt = 'Урок ' + lessonNumber + ', слайд ' + slideNumber;
 $('#position').textContent = slideNumber + ' із ' + total;
 $('#prev').disabled = slideNumber === 1;
 $('#next').disabled = slideNumber === total;
}
document.querySelectorAll('[data-lesson]').forEach(button => {
 button.onclick = () => {
  lessonNumber = Number(button.dataset.lesson);
  slideNumber = 1;
  $('#reader-title').textContent = button.closest('.lesson').querySelector('h3').textContent;
  displaySlide();
  reader.showModal();
 };
});
$('#close').onclick = () => reader.close();
$('#prev').onclick = () => { slideNumber--; displaySlide(); };
$('#next').onclick = () => { slideNumber++; displaySlide(); };
reader.onkeydown = event => {
 if (event.key === 'ArrowRight') $('#next').click();
 if (event.key === 'ArrowLeft') $('#prev').click();
};
reader.onclick = event => { if(event.target === reader) reader.close(); };
const plate = $('.plate');
plate.onpointermove = event => {
 if (event.pointerType !== 'mouse' || reduced.matches) return;
 const box = plate.getBoundingClientRect();
 plate.style.setProperty('--scan', ((event.clientY - box.top) / box.height * 100) + '%');
};
const titleAccent = $('h1 em');
titleAccent.setAttribute('aria-label', titleAccent.textContent);
titleAccent.replaceChildren(...Array.from(titleAccent.textContent,(letter,index)=>{
 const glyph=document.createElement('i');
 glyph.textContent=letter;
 glyph.setAttribute('aria-hidden','true');
 glyph.style.setProperty('--order',index);
 return glyph;
}));
document.addEventListener('click',event=>{if(!event.target.closest('header'))menu(false)});
