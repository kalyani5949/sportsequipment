// herosection

 const slides = document.querySelectorAll('.slide');
    let current = 0;

    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.classList.remove('active');
      });
      slides[index].classList.add('active');
    }

    function nextSlide() {
      current = (current + 1) % slides.length;
      showSlide(current);
    }

    setInterval(nextSlide, 3000);


    // faq

      const faqFirst = document.getElementById('faq-first');
    const icon = faqFirst.querySelector('.faq-icon');

    icon.addEventListener('click', () => {
      faqFirst.classList.toggle('active');
      icon.textContent = faqFirst.classList.contains('active') ? '−' : '+';
    });


    // loginnavbar

     function login() {
   
    window.location.href = '/login.html';
  }