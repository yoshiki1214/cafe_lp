// DOM要素の取得
const header = document.querySelector('.header');
const scrollTopBtn = document.getElementById('scrollTop');
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('.nav');
const navLinks = document.querySelectorAll('.nav-link');

// スクロールイベント
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // ヘッダーの背景変化
  if (scrollY > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // スクロールトップボタンの表示/非表示
  if (scrollY > 500) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
});

// スクロールトップボタンのクリックイベント
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// ハンバーガーメニューのトグル
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  nav.classList.toggle('active');
});

// ナビゲーションリンクのクリックイベント（スムーズスクロール）
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      const headerHeight = header.offsetHeight;
      const targetPosition = targetSection.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }

    // モバイルメニューを閉じる
    hamburger.classList.remove('active');
    nav.classList.remove('active');
  });
});

// スクロールアニメーション（Intersection Observer）
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
    }
  });
}, observerOptions);

// アニメーション対象要素の監視
const animateElements = document.querySelectorAll('.section-title, .section-subtitle, .menu-item, .access-item, .feature-item');
animateElements.forEach(el => {
  observer.observe(el);
});

// ヒーローボタンのクリックイベント
const heroButtons = document.querySelectorAll('.hero-buttons .btn');
heroButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = btn.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      const headerHeight = header.offsetHeight;
      const targetPosition = targetSection.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// スクロールインジケーターのクリックイベント
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
  scrollIndicator.addEventListener('click', () => {
    const conceptSection = document.querySelector('#concept');
    if (conceptSection) {
      const headerHeight = header.offsetHeight;
      const targetPosition = conceptSection.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
}

// ページ読み込み時のアニメーション
window.addEventListener('load', () => {
  // ヒーロー要素のアニメーション開始
  const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-buttons');
  heroElements.forEach((el, index) => {
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, index * 300);
  });
});

// リサイズイベント（モバイルメニューの調整）
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    hamburger.classList.remove('active');
    nav.classList.remove('active');
  }
});

// キーボードナビゲーション対応
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hamburger.classList.remove('active');
    nav.classList.remove('active');
  }
});

// パフォーマンス最適化：スクロールイベントのthrottle
let ticking = false;

function updateOnScroll() {
  const scrollY = window.scrollY;

  // ヘッダーの背景変化
  if (scrollY > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // スクロールトップボタンの表示/非表示
  if (scrollY > 500) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }

  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(updateOnScroll);
    ticking = true;
  }
});

// モバイルメニューのスタイル追加（CSSで制御できない部分）
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .nav.active {
            display: block;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(10px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            padding: 1rem 0;
        }
        
        .nav.active .nav-list {
            flex-direction: column;
            gap: 0;
        }
        
        .nav.active .nav-link {
            display: block;
            padding: 1rem 2rem;
            border-bottom: 1px solid rgba(128, 128, 128, 0.1);
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    }
`;
document.head.appendChild(style);
