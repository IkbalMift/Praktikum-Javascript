//A1
const btnNav = document.querySelector('.btn-nav'); 
btnNav.addEventListener('click', function(e) { 
e.preventDefault(); 
}); 
alert('Selamat datang di TaskFlow!'); 

//A2
const heroHeading = document.querySelector('.hero-text h1');
heroHeading.innerText = 'TaskFlow – Solusi Tim Modern';

//A3
const cards = document.querySelectorAll('.feature-card');

let total = 0;
for (let i = 0; i < cards.length; i++) {
  total++;
}

console.log('Jumlah fitur: ' + total);

//B1
const btnGratis = document.querySelector('.btn-primary');

btnGratis.addEventListener('click', function(e){
  e.preventDefault();

  btnGratis.innerText = 'Mendaftar...';
  btnGratis.style.backgroundColor = '#94a3b8';

  setTimeout(function(){
    btnGratis.innerText = 'Coba Gratis 14 Hari';
    btnGratis.style.backgroundColor = '#6366f1';
  }, 2000);
});

//B2
const featureCards = document.querySelectorAll('.feature-card');

featureCards.forEach(function(card){
  card.addEventListener('click', function(){

    featureCards.forEach(function(c){
      c.classList.remove('active');
    });

    card.classList.add('active');
  });
});


//B3
const reviewInput = document.getElementById('review-input');
const reviewBtn = document.getElementById('review-btn');
const reviewMsg = document.getElementById('review-msg');

reviewBtn.addEventListener('click', function(){

  const text = reviewInput.value.trim();

  if(text === ''){
    reviewMsg.innerText = 'Ulasan tidak boleh kosong.';
    reviewMsg.style.color = '#ef4444';
  }
  else if(text.length < 10){
    reviewMsg.innerText = 'Ulasan terlalu singkat. Minimal 10 karakter.';
    reviewMsg.style.color = '#f97316';
  }
  else{
    reviewMsg.innerText = 'Ulasan berhasil dikirim! Terima kasih.';
    reviewMsg.style.color = '#22c55e';
    reviewInput.value = '';
  }

});