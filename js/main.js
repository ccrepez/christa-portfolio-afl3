$(document).ready(function () {

  /* ===== NAVBAR SCROLL EFFECT ===== */
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 50) {
      $('#mainNav').addClass('scrolled').css('box-shadow', '0 4px 20px rgba(244,114,182,0.15)');
    } else {
      $('#mainNav').removeClass('scrolled').css('box-shadow', 'none');
    }
  });

  /* ===== FADE-IN ON SCROLL ===== */
  function checkFadeIn() {
    $('.fade-in').each(function () {
      var elemTop = $(this).offset().top;
      var viewBottom = $(window).scrollTop() + $(window).height();
      if (elemTop < viewBottom - 60) {
        $(this).addClass('visible');
      }
    });
  }
  // Add fade-in class to key sections
  $('section').not('.hero-section').not('.hobby-hero').not('.gallery-hero').not('.journal-hero').addClass('fade-in');
  $(window).on('scroll', checkFadeIn);
  checkFadeIn();

  /* ===== GALLERY FILTER (POLAROID) ===== */
  $(document).on('click', '.btn-filter', function () {
    $('.btn-filter').removeClass('active');
    $(this).addClass('active');
    var filter = $(this).data('filter');
    if (filter === 'all') {
      $('.polaroid-wrap').removeClass('hidden').fadeIn(300);
    } else {
      $('.polaroid-wrap').each(function () {
        if ($(this).data('cat') === filter) {
          $(this).removeClass('hidden').fadeIn(300);
        } else {
          $(this).addClass('hidden').hide();
        }
      });
    }
  });

  /* ===== GALLERY TAB SWITCH (Photo Board / My Journey) ===== */
  $(document).on('click', '.gtab', function () {
    var target = $(this).data('target');
    $('.gtab').removeClass('active');
    $(this).addClass('active');
    $('.gallery-tab-content').hide();
    $('#' + target).fadeIn(400);
  });

  /* ===== TUNE FILTER ===== */
  $(document).on('click', '.btn-tune', function () {
    $('.btn-tune').removeClass('active');
    $(this).addClass('active');
    var cat = $(this).data('cat');
    if (cat === 'all') {
      $('.tune-list li').removeClass('hidden').show();
    } else {
      $('.tune-list li').each(function () {
        if ($(this).data('cat') === cat) {
          $(this).removeClass('hidden').show();
        } else {
          $(this).addClass('hidden').hide();
        }
      });
    }
  });

  /* ===== SMOOTH SCROLL FOR ANCHOR LINKS ===== */
  $('a[href^="#"]').on('click', function (e) {
    var target = $(this.getAttribute('href'));
    if (target.length) {
      e.preventDefault();
      $('html, body').animate({ scrollTop: target.offset().top - 80 }, 600, 'swing');
    }
  });

  /* ===== POLAROID LIGHTBOX ===== */
  // Create overlay
  $('body').append(`
    <div id="lightbox" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.85);
      z-index:9999; align-items:center; justify-content:center; flex-direction:column;">
      <button id="lightbox-close" style="position:absolute;top:20px;right:28px;background:none;border:none;
        color:#fff;font-size:2rem;cursor:pointer;z-index:10001;">✕</button>
      <img id="lightbox-img" src="" alt="" style="max-width:90vw;max-height:80vh;
        border-radius:8px;object-fit:contain;box-shadow:0 8px 40px rgba(0,0,0,0.5);" />
      <p id="lightbox-caption" style="color:#fff;margin-top:14px;font-size:1rem;"></p>
    </div>
  `);

  $(document).on('click', '.polaroid-card', function () {
    var src = $(this).find('img').attr('src');
    var cap = $(this).find('.polaroid-title').text();
    $('#lightbox-img').attr('src', src);
    $('#lightbox-caption').text(cap);
    $('#lightbox').css('display', 'flex').hide().fadeIn(250);
  });

  $('#lightbox-close, #lightbox').on('click', function (e) {
    if ($(e.target).is('#lightbox') || $(e.target).is('#lightbox-close')) {
      $('#lightbox').fadeOut(200);
    }
  });

  /* ===== NAVBAR ACTIVE LINK HIGHLIGHT ===== */
  var page = window.location.pathname.split('/').pop() || 'index.html';
  $('.nav-link').each(function () {
    var href = $(this).attr('href');
    if (href === page) {
      $(this).addClass('active');
    } else {
      $(this).removeClass('active');
    }
  });

  /* ===== MOBILE NAV AUTO-CLOSE ===== */
  $('.nav-link').on('click', function () {
    var bsCollapse = bootstrap.Collapse.getInstance(document.getElementById('navMenu'));
    if (bsCollapse) bsCollapse.hide();
  });

  /* ===== SCROLL TO TOP BUTTON ===== */
  $('body').append('<button id="scrollTop" title="Back to top" style="display:none;position:fixed;bottom:28px;right:28px;width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#f472b6,#db2777);color:#fff;border:none;font-size:1.2rem;cursor:pointer;box-shadow:0 4px 15px rgba(244,114,182,0.5);z-index:1000;transition:all 0.3s;">↑</button>');

  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 300) {
      $('#scrollTop').fadeIn(200);
    } else {
      $('#scrollTop').fadeOut(200);
    }
  });

  $('#scrollTop').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 500);
  });

  /* ===== TYPING ANIMATION FOR HERO ===== */
  var roles = ['Creative Designer ✨', 'Music Enthusiast 🎵', 'Visual Storyteller 📷', 'Based in Surabaya 🌸'];
  var roleIdx = 0;
  var $rolesEl = $('.hero-roles');
  if ($rolesEl.length) {
    setInterval(function () {
      roleIdx = (roleIdx + 1) % roles.length;
      $rolesEl.fadeOut(300, function () {
        $(this).text(roles[roleIdx]).fadeIn(300);
      });
    }, 3000);
  }

  /* ===== PASSION CARD HOVER COUNTER ===== */
  $('.passion-card').on('mouseenter', function () {
    $(this).find('.passion-icon').css('transform', 'scale(1.2) rotate(-10deg)');
  }).on('mouseleave', function () {
    $(this).find('.passion-icon').css('transform', 'scale(1) rotate(0deg)');
  });

  /* ===== ARTICLE CARD ENTRANCE ===== */
  setTimeout(function () {
    $('.article-card').each(function (i) {
      var card = $(this);
      setTimeout(function () {
        card.css({ opacity: 1, transform: 'translateY(0)' });
      }, i * 150);
    });
  }, 400);

  /* ===== CONNECT ITEM PULSE ===== */
  setInterval(function () {
    var items = $('.connect-item');
    var rand = Math.floor(Math.random() * items.length);
    $(items[rand]).find('i').css('color', '#db2777')
      .delay(400).queue(function (next) {
        $(this).css('color', '#f472b6');
        next();
      });
  }, 2000);

});
