(function(){
  const qs = s => document.querySelector(s);
  const contactForm = qs('#contactForm');
  const previewBox = qs('#submittedPreview');

  function escapeHtml(unsafe){
    return String(unsafe || '').replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;");
  }

  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();

      const name = qs('#fullName').value.trim();
      const dob = qs('#dob').value;
      const genderEl = document.querySelector('input[name="gender"]:checked');
      const gender = genderEl ? genderEl.value : '-';
      const message = qs('#message').value.trim();
      const time = new Date().toLocaleString('id-ID');

      if(!name || !dob || !message){
        alert('Harap isi semua field yang diperlukan.');
        return;
      }

      const html = `
        <h3>Pesan Terkirim</h3>
        <p><strong>Nama:</strong> ${escapeHtml(name)}</p>
        <p><strong>Tanggal Lahir:</strong> ${escapeHtml(dob)}</p>
        <p><strong>Jenis Kelamin:</strong> ${escapeHtml(gender)}</p>
        <p><strong>Pesan:</strong> ${escapeHtml(message)}</p>
        <p style="margin-top:0.5rem;font-size:0.9rem;color:#666"><small>Waktu kirim: ${escapeHtml(time)}</small></p>
      `;

      previewBox.innerHTML = html;
      contactForm.reset();
    });
  }
})();