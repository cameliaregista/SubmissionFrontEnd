class LoadingIndicator extends HTMLElement {
  connectedCallback() {
    this.innerHTML = '<div class="loading-state" role="status"><span class="spinner" aria-hidden="true"></span><span>Memuat catatan...</span></div>';
    this.hidden = true;
  }

  show(message = 'Memuat catatan...') {
    this.querySelector('.loading-state span:last-child').textContent = message;
    this.hidden = false;
  }

  hide() {
    this.hidden = true;
  }
}

customElements.define('loading-indicator', LoadingIndicator);
