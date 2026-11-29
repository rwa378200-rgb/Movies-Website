// 1. البحث في الكروت أثناء الكتابة
const searchInputs = document.querySelectorAll('.search-box input, .main-search input');
const cards = document.querySelectorAll('.movie-card');

searchInputs.forEach(input => {
  input.addEventListener('input', () => {
    const query = input.value.toLowerCase().trim();

    cards.forEach(card => {
      const title = card.querySelector('.card-info h3').textContent.toLowerCase();
      card.style.display = title.includes(query) ? '' : 'none';
    });
  });
});

// 2. تفعيل زر الإضافة (+) وحساب العناصر المضافة
const myListLink = document.querySelector('.nav-links a:nth-child(4)'); // رابط My List
let savedCount = 0;

document.querySelectorAll('.add-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const added = btn.classList.toggle('added');

    if (added) {
      btn.textContent = '✓';
      btn.style.backgroundColor = '#a855f7';
      btn.style.borderColor = '#a855f7';
      btn.style.color = '#fff';
      savedCount++;
    } else {
      btn.textContent = '+';
      btn.style.backgroundColor = '';
      btn.style.borderColor = '';
      btn.style.color = '';
      savedCount--;
    }

    if (myListLink) {
      myListLink.textContent = savedCount > 0 ? My List (${savedCount}) : 'My List';
    }
  });
});

// 3. ترتيب الكروت حسب التقييم أو السنة
const sortSelect = document.querySelector('.sort-box select');
const grid = document.querySelector('.movies-grid');

if (sortSelect && grid) {
  sortSelect.addEventListener('change', () => {
    const sortedCards = Array.from(cards).sort((a, b) => {
      const ratingA = parseFloat(a.querySelector('.rating')?.textContent) || 0;
      const ratingB = parseFloat(b.querySelector('.rating')?.textContent) || 0;
      const yearA = parseInt(a.querySelector('.year')?.textContent) || 0;
      const yearB = parseInt(b.querySelector('.year')?.textContent) || 0;

      if (sortSelect.value === 'rating') return ratingB - ratingA;
      if (sortSelect.value === 'year') return yearB - yearA;
      return 0;
    });

    sortedCards.forEach(card => grid.appendChild(card));
  });
}