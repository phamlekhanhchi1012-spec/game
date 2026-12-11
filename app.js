(() => {
  const $ = (id) => document.getElementById(id);
  const back = $('card-back');
  const front = $('card-front');
  const button = $('draw-button');
  const buttonLabel = $('button-label');
  const countLabel = $('pool-count');
  const labelMap = {
    CHALLENGE: 'THỬ THÁCH',
    QUESTION: 'SỰ THẬT',
    VOTE: 'BÌNH CHỌN',
    BRAINROT: 'BRAINROT'
  };

  let cards = [];
  let category = 'ALL';
  let deck = [];
  let position = 0;
  let current = null;

  const shuffle = (items) => {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  };

  const getPool = () => cards.filter(card => category === 'ALL' || card.category === category);

  function refillDeck() {
    deck = shuffle(getPool());
    position = 0;

    // Avoid showing the same card twice in a row when a new deck starts.
    if (deck.length > 1 && current && deck[0].id === current.id) {
      [deck[0], deck[1]] = [deck[1], deck[0]];
    }
  }

  function drawCard() {
    const available = getPool();
    if (!available.length) {
      countLabel.textContent = 'CHƯA CÓ CARD TRONG NHÓM NÀY';
      return;
    }

    // When all cards in the selected pool have been drawn, reshuffle and start again.
    if (position >= deck.length) refillDeck();

    current = deck[position++];
    $('card-number').textContent = `#${String(current.id).padStart(3, '0')}`;
    $('category-label').textContent = labelMap[current.category] || current.category;
    $('card-image').src = current.image || '/assets/memes/tung-drum.png';
    $('card-image').alt = 'Nhân vật brainrot';
    $('prompt').textContent = current.content;

    const remaining = deck.length - position;
    countLabel.textContent = remaining === 0
      ? 'HẾT BỘ RỒI, LÁT XÁO LẠI.'
      : `CÒN ${remaining} LÁ TRONG LƯỢT NÀY`;

    back.classList.add('hidden');
    front.classList.remove('hidden', 'reveal');
    void front.offsetWidth;
    front.classList.add('reveal');
    buttonLabel.textContent = 'LÁ TIẾP THEO';
  }

  function chooseCategory(value) {
    category = value;
    document.querySelectorAll('.filter').forEach((filterButton) => {
      const selected = filterButton.dataset.category === value;
      filterButton.classList.toggle('active', selected);
      filterButton.setAttribute('aria-pressed', String(selected));
    });

    current = null;
    refillDeck();
    back.classList.remove('hidden');
    front.classList.add('hidden');
    buttonLabel.textContent = 'RÚT 1 LÁ';
    countLabel.textContent = 'CHỌN ĐẠI ĐI, ĐỪNG RUN.';
  }

  async function init() {
    try {
      const response = await fetch('/data/cards.json');
      if (!response.ok) throw new Error('Không tải được cards.json');
      cards = await response.json();
      if (!Array.isArray(cards) || cards.length === 0) throw new Error('Bộ bài đang trống');

      refillDeck();
      document.querySelectorAll('.filter').forEach((filterButton) => {
        filterButton.addEventListener('click', () => chooseCategory(filterButton.dataset.category));
      });
      button.addEventListener('click', drawCard);
    } catch (error) {
      console.error(error);
      countLabel.textContent = 'KHÔNG TẢI ĐƯỢC BỘ BÀI';
      button.disabled = true;
    }
  }

  init();
})();
