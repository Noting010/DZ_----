
let projects = [];


function addProject(project) {
    projects.push(project);
    console.log(`+ Проект "${project.title}" успешно добавлен!`);
}


const validateProject = (data) => {

    if (typeof data.title !== 'string' || data.title.trim().length < 3) {
        throw new Error('Название проекта должно быть строкой минимум из 3 символов');
    }
    
    const price = Number(data.price);
    if (isNaN(price) || price < 0) {
        throw new Error('Цена должна быть положительным числом');
    }
    
    let skills = data.tech;
    if (typeof skills === 'string') {
        skills = skills.split(',').map(skill => skill.trim()).filter(skill => skill);
    }
    if (!Array.isArray(skills) || skills.some(skill => typeof skill !== 'string')) {
        throw new Error('Технологии должны быть массивом строк или строкой через запятую');
    }
    
    return {
        title: data.title.trim(),
        price,
        skills,
        description: data.description?.trim() || ''
    };
};

function renderProjects() {
    const projectsList = document.getElementById('projects-list');
    if (!projectsList) return;
    
    projectsList.innerHTML = '';
    
    if (projects.length === 0) {
        projectsList.innerHTML = '<p class="no-projects"> Пока нет проектов </p>';
        return;
    }
    
    projects.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.innerHTML = `
            <h3>${project.title}</h3>
            <p class="price"> ${project.price.toLocaleString()} ₽</p>
            <p class="description">${project.description}</p>
            <div class="skills">
                ${project.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
            <button class="delete-btn" data-index="${index}"> Удалить</button>
        `;
        projectsList.appendChild(projectCard);
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', handleDeleteProject);
    });
}


function handleDeleteProject(event) {
    const index = parseInt(event.target.dataset.index);
    if (confirm(`Удалить проект "${projects[index].title}"?`)) {
        projects.splice(index, 1);
        renderProjects();
    }
}


document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('add-project-form');
    if (!form) return;
    
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        

        const formData = {
            title: document.getElementById('title').value,
            tech: document.getElementById('tech').value,
            description: document.getElementById('description').value,
            price: document.getElementById('price').value
        };
        
        try {
            const validatedProject = validateProject(formData);
            addProject(validatedProject);
            renderProjects();
            
            form.reset();
            document.getElementById('title').focus();
            
        } catch (error) {
            alert(` Ошибка: ${error.message}`);
        }
    });
});
