/* WINTER THEME */
(function(){
  document.body.classList.add('winter');
  var b=document.createElement('div');b.className='winter-banner';
  b.textContent='❄️ Happy holidays from Elena\u2019s Happy Paws! Away 21 Dec – 8 Jan 🎄';
  document.body.insertBefore(b,document.body.firstChild);
  var s=document.createElement('div');s.id='snow';document.body.appendChild(s);
  var n=window.innerWidth<600?25:50,ch=['❄','❅','❆','•'];
  for(var i=0;i<n;i++){
    var f=document.createElement('span');f.className='flake';
    f.textContent=ch[i%ch.length];
    f.style.left=Math.random()*100+'vw';
    f.style.fontSize=(8+Math.random()*16)+'px';
    f.style.opacity=.5+Math.random()*.5;
    f.style.animationDuration=(8+Math.random()*10)+'s';
    f.style.animationDelay=(-Math.random()*15)+'s';
    f.style.setProperty('--drift',(Math.random()*120-60)+'px');
    s.appendChild(f);
  }
})();
