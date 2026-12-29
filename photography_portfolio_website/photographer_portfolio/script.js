$(function(){
  // jQuery: responsive navigation reveal
  $('.menu-toggle').on('click', function(){ $('.nav').slideToggle(220).toggleClass('open'); });

  // jQuery: fade-in content and image transitions
  $('.page-main, .intro, .feature-grid').hide().fadeIn(650);
  const slides = [
    'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1400&q=85',
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85',
    'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=85'
  ];
  let current = 0;
  if ($('#heroSlide').length) {
    setInterval(function(){
      current = (current + 1) % slides.length;
      $('#heroSlide').fadeOut(350, function(){
        $(this).attr('src', slides[current]).fadeIn(500);
        $('#slideNumber').text('0' + (current + 1));
      });
    }, 4000);
  }

  // Gallery category filtering with fade effect
  $('.filter').on('click', function(){
    const category = $(this).data('filter');
    $('.filter').removeClass('active'); $(this).addClass('active');
    $('.gallery-card').each(function(){
      const show = category === 'all' || $(this).data('category') === category;
      if(show) $(this).stop(true,true).fadeIn(250); else $(this).stop(true,true).fadeOut(200);
    });
  });

  // JavaScript: contact form validation (demo only; no message is sent)
  $('#contactForm').on('submit', function(e){
    e.preventDefault();
    const name = $('#name').val().trim(), email = $('#email').val().trim(), message = $('#message').val().trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if(!name || !validEmail || !message){
      $('#formMessage').text('Please enter your name, a valid email and a message.');
      return;
    }
    $('#formMessage').text('Thank you, ' + name + '! Your enquiry has been validated (demo form).');
    this.reset();
  });
  $('.year').text(new Date().getFullYear());
});
