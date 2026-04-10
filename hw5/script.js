// Глобальные переменные
let posts = [];
let filteredPosts = [];
const API_BASE = 'https://jsonplaceholder.typicode.com';

// DOM элементы
const loader = document.getElementById('loader');
const errorMessage = document.getElementById('errorMessage');
const emptyMessage = document.getElementById('emptyMessage');
const postsContainer = document.getElementById('postsContainer');
const searchInput = document.getElementById('searchInput');
const retryBtn = document.getElementById('retryBtn');
const addPostBtn = document.getElementById('addPostBtn');
const addPostModal = document.getElementById('addPostModal');
const addPostForm = document.getElementById('addPostForm');
const cancelBtn = document.getElementById('cancelBtn');

// Инициализация приложения
async function initApp() {
    try {
        showLoader();
        await loadPosts();
    } catch (error) {
        showError();
    } finally {
        hideLoader();
    }
}

// Загрузка постов (async/await)
async function loadPosts() {
    try {
        const response = await fetch(`${API_BASE}/posts?_limit=10`);
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        
        posts = await response.json();
        filteredPosts = [...posts];
        renderPosts();
    } catch (error) {
        console.error('Ошибка загрузки постов:', error);
        throw error;
    }
}

// Удаление поста (.then цепочка)
function deletePost(postId) {
    fetch(`${API_BASE}/posts/${postId}`, {
        method: 'DELETE'
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Ошибка удаления');
        }
        // Удаляем из локального состояния
        posts = posts.filter(post => post.id !== postId);
        filteredPosts = filteredPosts.filter(post => post.id !== postId);
        renderPosts();
    })
    .catch(error => {
        console.error('Ошибка удаления:', error);
        alert('Ошибка при удалении поста');
    });
}

// Добавление поста (async/await)
async function addPost(title, body) {
    try {
        const newPost = {
            title,
            body,
            userId: 1 // по умолчанию
        };

        const response = await fetch(`${API_BASE}/posts`, {
            method: 'POST',
            body: JSON.stringify(newPost),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        });

        if (!response.ok) {
            throw new Error('Ошибка добавления');
        }

        const createdPost = await response.json();
        // Добавляем в начало списка с временным ID
        createdPost.tempId = Date.now();
        posts.unshift(createdPost);
        filteredPosts.unshift(createdPost);
        renderPosts();
    } catch (error) {
        console.error('Ошибка добавления:', error);
        alert('Ошибка при добавлении поста');
    }
}

// Рендер постов
function renderPosts() {
    postsContainer.innerHTML = '';

    if (filteredPosts.length === 0) {
        if (posts.length === 0) {
            showEmptyMessage();
        } else {
            hideEmptyMessage();
        }
        hideError();
        return;
    }

    hideEmptyMessage();
    hideError();

    filteredPosts.forEach(post => {
        const postCard = document.createElement('div');
        postCard.className = 'post-card';
        postCard.innerHTML = `
            <div class="post-id">ID: ${post.id || post.tempId}</div>
            <div class="post-title">${post.title}</div>
            <div class="post-body">${post.body}</div>
            <button class="delete-btn" onclick="deletePost(${post.id || post.tempId})">
                🗑️ Удалить
            </button>
        `;
        postsContainer.appendChild(postCard);
    });
}

// Поиск по заголовку
function filterPosts(searchTerm) {
    if (!searchTerm.trim()) {
        filteredPosts = [...posts];
    } else {
        filteredPosts = posts.filter(post =>
            post.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    renderPosts();
}

// UI состояния
function showLoader() {
    loader.style.display = 'block';
    postsContainer.style.display = 'none';
    errorMessage.style.display = 'none';
    emptyMessage.style.display = 'none';
}

function hideLoader() {
    loader.style.display = 'none';
    postsContainer.style.display = 'grid';
}

function showError() {
    errorMessage.style.display = 'block';
    postsContainer.style.display = 'none';
    emptyMessage.style.display = 'none';
}

function hideError() {
    errorMessage.style.display = 'none';
}

function showEmptyMessage() {
    emptyMessage.style.display = 'block';
    postsContainer.style.display = 'none';
}

function hideEmptyMessage() {
    emptyMessage.style.display = 'none';
}

// Event Listeners
addPostBtn.addEventListener('click', () => {
    addPostModal.style.display = 'block';
});

cancelBtn.addEventListener('click', () => {
    addPostModal.style.display = 'none';
    addPostForm.reset();
});

// Закрытие модального окна по клику вне его
window.addEventListener('click', (e) => {
    if (e.target === addPostModal) {
        addPostModal.style.display = 'none';
        addPostForm.reset();
    }
});

// Форма добавления поста
addPostForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('postTitle').value;
    const body = document.getElementById('postBody').value;

    await addPost(title, body);
    addPostModal.style.display = 'none';
    addPostForm.reset();
});

// Поиск
searchInput.addEventListener('input', (e) => {
    filterPosts(e.target.value);
});

// Повторить загрузку
retryBtn.addEventListener('click', () => {
    initApp();
});

// Инициализация при загрузке страницы
window.addEventListener('DOMContentLoaded', initApp);