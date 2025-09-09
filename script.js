// Basic UI behavior + form validation

document.addEventListener('DOMContentLoaded', () => {

  // Smooth scroll for internal links

  document.querySelectorAll('a[href^="#"]').forEach(a=>{

    a.addEventListener('click', (e)=>{

      const href = a.getAttribute('href');

      if(href.length>1){

        e.preventDefault();

        const el = document.querySelector(href);

        if(el) el.scrollIntoView({behavior:'smooth', block:'start'});

      }

    });

  });

  // Contact form validation + feedback

  const form = document.getElementById('contactForm');

  const msg = document.getElementById('formMsg');

  function validEmail(e){

    // simple email test (not exhaustive)

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  }

  form.addEventListener('submit', (ev)=>{

    ev.preventDefault();

    msg.textContent = '';

    const name = form.name.value.trim();

    const email = form.email.value.trim();

    const message = form.message.value.trim();

    if(!name){

      msg.textContent = 'Please enter your name.';

      return;

    }

    if(!email || !validEmail(email)){

      msg.textContent = 'Please enter a valid email address.';

      return;

    }

    if(!message || message.length < 5){

      msg.textContent = 'Message should be at least 5 characters.';

      return;

    }

    // Simulate success (replace with real backend / email API if available)

    msg.textContent = 'your message sent successfully';

    form.reset();

    setTimeout(()=> msg.textContent = '', 5000);

  });

});

