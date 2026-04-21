
  document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('successMsg').style.display = 'block';
    this.reset();
    setTimeout(() => { document.getElementById('successMsg').style.display = 'none'; }, 5000);
  });

  document.write(`
  <a href="https://wa.me/923492057860" target="_blank" class="whatsapp-btn">
    💬
  </a>
`);