document.querySelectorAll('.slideshow-container').forEach((container) => {
  const track = container.querySelector('.carousel-track');
  const slides = container.querySelectorAll('.slide');
  const wrapper = container.parentElement;
  const dots = wrapper.querySelectorAll('.dot');

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  let autoSlideInterval;

  function showSlide(index) {
    if (index >= slides.length) {
      currentIndex = 0;
    } else if (index < 0) {
      currentIndex = slides.length - 1;
    } else {
      currentIndex = index;
    }

    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  function nextSlide() {
    showSlide(currentIndex + 1);
  }

  function resetInterval() {
    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(nextSlide, 5000);
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const index = Number(dot.dataset.index);
      showSlide(index);
      resetInterval();
    });
  });

  autoSlideInterval = setInterval(nextSlide, 5000);
});