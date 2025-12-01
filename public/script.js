function copyTextToClipboard(text) {
  if (!navigator.clipboard) {
    // Fallback for older browsers
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";  // Avoid scrolling to bottom
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
    } catch (err) {
      console.error('Fallback: Oops, unable to copy', err);
    }
    document.body.removeChild(textArea);
    return;
  }
  navigator.clipboard.writeText(text).then(function() {
    // console.log('Async: Copying to clipboard was successful!');
  }, function(err) {
    console.error('Async: Could not copy text: ', err);
  });
}

var uri = window.location.toString();
if (uri.indexOf("?m=1", "?m=1") > 0) {
  var clean_uri = uri.substring(0, uri.indexOf("?m=1"));
  window.history.replaceState({}, document.title, clean_uri);
}

// Music player functionality
const playIcon = document.getElementById('play-icon');
const pauseIcon = document.getElementById('pause-icon');
const audio = document.getElementById('audio');
const musicButton = document.getElementById('music-button');

if (musicButton) {
  musicButton.style.opacity = 0;
}

if (playIcon && pauseIcon && audio) {
  playIcon.addEventListener('click', () => {
    playIcon.style.display = 'none';
    pauseIcon.style.display = 'block';
    audio.play();
  });

  pauseIcon.addEventListener('click', () => {
    pauseIcon.style.display = 'none';
    playIcon.style.display = 'block';
    audio.pause();
  });

  setTimeout(() => {
    if (musicButton) {
      musicButton.style.opacity = 1;
    }
  }, 1000);
}

