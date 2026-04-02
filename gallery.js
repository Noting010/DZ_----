class GalleryApp {
    constructor() {
        this.gallery = document.getElementById('gallery');
        this.form = document.getElementById('add-card-form');
        this.totalLikesEl = document.getElementById('total-likes');
        this.totalCardsEl = document.getElementById('total-cards');
        
        this.projects = JSON.parse(localStorage.getItem('projects')) || [];
        this.totalLikes = parseInt(localStorage.getItem('totalLikes')) || 0;
        
        this.init();
    }
    
    init() {
        this.render();
        this.setupEventListeners();
        this.updateStats();
    }
    
    setupEventListeners() {
        // 🔥 ДЕЛЕГИРОВАНИЕ: один обработчик на всю галерею!
        this.gallery.addEventListener('click', this.handleCardAction.bind(this));
        
        // Форма добавления
        this.form.addEventListener('submit', this.addCard.bind(this));
    }
    
    // 🔥 ОБРАБОТЧИК ДЕЛЕГИРОВАНИЯ СОБЫТИЙ
    handleCardAction(e) {
        const action = e.target.dataset.action;
        const card = e.target.closest('.card');
        
        if (!card) return;
        
        const cardId = card.dataset.id;
        const projectIndex = this.projects.findIndex(p => p.id == cardId);
        
        switch (action) {
            case 'like':
                this.toggleLike(projectIndex, card);
                break;
            case 'delete':
                this.deleteCard(projectIndex, card);
                break;
        }
    }
    
    toggleLike(index, cardElement) {
        const project = this.projects[index];
        
        if (project.liked) {
            this.totalLikes--;
            project.liked = false;
        } else {
            this.totalLikes++;
            project.liked = true;
        }
        
        this.saveData();
        this.updateStats();
        this.updateCardLike(cardElement, project.liked);
    }
    
    deleteCard(index, cardElement) {
        const project = this.projects[index];
        
        if (project.liked) {
            this.totalLikes--;
            project.liked = false;
        }    
        this.projects.splice(index, 1);
        cardElement.remove();
        
        this.saveData();
        this.updateStats();
        this.checkEmpty();
        this.updateCardLike(cardElement, project.liked);
    }
    
    addCard(e) {
        e.preventDefault();
        
        const title = document.getElementById('card-title').value;
        const imageUrl = document.getElementById('card-image').value;
        
        const newProject = {
            id: Date.now(),
            title,
            imageUrl,
            liked: false
        };
        
        this.projects.unshift(newProject);
        this.form.reset();
        
        this.saveData();
        this.render();
        this.updateStats();
    }
    
    render() {
        if (this.projects.length === 0) {
            this.gallery.innerHTML = '<p class="empty-message">Карточек пока нет. Добавьте первую!</p>';
            return;
        }
        
        this.gallery.innerHTML = this.projects.map(project => `
            <article class="card" data-id="${project.id}">
                <img src="${project.imageUrl}" alt="${project.title}" class="card-image" onerror="this.src='https://via.placeholder.com/300x200/667eea/ffffff?text=Image'">
                <div class="card-content">
                    <h3 class="card-title">${project.title}</h3>
                    <div class="card-actions">
                        <button class="btn-like ${project.liked ? 'liked' : ''}" data-action="like">
                            ${project.liked ? '🤍' : '❤️'} ${project.liked ? 'Убрал лайк' : 'Лайк'}
                        </button>
                        <button class="btn-delete" data-action="delete">🗑️ Удалить</button>
                    </div>
                </div>
            </article>
        `).join('');
    }
    
    updateCardLike(cardElement, isLiked) {
        const btn = cardElement.querySelector('.btn-like');
        btn.classList.toggle('liked', isLiked);
        btn.innerHTML = isLiked ? '🤍 Убрал лайк' : '❤️ Лайк';
    }
    
    updateStats() {
        this.totalLikesEl.innerHTML = `Лайков: <strong>${this.totalLikes}</strong>`;
        this.totalCardsEl.innerHTML = `Карточек: <strong>${this.projects.length}</strong>`;
    }
    
    checkEmpty() {
        if (this.projects.length === 0) {
            this.gallery.innerHTML = '<p class="empty-message">Карточек пока нет. Добавьте первую!</p>';
        }
    }
    
    saveData() {
        localStorage.setItem('projects', JSON.stringify(this.projects));
        localStorage.setItem('totalLikes', this.totalLikes);
    }
}

// 🚀 ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ
document.addEventListener('DOMContentLoaded', () => {
    new GalleryApp();
});