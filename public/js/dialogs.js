// Dialog functionality
function openDialog(dialogId) {
  document.getElementById(dialogId).classList.add('dialog-open');
}

// Copy account number functionality
function copyAccountNumber() {
  const accountNumber = '1660650110';

  navigator.clipboard.writeText(accountNumber)
    .then(function() {
      document.getElementById('persembahan-dialog-overlay').classList.remove('dialog-open');
      document.getElementById('salin-success-dialog-overlay').classList.add('dialog-open');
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
        document.getElementById('persembahan-dialog-overlay').classList.remove('dialog-open');
        document.getElementById('salin-success-dialog-overlay').classList.add('dialog-open');
      } catch (fallbackError) {
        console.error('Fallback copy failed! ', fallbackError);
        alert('Failed to copy account number. Please try again.');
      }
      document.body.removeChild(textArea);
    });
}