(function(){
  var btn=document.querySelector('.menu-toggle'),menu=document.getElementById('menu');
  if(!btn||!menu)return;
  btn.addEventListener('click',function(){
    var open=menu.classList.toggle('open');
    btn.setAttribute('aria-expanded',open);
  });
})();
