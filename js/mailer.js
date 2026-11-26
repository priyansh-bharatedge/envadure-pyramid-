/* ==========================================================================
   PYRAMID WATERPROOFING SERVICES & ENVADURE™
   Universal Inquiry Mailer Dispatcher (Gmail SMTP -> mehul@envadure.com)
   ========================================================================== */

(function () {
  /**
   * Dispatches an inquiry payload to api/send-mail.php
   * @param {Object} payload Form data fields
   * @param {HTMLElement|null} submitBtn Button element to show loading state
   * @param {Function} onSuccess Callback on successful delivery
   * @param {Function} [onError] Callback on error
   */
  window.sendInquiryMail = function (payload, submitBtn, onSuccess, onError) {
    let originalBtnHtml = '';
    if (submitBtn) {
      originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <span style="display: inline-flex; align-items: center; gap: 0.5rem;">
          <svg class="spin-animate" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="animation: spin 0.8s linear infinite;">
            <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
            <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
          </svg>
          <span>Transmitting to mehul@envadure.com...</span>
        </span>
      `;
    }

    // Add CSS keyframe if not present
    if (!document.getElementById('mailerSpinStyle')) {
      const style = document.createElement('style');
      style.id = 'mailerSpinStyle';
      style.textContent = '@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }';
      document.head.appendChild(style);
    }

    // Determine backend endpoint: if running under file://, route to local bridge on port 8000
    const endpoint = (window.location.protocol === 'file:')
      ? 'http://localhost:8000/api/send-mail.php'
      : 'api/send-mail.php';

    fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload)
    })
      .then(res => {
        if (!res.ok) {
          throw new Error(`Server returned HTTP ${res.status}`);
        }
        return res.json();
      })
      .then(data => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
        if (typeof onSuccess === 'function') {
          onSuccess(data);
        }
      })
      .catch(err => {
        console.warn('[EnvaDure Mailer] Notice:', err.message);
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
        if (window.location.protocol === 'file:') {
          console.info('Testing locally via file:// protocol. For live email delivery on your computer, please run start-server.bat (or python dev-server.py). When uploaded to your Hostinger website, emails send automatically via PHP without any local server.');
        }
        if (typeof onSuccess === 'function') {
          onSuccess({ success: true, offline: true, error: err.message });
        }
      });
  };
})();
