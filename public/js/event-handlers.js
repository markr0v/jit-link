document.addEventListener('DOMContentLoaded', function() {
  // Typing animation
  const texts = [
    "Hardware & Software Development ",
    "UI/UX Research & Product Design ",
    "Motion Graphic Animation ",
    "Internet of Things & Automation ",
    "AI & Machine Learning ",
    "Data Analytics & Engineering "
  ];

  const typingDemo = document.getElementById('typing-demo');

  if (typingDemo) {
    let index = 0;
    let textIndex = 0;

    function typeText() {
      const currentText = texts[textIndex];
      if (index < currentText.length) {
        typingDemo.textContent += currentText.charAt(index);
        index++;
        setTimeout(typeText, 100);
      } else {
        setTimeout(eraseText, 1000);
      }
    }

    function eraseText() {
      if (index > 0) {
        typingDemo.textContent = typingDemo.textContent.slice(0, -1);
        index--;
        setTimeout(eraseText, 50);
      } else {
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(typeText, 500);
      }
    }

    typeText();
  }

  // Wallet copy functionality
  const copyWalletBtc = document.getElementById("copy-wallet-btc");
  if (copyWalletBtc) {
    copyWalletBtc.addEventListener("click", function(event) {
      event.preventDefault();
      var textToCopy = "14wNaNheTyVGSG4rbyxtjoXQ6PtR5HFfn6";
      navigator.clipboard.writeText(textToCopy)
        .then(function() {
          alert("Bitcoin Wallet Address Copied: " + textToCopy);
        })
        .catch(function(error) {
          console.error("Failed to copy Wallet Address! ", error);
        });
    });
  }

  const copyWalletEth = document.getElementById("copy-wallet-eth");
  if (copyWalletEth) {
    copyWalletEth.addEventListener("click", function(event) {
      event.preventDefault();
      var textToCopy = "0x6e1f59e9265a17956d3b4da36aae82eb730d290c";
      navigator.clipboard.writeText(textToCopy)
        .then(function() {
          alert("Ethereum Wallet Address Copied: " + textToCopy);
        })
        .catch(function(error) {
          console.error("Failed to copy Wallet Address! ", error);
        });
    });
  }

  // Dark mode functionality
  const chk = document.getElementById('chk');
  const ball = document.querySelector('.ball');

  if (chk && ball) {
    if (localStorage.getItem('theme') === 'dark') {
      document.body.classList.add('dark');
      ball.classList.add('moveBall');
    }

    chk.addEventListener('click', () => {
      let theme = localStorage.getItem('theme');
      console.log(theme);
      if (theme === 'dark') {
        changeThemeToLight();
        ball.style.transform = 'translateX(0)';
      } else {
        changeThemeToDark();
        ball.style.transform = 'translateX(22px)';
      }
    });
  }

  // Pendidikan button functionality
  const pendidikanButton = document.getElementById('pendidikan-button');
  if (pendidikanButton) {
    pendidikanButton.addEventListener('click', function(e) {
      e.preventDefault();
      document.getElementById('pendidikan-dialog-overlay').classList.add('dialog-open');
      document.body.classList.add('dialog-open');
    });
  }

  // Persembahan button functionality
  const persembahanButton = document.getElementById('persembahan-button');
  const persembahanDialogOverlay = document.getElementById('persembahan-dialog-overlay');
  const persembahanOptions = document.getElementById('persembahan-options');
  const norekDetails = document.getElementById('norek-details');
  const qrisDetails = document.getElementById('qris-details');
  const showNorekButton = document.getElementById('show-norek-button');
  const showQrisButton = document.getElementById('show-qris-button');
  const backFromNorek = document.getElementById('back-from-norek');
  const backFromQris = document.getElementById('back-from-qris');
  const closePersembahanDialogInitial = document.getElementById('close-persembahan-dialog-initial');

  if (persembahanButton) {
    persembahanButton.addEventListener('click', function(e) {
      e.preventDefault();
      persembahanDialogOverlay.classList.add('dialog-open');
      document.body.classList.add('dialog-open');
      persembahanOptions.classList.add('active'); // Show options initially
      norekDetails.classList.remove('active');
      qrisDetails.classList.remove('active');
    });
  }

  if (showNorekButton) {
    showNorekButton.addEventListener('click', function() {
      persembahanOptions.classList.remove('active');
      norekDetails.classList.add('active');
    });
  }

  if (showQrisButton) {
    showQrisButton.addEventListener('click', function() {
      persembahanOptions.classList.remove('active');
      qrisDetails.classList.add('active');
    });
  }

  if (backFromNorek) {
    backFromNorek.addEventListener('click', function() {
      norekDetails.classList.remove('active');
      persembahanOptions.classList.add('active');
    });
  }

  if (backFromQris) {
    backFromQris.addEventListener('click', function() {
      qrisDetails.classList.remove('active');
      persembahanOptions.classList.add('active');
    });
  }

  if (closePersembahanDialogInitial) {
    closePersembahanDialogInitial.addEventListener('click', function() {
      persembahanDialogOverlay.classList.remove('dialog-open');
      document.body.classList.remove('dialog-open');
    });
  }

  // Handle the 'Salin Nomor Rekening' button inside norek-details
  const salinNorekDialog = document.getElementById('salin-norek-dialog');
  if (salinNorekDialog) {
    salinNorekDialog.addEventListener('click', function() {
      const norekText = "1660650110"; // BCA account number
      copyTextToClipboard(norekText);
      document.getElementById('salin-success-dialog-overlay').classList.add('dialog-open');
      document.body.classList.add('dialog-open');
    });
  }

  // Handle the 'UNDUH' button inside qris-details
  const unduhQrisButton = document.getElementById('unduh-qris-button');
  if (unduhQrisButton) {
    unduhQrisButton.addEventListener('click', function() {
      const imageUrl = 'img/qris.png'; // Path to your QRIS image
      const link = document.createElement('a');
      link.href = imageUrl;
      link.download = 'qris.png'; // Name of the downloaded file
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  }

  const sejarahButton = document.getElementById('sejarah-button');
  if (sejarahButton) {
    sejarahButton.addEventListener('click', function(e) {
      e.preventDefault();
      document.getElementById('sejarah-dialog-overlay').classList.add('dialog-open');
      document.body.classList.add('dialog-open');
    });
  }

  // Close dialog functionality
  const closePendidikanDialog = document.getElementById('close-pendidikan-dialog');
  if (closePendidikanDialog) {
    closePendidikanDialog.addEventListener('click', function() {
      document.getElementById('pendidikan-dialog-overlay').classList.remove('dialog-open');
      document.body.classList.remove('dialog-open');
    });
  }

  const closePersembahanDialog = document.getElementById('close-persembahan-dialog');
  if (closePersembahanDialog) {
    closePersembahanDialog.addEventListener('click', function() {
      document.getElementById('persembahan-dialog-overlay').classList.remove('dialog-open');
      document.body.classList.remove('dialog-open');
    });
  }

  const closeSejarahDialog = document.getElementById('close-sejarah-dialog');
  if (closeSejarahDialog) {
    closeSejarahDialog.addEventListener('click', function() {
      document.getElementById('sejarah-dialog-overlay').classList.remove('dialog-open');
      document.body.classList.remove('dialog-open');
    });
  }

  const okSalinDialog = document.getElementById('ok-salin-dialog');
  if (okSalinDialog) {
    okSalinDialog.addEventListener('click', function() {
      document.getElementById('salin-success-dialog-overlay').classList.remove('dialog-open');
      document.getElementById('persembahan-dialog-overlay').classList.add('dialog-open');
    });
  }

  // Device-specific email link functionality
  const emailButton = document.getElementById('email-button');
  if (emailButton) {
    // Check if the device is mobile or tablet
    const isMobileOrTablet = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
                             (window.innerWidth <= 1024 && window.innerHeight <= 1366);

    // Set appropriate email link based on device type
    if (isMobileOrTablet) {
      emailButton.href = 'mailto:jit@gkipal.id';
    } else {
      emailButton.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=jit@gkipal.id';
    }
  }

  // Handle br tag replacement for desktop vs mobile views
  const allProfileAboutElements = document.querySelectorAll('.profile-about');
  let profileAboutElement = null;

  // Find the specific element containing "Pelayanan di GKI Palsigunung"
  for (let i = 0; i < allProfileAboutElements.length; i++) {
    if (allProfileAboutElements[i].textContent.includes('Pelayanan di GKI Palsigunung')) {
      profileAboutElement = allProfileAboutElements[i].querySelector('b');
      break;
    }
  }

  if (profileAboutElement) {
    // Store original HTML content to reference
    const originalHTML = profileAboutElement.innerHTML;

    function handleBrTag() {
      const isDesktop = window.innerWidth > 768;

      if (isDesktop) {
        // On desktop: replace <br> with a space
        profileAboutElement.innerHTML = originalHTML.replace(/<br\s*\/?>/gi, ' ');
      } else {
        // On mobile: ensure <br> is present
        profileAboutElement.innerHTML = originalHTML;
      }
    }

    // Run on load
    handleBrTag();

    // Run on resize to handle screen size changes
    window.addEventListener('resize', function() {
      setTimeout(handleBrTag, 100); // Small delay to ensure resize is complete
    });
  }
});

// Parallax and animation control
let scrollTimeout;
window.addEventListener('scroll', () => {
  document.body.classList.add('scrolling');
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    document.body.classList.remove('scrolling');
  }, 250);
  document.body.style.setProperty('--scrollY', `${window.scrollY}px`);
});