class NoteForm extends HTMLElement {
  connectedCallback() {
    this.render();
    this.form = this.querySelector('form');
    this.titleInput = this.querySelector('#note-title');
    this.bodyInput = this.querySelector('#note-body');
    this.titleError = this.querySelector('#title-error');
    this.bodyError = this.querySelector('#body-error');

    this.titleInput.addEventListener('input', () => this.validateField('title'));
    this.bodyInput.addEventListener('input', () => this.validateField('body'));
    this.form.addEventListener('submit', (event) => this.handleSubmit(event));
  }

  render() {
    this.innerHTML = `
      <form class="note-form" novalidate>
        <div class="form-row">
          <label for="note-title">Note title</label>
          <input id="note-title" name="title" type="text" placeholder="Contoh: Ide project minggu ini" maxlength="60" required />
          <small class="field-error" id="title-error" aria-live="polite"></small>
        </div>
        <div class="form-row">
          <label for="note-body">What's on your mind?</label>
          <textarea id="note-body" name="body" placeholder="Tuliskan ide atau catatanmu di sini..." maxlength="500" required></textarea>
          <small class="field-error" id="body-error" aria-live="polite"></small>
        </div>
        <div class="form-bottom">
          <span class="form-hint">Judul maks. 60 karakter · Isi maks. 500 karakter</span>
          <button class="submit-button" type="submit">＋ Add note</button>
        </div>
      </form>`;
  }

  validateField(field) {
    const input = field === 'title' ? this.titleInput : this.bodyInput;
    const error = field === 'title' ? this.titleError : this.bodyError;
    const value = input.value.trim();
    let message = '';

    if (!value) message = field === 'title' ? 'Judul tidak boleh kosong.' : 'Isi catatan tidak boleh kosong.';
    else if (field === 'title' && value.length < 3) message = 'Judul minimal 3 karakter.';
    else if (field === 'body' && value.length < 5) message = 'Isi catatan minimal 5 karakter.';

    input.setAttribute('aria-invalid', String(Boolean(message)));
    error.textContent = message;
    return !message;
  }

  setSubmitting(isSubmitting) {
    const button = this.querySelector('.submit-button');
    button.disabled = isSubmitting;
    button.textContent = isSubmitting ? 'Saving...' : '＋ Add note';
  }

  clear() {
    this.form.reset();
    this.titleInput.setAttribute('aria-invalid', 'false');
    this.bodyInput.setAttribute('aria-invalid', 'false');
    this.titleError.textContent = '';
    this.bodyError.textContent = '';
  }

  handleSubmit(event) {
    event.preventDefault();
    const titleValid = this.validateField('title');
    const bodyValid = this.validateField('body');
    if (!titleValid || !bodyValid) return;

    this.dispatchEvent(new CustomEvent('note-submit', {
      bubbles: true,
      composed: true,
      detail: { title: this.titleInput.value.trim(), body: this.bodyInput.value.trim() },
    }));
  }
}

customElements.define('note-form', NoteForm);
