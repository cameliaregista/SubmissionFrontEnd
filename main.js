import './components/app-header.js';
import './components/note-form.js';
import './components/note-item.js';
import './components/loading-indicator.js';
import '../styles/style.css';
import {
  archiveNote,
  createNote,
  deleteNote,
  getActiveNotes,
  getArchivedNotes,
  unarchiveNote,
} from './services/notes-api.js';

const notesContainer = document.querySelector('#notes-list');
const countElement = document.querySelector('#note-count');
const counterLabel = document.querySelector('#counter-label');
const headingCount = document.querySelector('#heading-count');
const searchInput = document.querySelector('#search-input');
const emptyMessage = document.querySelector('#empty-message');
const loader = document.querySelector('loading-indicator');
const noteForm = document.querySelector('note-form');
const toastRegion = document.querySelector('#toast-region');
const filterButtons = [...document.querySelectorAll('[data-view]')];

let activeNotes = [];
let archivedNotes = [];
let currentView = 'active';

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  toastRegion.replaceChildren(toast);
  window.setTimeout(() => toast.remove(), 3800);
}

function setLoading(isLoading, message) {
  if (isLoading) loader.show(message);
  else loader.hide();
}

function currentNotes() {
  return currentView === 'active' ? activeNotes : archivedNotes;
}

function renderNotes() {
  const keyword = searchInput.value.trim().toLocaleLowerCase('id-ID');
  const filteredNotes = currentNotes().filter((note) =>
    `${note.title} ${note.body}`.toLocaleLowerCase('id-ID').includes(keyword),
  );

  notesContainer.replaceChildren();
  filteredNotes.forEach((note) => {
    const noteElement = document.createElement('note-item');
    noteElement.note = note;
    notesContainer.append(noteElement);
  });

  countElement.textContent = currentNotes().length;
  counterLabel.textContent = currentView === 'active' ? 'active notes' : 'archived notes';
  headingCount.textContent = `(${filteredNotes.length})`;
  emptyMessage.hidden = filteredNotes.length > 0;
  emptyMessage.textContent = keyword
    ? 'Belum ada catatan yang cocok. Coba kata kunci lain.'
    : currentView === 'active'
      ? 'Belum ada catatan aktif. Yuk, tulis ide pertamamu!'
      : 'Belum ada catatan yang diarsipkan.';
}

async function loadNotes({ silent = false } = {}) {
  if (!silent) setLoading(true, 'Memuat catatan...');
  try {
    const [active, archived] = await Promise.all([getActiveNotes(), getArchivedNotes()]);
    activeNotes = active;
    archivedNotes = archived;
    renderNotes();
  } catch (error) {
    showToast(error.message || 'Gagal mengambil catatan. Periksa koneksi internetmu.', 'error');
    if (!silent) emptyMessage.hidden = false;
    console.error('Gagal memuat catatan:', error);
  } finally {
    if (!silent) setLoading(false);
  }
}

async function handleCreateNote(event) {
  noteForm.setSubmitting(true);
  try {
    await createNote(event.detail);
    noteForm.clear();
    showToast('Catatan berhasil ditambahkan.');
    await loadNotes({ silent: true });
  } catch (error) {
    showToast(error.message || 'Catatan gagal ditambahkan.', 'error');
  } finally {
    noteForm.setSubmitting(false);
  }
}

async function handleDeleteNote(event) {
  const { id } = event.detail;
  const confirmed = window.confirm('Yakin ingin menghapus catatan ini? Tindakan ini tidak dapat dibatalkan.');
  if (!confirmed) return;
  setLoading(true, 'Menghapus catatan...');
  try {
    await deleteNote(id);
    showToast('Catatan berhasil dihapus.');
    await loadNotes({ silent: true });
  } catch (error) {
    showToast(error.message || 'Catatan gagal dihapus.', 'error');
  } finally {
    setLoading(false);
  }
}

async function handleArchiveNote(event) {
  const { id } = event.detail;
  const isArchived = currentView === 'archived';
  setLoading(true, isArchived ? 'Memulihkan catatan...' : 'Mengarsipkan catatan...');
  try {
    if (isArchived) await unarchiveNote(id);
    else await archiveNote(id);
    showToast(isArchived ? 'Catatan berhasil dipulihkan.' : 'Catatan berhasil diarsipkan.');
    await loadNotes({ silent: true });
  } catch (error) {
    showToast(error.message || 'Status catatan gagal diperbarui.', 'error');
  } finally {
    setLoading(false);
  }
}

function changeView(view) {
  currentView = view;
  filterButtons.forEach((button) => {
    const isActive = button.dataset.view === view;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
  document.querySelector('#notes-heading').firstChild.textContent = view === 'active' ? 'All notes ' : 'Archived notes ';
  renderNotes();
}

noteForm.addEventListener('note-submit', handleCreateNote);
notesContainer.addEventListener('note-delete', handleDeleteNote);
notesContainer.addEventListener('note-archive', handleArchiveNote);
searchInput.addEventListener('input', renderNotes);
filterButtons.forEach((button) => button.addEventListener('click', () => changeView(button.dataset.view)));

loadNotes();
