const profileToggle = document.getElementById('profileToggle');
const dropdownMenu = document.getElementById('dropdownMenu');
const arrowIcon = document.getElementById('arrowIcon');

profileToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  dropdownMenu.classList.toggle('active');
  arrowIcon.classList.toggle('up');
});

document.addEventListener('click', () => {
  dropdownMenu.classList.remove('active');
  arrowIcon.classList.remove('up');
});

document.querySelectorAll('.footer-toggle').forEach(toggle => {
  toggle.addEventListener('click', () => {
    const section = toggle.closest('.footer-section');
    section.classList.toggle('active');
  });
});

function scrollSlider(direction) {
  const slider = document.getElementById('movieSlider');
  
  const card = slider.querySelector('.movie-card');
  const scrollAmount = card ? card.clientWidth + 24 : 324; 

  if (direction === 'left') {
    slider.scrollBy({
      left: -scrollAmount,
      behavior: 'smooth'
    });
  } else {
    slider.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    });
  }
}

function scrollSlider2(direction) {
  const slider = document.getElementById('topSlider');
  
  const card = slider.querySelector('.top-card');
  const scrollAmount = card ? card.clientWidth + 18 : 300; 

  if (direction === 'left') {
    slider.scrollBy({
      left: -scrollAmount,
      behavior: 'smooth'
    });
  } else {
    slider.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    });
  }
}

function scrollSlider3(direction) {
  const slider = document.getElementById('trendingSlider');
  
  const card = slider.querySelector('.trending-card');
  const scrollAmount = card ? card.clientWidth + 18 : 300; 

  if (direction === 'left') {
    slider.scrollBy({
      left: -scrollAmount,
      behavior: 'smooth'
    });
  } else {
    slider.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    });
  }
}

function scrollSlider4(direction) {
  const slider = document.getElementById('newSlider');
  
  const card = slider.querySelector('.top-card, .trending-card');
  const scrollAmount = card ? card.clientWidth + 18 : 300; 

  if (direction === 'left') {
    slider.scrollBy({
      left: -scrollAmount,
      behavior: 'smooth'
    });
  } else {
    slider.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    });
  }
}






