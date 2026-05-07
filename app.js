const API_URL = 'https://be-tugas3-tcc-165-385639935267.us-central1.run.app/api/v1/notes';

// DOM Elements
const notesList = document.getElementById('notes-list');
const noteForm = document.getElementById('note-form');
const judulInput = document.getElementById('judul');
const isiInput = document.getElementById('isi');
const noteIdInput = document.getElementById('note-id');
const btnSubmit = document.getElementById('btn-submit');
const btnCancel = document.getElementById('btn-cancel');
const formTitle = document.getElementById('form-title');
const loadingIndicator = document.getElementById('loading');

// State
let isEditing = false;

// Initialization
document.addEventListener('DOMContentLoaded', fetchNotes);

// Handle form submission
noteForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const judul = judulInput.value.trim();
    const isi = isiInput.value.trim();
    const id = noteIdInput.value;

    if (!judul || !isi) return;

    btnSubmit.disabled = true;
    btnSubmit.textContent = 'Menyimpan...';

    const noteData = { judul, isi };

    try {
        if (isEditing && id) {
            await updateNote(id, noteData);
        } else {
            await createNote(noteData);
        }
        
        resetForm();
        await fetchNotes();
    } catch (error) {
        alert('Gagal menyimpan catatan: ' + error.message);
    } finally {
        btnSubmit.disabled = false;
        btnSubmit.textContent = isEditing ? 'Update Catatan' : 'Simpan Catatan';
    }
});

// Cancel Edit
btnCancel.addEventListener('click', () => {
    resetForm();
});

// Fetch all notes
async function fetchNotes() {
    showLoading(true);
    try {
        const response = await fetch(API_URL);
        const result = await response.json();
        
        if (result.data) {
            renderNotes(result.data);
        } else {
            throw new Error(result.message);
        }
    } catch (error) {
        notesList.innerHTML = `<div class="loading" style="color:var(--danger)">Gagal memuat: pastikan server backend menyala. (${error.message})</div>`;
    } finally {
        showLoading(false);
    }
}

// Create Note
async function createNote(data) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    });
    
    if (!response.ok) throw new Error('Network response was not ok');
    return response.json();
}

// Update Note
async function updateNote(id, data) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    });
    
    if (!response.ok) throw new Error('Network response was not ok');
    return response.json();
}

// Delete Note
async function deleteNote(id) {
    if (!confirm('Apakah anda yakin ingin menghapus catatan ini?')) return;
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
        });
        
        if (!response.ok) throw new Error('Network response was not ok');
        
        fetchNotes(); // re-fetch after delete
    } catch (error) {
        alert('Gagal menghapus catatan: ' + error.message);
    }
}

// Render utilities
function renderNotes(notes) {
    notesList.innerHTML = '';
    
    if (notes.length === 0) {
        notesList.innerHTML = `<div class="loading">Belum ada catatan. Buat catatan pertamamu!</div>`;
        return;
    }

    notes.forEach(note => {
        const dateStr = new Date(note.tanggal_dibuat).toLocaleString('id-ID', {
            dateStyle: 'medium',
            timeStyle: 'short'
        });

        const card = document.createElement('div');
        card.className = 'note-card';
        card.innerHTML = `
            <div class="note-header">
                <div class="note-title">${escapeHTML(note.judul)}</div>
                <div class="note-date">${dateStr}</div>
            </div>
            <div class="note-body">${escapeHTML(note.isi)}</div>
            <div class="note-actions">
                <button type="button" class="btn-edit" onclick="editNote(${note.id}, '${escapeHTMLForJS(note.judul)}', '${escapeHTMLForJS(note.isi)}')">Edit</button>
                <button type="button" class="btn-danger" onclick="deleteNote(${note.id})">Hapus</button>
            </div>
        `;
        notesList.appendChild(card);
    });
}

function editNote(id, judul, isi) {
    isEditing = true;
    noteIdInput.value = id;
    judulInput.value = judul;
    isiInput.value = isi;
    
    formTitle.textContent = 'Edit Catatan';
    btnSubmit.textContent = 'Update Catatan';
    btnCancel.classList.remove('hidden');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetForm() {
    isEditing = false;
    noteForm.reset();
    noteIdInput.value = '';
    
    formTitle.textContent = 'Tambah Catatan Baru';
    btnSubmit.textContent = 'Simpan Catatan';
    btnCancel.classList.add('hidden');
}

function showLoading(show) {
    if (show) {
        loadingIndicator.classList.remove('hidden');
        notesList.classList.add('hidden');
    } else {
        loadingIndicator.classList.add('hidden');
        notesList.classList.remove('hidden');
    }
}

// Security utility against XSS
function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

function escapeHTMLForJS(str) {
    return str.replace(/'/g, "\\'").replace(/"/g, '\\"').replace(/\n/g, '\\n');
}
