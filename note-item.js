class NoteItem extends HTMLElement {
  set note(value) {
    this._note = value;
    this.render();
  }

  get note() {
    return this._note;
  }

  formatDate(dateString) {
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return 'Tanggal tidak tersedia';
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric', month: 'short', year: 'numeric',
    }).format(date);
  }

  render() {
    if (!this._note) return;
    const { id, title, body, createdAt, archived } = this._note;
    const card = document.createElement('article');
    card.className = 'note-card';
    card.dataset.archived = String(archived);

    const heading = document.createElement('h3');
    heading.textContent = title;
    const content = document.createElement('p');
    content.className = 'note-body';
    content.textContent = body;

    const meta = document.createElement('div');
    meta.className = 'note-meta';
    const date = document.createElement('time');
    date.dateTime = createdAt;
    date.textContent = this.formatDate(createdAt);
    const status = document.createElement('span');
    status.className = 'note-status';
    status.textContent = archived ? 'Archived' : 'Active';
    meta.append(date, status);

    const actions = document.createElement('div');
    actions.className = 'note-actions';
    const archiveButton = document.createElement('button');
    archiveButton.type = 'button';
    archiveButton.className = 'text-button';
    archiveButton.textContent = archived ? '↶ Restore' : '↗ Archive';
    archiveButton.setAttribute('aria-label', `${archived ? 'Pulihkan' : 'Arsipkan'} catatan ${title}`);
    archiveButton.addEventListener('click', () => this.emitAction('note-archive', id));

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'text-button delete-button';
    deleteButton.textContent = '× Delete';
    deleteButton.setAttribute('aria-label', `Hapus catatan ${title}`);
    deleteButton.addEventListener('click', () => this.emitAction('note-delete', id));
    actions.append(archiveButton, deleteButton);

    card.append(heading, content, meta, actions);
    this.replaceChildren(card);
  }

  emitAction(name, id) {
    this.dispatchEvent(new CustomEvent(name, {
      bubbles: true,
      composed: true,
      detail: { id },
    }));
  }
}

customElements.define('note-item', NoteItem);
