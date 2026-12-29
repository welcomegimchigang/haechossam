(() => {
  // 1. 스크롤 시 상단 미니 고정 바 표시
  const stickyBar = document.getElementById('stickyBar');
  const toggleSticky = () => {
    const visible = window.scrollY > 420;
    stickyBar.classList.toggle('is-visible', visible);
    stickyBar.setAttribute('aria-hidden', String(!visible));
  };
  window.addEventListener('scroll', toggleSticky, { passive: true });
  toggleSticky();

  // 2. 히어로 슬라이더 (필경재 메인 스테이지)
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('.hero-dot'));
  const captionEl = document.getElementById('heroCaption');
  const captions = [
    '01 · 특제 돌주물판 제주 흑돼지 구이',
    '02 · 해초담은제주돈 인천용현본점 외관',
    '03 · 제주 흑돼지 특수부위와 묵은지·고사리 한판'
  ];

  let currentSlide = 0;
  let slideTimer = null;

  const goToSlide = (index) => {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === currentSlide));
    dots.forEach((d, i) => d.classList.toggle('is-active', i === currentSlide));
    if (captionEl) captionEl.textContent = captions[currentSlide];
  };

  const resetTimer = () => {
    if (slideTimer) clearInterval(slideTimer);
    slideTimer = setInterval(() => goToSlide(currentSlide + 1), 6000);
  };

  document.getElementById('heroPrev')?.addEventListener('click', () => {
    goToSlide(currentSlide - 1);
    resetTimer();
  });

  document.getElementById('heroNext')?.addEventListener('click', () => {
    goToSlide(currentSlide + 1);
    resetTimer();
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goToSlide(Number(dot.dataset.slide));
      resetTimer();
    });
  });

  // 모바일 터치 스와이프 지원 (히어로 슬라이더)
  const heroSlidesEl = document.getElementById('heroSlides');
  let touchStartX = 0;
  heroSlidesEl?.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  heroSlidesEl?.addEventListener(
    'touchend',
    (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 40) {
        goToSlide(diff < 0 ? currentSlide + 1 : currentSlide - 1);
        resetTimer();
      }
    },
    { passive: true }
  );

  resetTimer();

  // 3. 대표 세트 스테이지 전환 (필경재 코스 상세 오버레이)
  const courseData = {
    popular: {
      verticalName: '제주 인기한판',
      price: '60,000원',
      weight: '600g',
      badge: 'SIGNATURE SET 01',
      summary: '해초담은제주돈의 대표 부위를 한 번에 즐기는 가장 인기 있는 한 상 구성입니다.',
      items: ['제주 오겹살 180g', '제주 목등심 180g', '꼬들살 120g', '쫀득살 120g', '김치찌개 포함'],
      bg: 'images/hero-grill.jpg'
    },
    special: {
      verticalName: '제주 특수부위',
      price: '45,000원',
      weight: '400g',
      badge: 'SIGNATURE SET 02',
      summary: '씹을수록 고소하고 쫄깃한 제주 흑돼지 특수부위 4종을 골고루 맛보는 구성입니다.',
      items: ['꼬들살 100g', '쫀득살 100g', '가브리살 100g', '항정살 100g', '김치찌개 포함'],
      bg: 'images/table-spread.jpg'
    }
  };

  const courseTabs = document.querySelectorAll('.course-tab');
  const courseBg = document.getElementById('courseBg');
  const courseVerticalName = document.getElementById('courseVerticalName');
  const coursePrice = document.getElementById('coursePrice');
  const courseWeight = document.getElementById('courseWeight');
  const courseBadge = document.getElementById('courseBadge');
  const courseSummary = document.getElementById('courseSummary');
  const courseItems = document.getElementById('courseItems');

  courseTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.course;
      const data = courseData[key];
      if (!data) return;

      courseTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      courseVerticalName.textContent = data.verticalName;
      coursePrice.textContent = data.price;
      courseWeight.textContent = data.weight;
      courseBadge.textContent = data.badge;
      courseSummary.textContent = data.summary;
      courseItems.innerHTML = data.items.map((item) => `<li>${item}</li>`).join('');
      if (courseBg) courseBg.src = data.bg;
    });
  });

  // 4. 차림표 분류 탭 전환
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuPanels = document.querySelectorAll('.menu-panel');

  menuTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = `tab-${tab.dataset.tab}`;
      menuTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      menuPanels.forEach((p) => p.classList.toggle('is-active', p.id === targetId));
    });
  });

})();
