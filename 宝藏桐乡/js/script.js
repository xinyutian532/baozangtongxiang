/**
 * 宝藏桐乡 · 桐乡八宝乡村振兴数字展馆
 * 主脚本
 */
(function () {
  'use strict';

  var navbar = document.getElementById('navbar');
  var navToggle = document.getElementById('navToggle');
  var navMenu = document.getElementById('navMenu');
  var navLinks = document.querySelectorAll('.nav-link');
  var heroParticles = document.getElementById('heroParticles');
  var toast = document.getElementById('toast');
  var treasuresGrid = document.getElementById('treasuresGrid');
  var mapPinsContainer = document.getElementById('mapPins');
  var mapInfoTitle = document.getElementById('mapInfoTitle');
  var mapInfoDesc = document.getElementById('mapInfoDesc');
  var statsGrid = document.getElementById('statsGrid');
  var timelineProgress = document.getElementById('timelineProgress');
  var modalOverlay = document.getElementById('modalOverlay');
  var modalClose = document.getElementById('modalClose');
  var modalBody = document.getElementById('modalBody');
  var aiChatMessages = document.getElementById('aiChatMessages');
  var aiInput = document.getElementById('aiInput');
  var aiSendBtn = document.getElementById('aiSendBtn');
  var aiQuickBtns = document.getElementById('aiQuickBtns');
  var aiStatus = document.getElementById('aiStatus');

  var toastTimer = null;
  var statsAnimated = false;
  var timelineAnimated = false;

  /* ===== 导航栏 ===== */
  function handleNavbarScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }

  function toggleMobileMenu() {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
  }

  function closeMobileMenu() {
    navToggle.classList.remove('active');
    navMenu.classList.remove('open');
  }

  function updateActiveNavLink() {
    var sections = document.querySelectorAll('section[id]');
    var scrollPos = window.scrollY + 100;
    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }

  /* ===== 粒子 ===== */
  function createParticles() {
    if (!heroParticles) return;
    var count = window.innerWidth < 768 ? 20 : 40;
    for (var i = 0; i < count; i++) {
      var p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = (4 + Math.random() * 6) + 's';
      p.style.animationDelay = Math.random() * 8 + 's';
      var size = 2 + Math.random() * 4;
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      heroParticles.appendChild(p);
    }
  }

  /* ===== Toast ===== */
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2800);
  }

  /* ===== 八宝卡片渲染 ===== */
  function renderTreasures() {
    if (!treasuresGrid || !window.TREASURES_DATA) return;
    treasuresGrid.innerHTML = '';
    window.TREASURES_DATA.forEach(function (t, i) {
      var card = document.createElement('article');
      card.className = 'treasure-card fade-in';
      card.setAttribute('data-id', t.id);
      card.style.transitionDelay = (i * 0.08) + 's';
      card.innerHTML =
        '<div class="treasure-icon">' + t.icon + '</div>' +
        '<h3>' + t.name + '</h3>' +
        '<p>' + t.tagline + '</p>' +
        '<span class="treasure-link">查看详情 →</span>';
      card.addEventListener('click', function () { openTreasureModal(t.id); });
      treasuresGrid.appendChild(card);
    });
  }

  /* ===== 宝藏详情弹窗 ===== */
  function openTreasureModal(id) {
    var t = window.TREASURES_DATA.find(function (item) { return item.id === id; });
    if (!t) return;
    var highlightsHtml = t.highlights.map(function (h) { return '<li>' + h + '</li>'; }).join('');
    modalBody.innerHTML =
      '<div class="modal-hero">' +
        '<img src="' + t.image + '" alt="' + t.name + '">' +
        '<div class="modal-hero-icon">' + t.icon + '</div>' +
      '</div>' +
      '<div class="modal-content">' +
        '<p class="modal-tagline">' + t.tagline + '</p>' +
        '<h2>' + t.name + '</h2>' +
        '<p class="modal-region">📍 ' + t.region + '</p>' +
        '<p>' + t.desc + '</p>' +
        '<p>' + t.history + '</p>' +
        '<div class="modal-highlights"><h4>亮点特色</h4><ul>' + highlightsHtml + '</ul></div>' +
      '</div>';
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  /* ===== 数字地图 ===== */
  function renderMapPins() {
    if (!mapPinsContainer || !window.MAP_PINS) return;
    mapPinsContainer.innerHTML = '';
    window.MAP_PINS.forEach(function (pin) {
      var el = document.createElement('div');
      el.className = 'map-pin';
      el.setAttribute('data-label', pin.label);
      el.setAttribute('data-id', pin.treasureId);
      el.style.top = pin.top + '%';
      el.style.left = pin.left + '%';
      el.addEventListener('click', function () {
        document.querySelectorAll('.map-pin').forEach(function (p) { p.classList.remove('active'); });
        el.classList.add('active');
        var treasure = window.TREASURES_DATA.find(function (t) { return t.id === pin.treasureId; });
        if (treasure) {
          mapInfoTitle.textContent = treasure.icon + ' ' + treasure.name;
          mapInfoDesc.textContent = treasure.tagline + ' — ' + treasure.region;
        } else {
          mapInfoTitle.textContent = pin.label;
          mapInfoDesc.textContent = '点击查看该区域详情';
        }
      });
      el.addEventListener('dblclick', function () { openTreasureModal(pin.treasureId); });
      el.style.animationDelay = (window.MAP_PINS.indexOf(pin) * 0.4) + 's';
      mapPinsContainer.appendChild(el);
    });
  }

  /* ===== 数据统计 ===== */
  function renderStats() {
    if (!statsGrid || !window.STATS_DATA) return;
    statsGrid.innerHTML = '';
    window.STATS_DATA.forEach(function (s) {
      var item = document.createElement('div');
      item.className = 'stat-item fade-in';
      item.innerHTML =
        '<div class="stat-number" data-target="' + s.value + '" data-suffix="' + s.suffix + '" data-decimal="' + s.decimal + '">0</div>' +
        '<div class="stat-label">' + s.label + '</div>';
      statsGrid.appendChild(item);
    });
  }

  function animateStats() {
    if (statsAnimated) return;
    statsAnimated = true;
    document.querySelectorAll('.stat-number').forEach(function (el) {
      var target = parseFloat(el.getAttribute('data-target'));
      var suffix = el.getAttribute('data-suffix') || '';
      var isDecimal = el.getAttribute('data-decimal') === 'true';
      var duration = 2000;
      var startTime = null;
      function step(ts) {
        if (!startTime) startTime = ts;
        var progress = Math.min((ts - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = eased * target;
        el.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = (isDecimal ? target.toFixed(1) : target) + suffix;
      }
      requestAnimationFrame(step);
    });
  }

  function animateTimeline() {
    if (timelineAnimated || !timelineProgress) return;
    timelineAnimated = true;
    timelineProgress.style.width = '100%';
  }

  /* ===== AI 导览 ===== */
  function addChatBubble(text, type) {
    var bubble = document.createElement('div');
    bubble.className = 'chat-bubble ' + type;
    bubble.innerHTML = '<p>' + text + '</p>';
    aiChatMessages.appendChild(bubble);
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
  }

  function getAIReply(input) {
    var text = input.toLowerCase();
    for (var i = 0; i < window.AI_KEYWORDS.length; i++) {
      var kw = window.AI_KEYWORDS[i];
      for (var j = 0; j < kw.keys.length; j++) {
        if (text.indexOf(kw.keys[j]) !== -1) {
          return window.AI_RESPONSES[kw.reply];
        }
      }
    }
    return window.AI_RESPONSES.default;
  }

  function sendAIMessage(text) {
    if (!text.trim()) return;
    addChatBubble(text, 'user');
    aiInput.value = '';
    aiStatus.textContent = '小桐正在思考...';
    setTimeout(function () {
      addChatBubble(getAIReply(text), 'ai');
      aiStatus.textContent = '小桐在线 · 随时为您服务';
    }, 600 + Math.random() * 800);
  }

  function initAI() {
    addChatBubble(window.AI_RESPONSES.default, 'ai');
    aiSendBtn.addEventListener('click', function () { sendAIMessage(aiInput.value); });
    aiInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') sendAIMessage(aiInput.value);
    });
    aiQuickBtns.addEventListener('click', function (e) {
      if (e.target.classList.contains('quick-btn')) {
        sendAIMessage(e.target.getAttribute('data-q'));
      }
    });
  }

  /* ===== 滚动动画 ===== */
  function initScrollAnimations() {
    var targets = document.querySelectorAll(
      '.section-header, .intro-grid, .treasure-card, .map-wrapper, .ai-wrapper, .achievement-card, .stat-item, .footer-grid'
    );
    targets.forEach(function (el) { el.classList.add('fade-in'); });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (entry.target.classList.contains('achievement-card')) animateTimeline();
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el) { observer.observe(el); });

    var statsSection = document.getElementById('stats');
    if (statsSection) {
      var statsObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { animateStats(); statsObserver.unobserve(entry.target); }
        });
      }, { threshold: 0.3 });
      statsObserver.observe(statsSection);
    }
  }

  /* ===== 平滑滚动 ===== */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var href = this.getAttribute('href');
        if (href === '#') return;
        var target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        closeMobileMenu();
        var top = target.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight;
        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });
  }

  /* ===== 初始化 ===== */
  function init() {
    createParticles();
    renderTreasures();
    renderMapPins();
    renderStats();
    initAI();
    initScrollAnimations();
    initSmoothScroll();

    window.addEventListener('scroll', function () {
      handleNavbarScroll();
      updateActiveNavLink();
    }, { passive: true });

    if (navToggle) navToggle.addEventListener('click', toggleMobileMenu);
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) {
      modalOverlay.addEventListener('click', function (e) {
        if (e.target === modalOverlay) closeModal();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });

    handleNavbarScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
