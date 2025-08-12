// Dark/Light Mode Toggle
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const themeBtn = document.querySelector('.theme-toggle');
    themeBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
}

// Scroll-to-Top Button
const scrollBtn = document.getElementById('scrollTopBtn');
window.onscroll = function () {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        scrollBtn.style.display = 'block';
    } else {
        scrollBtn.style.display = 'none';
    }
};
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Contact Form Validation
function validateForm(event) {
    event.preventDefault(); // Stop page reload

    let name = document.getElementById('name')?.value.trim();
    let email = document.getElementById('email')?.value.trim();
    let message = document.getElementById('message')?.value.trim();

    if (!name || !email || !message) {
        alert("Please fill out all fields.");
        return false;
    }
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Please enter a valid email address.");
        return false;
    }

    alert("Thanks for contacting me!");
    document.getElementById('contactForm').reset();

    return true;
}
document.getElementById('contactForm')?.addEventListener('submit', validateForm);

// Project Modal
document.querySelectorAll('.card a').forEach((btn) => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const project = btn.closest('.card');
        document.getElementById('modalImage').src = project.querySelector('img').src;
        document.getElementById('modalTitle').textContent = project.querySelector('h3').textContent;
        document.getElementById('modalDesc').textContent = project.querySelector('p').textContent + " This is a detailed view with more info about the project.";
        document.getElementById('projectModal').style.display = 'flex';
    });
});

document.querySelector('.close')?.addEventListener('click', () => {
    document.getElementById('projectModal').style.display = 'none';
});

window.onclick = function (event) {
    if (event.target === document.getElementById('projectModal')) {
        document.getElementById('projectModal').style.display = 'none';
    }
};

// Dark/Light Mode Toggle
function toggleTheme() {
  document.body.classList.toggle('dark-mode');
  const themeBtn = document.querySelector('.theme-toggle');
  themeBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
}

// CV Download with fetch to force download of image CV.jpg
document.getElementById('downloadCV')?.addEventListener('click', function (e) {
  e.preventDefault();

  const fileUrl = 'CV.jpg'; // Make sure this path is correct

  fetch(fileUrl)
    .then(response => {
      if (!response.ok) {
        throw new Error('CV image file not found.');
      }
      return response.blob();
    })
    .then(blob => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Shahzaib_CV.jpg'; // File name when saving
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    })
    .catch(error => {
      alert("Unable to download CV image. Please make sure the file exists.");
      console.error(error);
    });
});

