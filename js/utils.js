function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validatePassword(password) {
  return password.length >= 8;
}

function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return false;
  
  const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
  let isValid = true;
  
  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.classList.add('error');
      isValid = false;
    } else {
      input.classList.remove('error');
    }
  });
  
  return isValid;
}

// Show Message
function showMessage(message, type = 'success', containerId = null) {
  let messageDiv = document.getElementById(`${type}Message`);
  
  if (!messageDiv && containerId) {
    const container = document.getElementById(containerId);
    if (container) {
      messageDiv = document.createElement('div');
      messageDiv.id = `${type}Message`;
      messageDiv.className = `${type}-message`;
      container.insertBefore(messageDiv, container.firstChild);
    }
  }
  
  if (messageDiv) {
    messageDiv.textContent = message;
    messageDiv.classList.add('show');
    
    if (type === 'success') {
      setTimeout(() => {
        messageDiv.classList.remove('show');
      }, 3000);
    }
  }
}

// Async Form Submission
async function submitForm(form, options = {}) {
  const {
    delayMs = 1000,
    onSuccess = null,
    onError = null,
    successMessage = 'Operation successful!',
    errorMessage = 'An error occurred. Please try again.',
    redirectUrl = null,
    redirectDelay = 1500
  } = options;

  const submitBtn = form.querySelector('[type="submit"]');
  const originalBtnText = submitBtn.innerHTML;
  
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="spinner"></span> Processing...';

  try {
    await new Promise(resolve => setTimeout(resolve, delayMs));
    
    if (onSuccess) {
      onSuccess();
    } else {
      showMessage(successMessage, 'success');
    }
    
    if (redirectUrl) {
      setTimeout(() => {
        window.location.href = redirectUrl;
      }, redirectDelay);
    }
  } catch (error) {
    if (onError) {
      onError(error);
    } else {
      showMessage(errorMessage, 'error');
    }
    
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalBtnText;
  }
}

// Date Formatting
function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function formatDateTime(date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Debounce Function
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