// Typing animation
document.addEventListener('DOMContentLoaded', function() {
  const texts = [
    "Hardware & Software Development\u00a0",
    "UI/UX Research & Product Design\u00a0",
    "Motion Graphic Animation\u00a0",
    "Internet of Things & Automation\u00a0",
    "AI & Machine Learning\u00a0",
    "Data Analytics & Engineering\u00a0"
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
});

// Wallet copy functionality
document.addEventListener('DOMContentLoaded', function() {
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
});

// Canvas animation
let w, h;
let particles = [];
let tid;
let delay = 200;

const canvasBody = document.getElementById("canvas");
const drawArea = canvasBody ? canvasBody.getContext("2d") : null;
const rgb = drawArea ? "rgb(200,200,200)".match(/\d+/g) : null;

const opts = {
  particleColor: "rgb(200,200,200)",
  lineColor: "rgb(200,200,200)",
  particleAmount: 15,
  defaultSpeed: 1,
  variantSpeed: 1,
  defaultRadius: 3,
  variantRadius: 3,
  linkRadius: 250,
};

let resizeReset = function() {
  if (canvasBody) {
    w = canvasBody.width = window.innerWidth;
    h = canvasBody.height = window.innerHeight;
  }
};

let deBouncer = function() {
  clearTimeout(tid);
  tid = setTimeout(function() {
    resizeReset();
  }, delay);
};

let checkDistance = function(x1, y1, x2, y2) {
  return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
};

let linkPoints = function(point1, hubs) {
  if (!drawArea) return;
  
  for (let i = 0; i < hubs.length; i++) {
    let distance = checkDistance(point1.x, point1.y, hubs[i].x, hubs[i].y);
    let opacity = 1 - distance / opts.linkRadius;
    if (opacity > 0) {
      drawArea.lineWidth = 0.5;
      drawArea.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${opacity})`;
      drawArea.beginPath();
      drawArea.moveTo(point1.x, point1.y);
      drawArea.lineTo(hubs[i].x, hubs[i].y);
      drawArea.closePath();
      drawArea.stroke();
    }
  }
};

function Particle() {
  this.x = Math.random() * w;
  this.y = Math.random() * h;
  this.speed = opts.defaultSpeed + Math.random() * opts.variantSpeed;
  this.directionAngle = Math.floor(Math.random() * 360);
  this.color = opts.particleColor;
  this.radius = opts.defaultRadius + Math.random() * opts.variantRadius;
  this.vector = {
    x: Math.cos(this.directionAngle) * this.speed,
    y: Math.sin(this.directionAngle) * this.speed
  };
  
  this.update = function() {
    this.border();
    this.x += this.vector.x;
    this.y += this.vector.y;
  };
  
  this.border = function() {
    if (this.x >= w || this.x <= 0) {
      this.vector.x *= -1;
    }
    if (this.y >= h || this.y <= 0) {
      this.vector.y *= -1;
    }
    if (this.x > w) this.x = w;
    if (this.y > h) this.y = h;
    if (this.x < 0) this.x = 0;
    if (this.y < 0) this.y = 0;
  };
  
  this.draw = function() {
    if (!drawArea) return;
    drawArea.beginPath();
    drawArea.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    drawArea.closePath();
    drawArea.fillStyle = this.color;
    drawArea.fill();
  };
}

function setup() {
  if (!canvasBody || !drawArea) return;
  
  particles = [];
  resizeReset();
  for (let i = 0; i < opts.particleAmount; i++) {
    particles.push(new Particle());
  }
  window.requestAnimationFrame(loop);
}

function loop() {
  if (!drawArea) return;
  
  window.requestAnimationFrame(loop);
  drawArea.clearRect(0, 0, w, h);
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].draw();
  }
  for (let i = 0; i < particles.length; i++) {
    linkPoints(particles[i], particles);
  }
}

// Initialize canvas animation
if (canvasBody && drawArea) {
  resizeReset();
  setup();
  
  window.addEventListener("resize", function() {
    deBouncer();
  });
}

// Dark mode functionality
document.addEventListener('DOMContentLoaded', function() {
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
});

function changeThemeToDark() {
  document.body.classList.add('dark');
  localStorage.setItem('theme', 'dark');
}

function changeThemeToLight() {
  document.body.classList.remove('dark');
  localStorage.setItem('theme', 'light');
}

window.addEventListener('load', function() {
  (window.matchMedia('(prefers-color-scheme: dark)').matches) ? changeThemeToDark() : changeThemeToLight();
});

// Dialog functionality
function openDialog(dialogId) {
  document.getElementById(dialogId).style.display = 'block';
}

// Copy account number functionality
function copyAccountNumber() {
  const accountNumber = '1660650110';
  
  navigator.clipboard.writeText(accountNumber)
    .then(function() {
      document.getElementById('persembahan-dialog-overlay').style.display = 'none';
      document.getElementById('salin-success-dialog-overlay').style.display = 'block';
    })
    .catch(function(error) {
      console.error('Failed to copy account number! ', error);
      // Fallback: try to copy using document.execCommand
      const textArea = document.createElement('textarea');
      textArea.value = accountNumber;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        document.getElementById('persembahan-dialog-overlay').style.display = 'none';
        document.getElementById('salin-success-dialog-overlay').style.display = 'block';
      } catch (fallbackError) {
        console.error('Fallback copy failed! ', fallbackError);
        alert('Failed to copy account number. Please try again.');
      }
      document.body.removeChild(textArea);
    });
}

// Pendidikan button functionality
document.addEventListener('DOMContentLoaded', function() {
  const pendidikanButton = document.getElementById('pendidikan-button');
  if (pendidikanButton) {
    pendidikanButton.addEventListener('click', function(e) {
      e.preventDefault();
      document.getElementById('pendidikan-dialog-overlay').style.display = 'block';
      document.body.classList.add('dialog-open');
    });
  }
});

// Persembahan button functionality
document.addEventListener('DOMContentLoaded', function() {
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
      persembahanDialogOverlay.style.display = 'block';
      document.body.classList.add('dialog-open');
      persembahanOptions.style.display = 'block'; // Show options initially
      norekDetails.style.display = 'none';
      qrisDetails.style.display = 'none';
    });
  }

  if (showNorekButton) {
    showNorekButton.addEventListener('click', function() {
      persembahanOptions.style.display = 'none';
      norekDetails.style.display = 'block';
    });
  }

  if (showQrisButton) {
    showQrisButton.addEventListener('click', function() {
      persembahanOptions.style.display = 'none';
      qrisDetails.style.display = 'block';
    });
  }

  if (backFromNorek) {
    backFromNorek.addEventListener('click', function() {
      norekDetails.style.display = 'none';
      persembahanOptions.style.display = 'block';
    });
  }

  if (backFromQris) {
    backFromQris.addEventListener('click', function() {
      qrisDetails.style.display = 'none';
      persembahanOptions.style.display = 'block';
    });
  }

  if (closePersembahanDialogInitial) {
    closePersembahanDialogInitial.addEventListener('click', function() {
      persembahanDialogOverlay.style.display = 'none';
      document.body.classList.remove('dialog-open');
    });
  }
  
  // Handle the 'Salin Nomor Rekening' button inside norek-details
  const salinNorekDialog = document.getElementById('salin-norek-dialog');
  if (salinNorekDialog) {
    salinNorekDialog.addEventListener('click', function() {
      const norekText = "1660650110"; // BCA account number
      copyTextToClipboard(norekText);
      document.getElementById('salin-success-dialog-overlay').style.display = 'block';
      document.body.classList.add('dialog-open');
    });
  }
});
  const sejarahButton = document.getElementById('sejarah-button');
  if (sejarahButton) {
    sejarahButton.addEventListener('click', function(e) {
      e.preventDefault();
      document.getElementById('sejarah-dialog-overlay').style.display = 'block';
      document.body.classList.add('dialog-open');
      
      // Calculate and set timeline line height after a brief delay to ensure content is rendered
      setTimeout(function() {
        const timelineLine = document.querySelector('#sejarah-dialog-box .timeline-line');
        const timelineContainer = document.querySelector('#sejarah-dialog-box .timeline');
        if (timelineLine && timelineContainer) {
          // Calculate total height of all timeline containers
          const containers = document.querySelectorAll('#sejarah-dialog-box .timeline-container');
          let totalHeight = 0;
          containers.forEach(container => {
            totalHeight += container.offsetHeight + 30; // Add margin
          });
          
          // Set the timeline line height to match content height
          timelineLine.style.height = totalHeight + 'px';
        }
      }, 100);
    });
  }
  
  // Close dialog functionality
  const closePendidikanDialog = document.getElementById('close-pendidikan-dialog');
  if (closePendidikanDialog) {
    closePendidikanDialog.addEventListener('click', function() {
      document.getElementById('pendidikan-dialog-overlay').style.display = 'none';
      document.body.classList.remove('dialog-open');
    });
  }
  
  const closePersembahanDialog = document.getElementById('close-persembahan-dialog');
  if (closePersembahanDialog) {
    closePersembahanDialog.addEventListener('click', function() {
      document.getElementById('persembahan-dialog-overlay').style.display = 'none';
      document.body.classList.remove('dialog-open');
    });
  }
  
  const closeSejarahDialog = document.getElementById('close-sejarah-dialog');
  if (closeSejarahDialog) {
    closeSejarahDialog.addEventListener('click', function() {
      document.getElementById('sejarah-dialog-overlay').style.display = 'none';
      document.body.classList.remove('dialog-open');
    });
  }
  
  const salinNorekDialog = document.getElementById('salin-norek-dialog');
  if (salinNorekDialog) {
    salinNorekDialog.addEventListener('click', function(e) {
      e.preventDefault();
      copyAccountNumber();
    });
  }

  const okSalinDialog = document.getElementById('ok-salin-dialog');
  if (okSalinDialog) {
    okSalinDialog.addEventListener('click', function() {
      document.getElementById('salin-success-dialog-overlay').style.display = 'none';
      document.getElementById('persembahan-dialog-overlay').style.display = 'block';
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

// Device-specific email link functionality
document.addEventListener('DOMContentLoaded', function() {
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
});

// Handle br tag replacement for desktop vs mobile views
document.addEventListener('DOMContentLoaded', function() {
  // More specific selector to target the exact element with the text "Pelayanan di GKI Palsigunung"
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