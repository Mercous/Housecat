const PAGINATION_CONFIG = {
    itemsPerPage: 6,
    visiblePages: 5
};

let currentPage = 1;
let currentFilter = 'all';
let filteredAnimals = [];

const animals = [
    {
        id: 1,
        name: "Мурка",
        type: "cat",
        age: "2 года",
        ageCategory: "adult",
        gender: "female",
        temperament: ["calm", "friendly"],
        description: "Ласковая и игривая кошечка. Очень любит сидеть на руках и мурлыкать. Идеально подходит для семьи с детьми.",
        image: "images/cat1.jpg",
        features: ["Ласковая", "Игривая", "Для семьи"]
    },
    {
        id: 2,
        name: "Барсик",
        type: "cat",
        age: "1 год",
        ageCategory: "young",
        gender: "male",
        temperament: ["active", "playful"],
        description: "Энергичный и любознательный кот. Обожает играть с мячиком и лазерной указкой. Очень общительный.",
        image: "images/cat2.jpg",
        features: ["Энергичный", "Любознательный", "Общительный"]
    },
    {
        id: 3,
        name: "Снежок",
        type: "cat",
        age: "3 года",
        ageCategory: "adult",
        gender: "male",
        temperament: ["calm", "friendly"],
        description: "Спокойный и нежный белый кот. Идеален для семей с детьми. Любит тишину и уют.",
        image: "images/cat3.jpg",
        features: ["Спокойный", "Нежный", "Для квартиры"]
    },
    {
        id: 4,
        name: "Бобик",
        type: "dog",
        age: "4 года",
        ageCategory: "adult",
        gender: "male",
        temperament: ["active", "friendly"],
        description: "Дружелюбный и преданный пёс. Отлично ладит с другими животными. Прекрасный компаньон для активных людей.",
        image: "images/dog1.jpg",
        features: ["Дружелюбный", "Преданный", "Для активных"]
    },
    {
        id: 5,
        name: "Шарик",
        type: "dog",
        age: "2 года",
        ageCategory: "adult",
        gender: "male",
        temperament: ["active", "playful"],
        description: "Активная и весёлая собака. Обожает длительные прогулки и игры на свежем воздухе. Очень умная.",
        image: "images/dog2.jpg",
        features: ["Активная", "Умная", "Для прогулок"]
    },
    {
        id: 6,
        name: "Рекс",
        type: "dog",
        age: "5 лет",
        ageCategory: "adult",
        gender: "male",
        temperament: ["calm", "friendly"],
        description: "Умный и спокойный пёс. Отлично поддается дрессировке. Идеален как для квартиры, так и для частного дома.",
        image: "images/dog3.jpg",
        features: ["Умный", "Спокойный", "Дрессированный"]
    },
    {
        id: 7,
        name: "Васька",
        type: "cat",
        age: "4 года",
        ageCategory: "adult",
        gender: "male",
        temperament: ["calm"],
        description: "Опытный и мудрый кот. Любит спокойную атмосферу и ласку. Отлично подойдет для пожилых людей.",
        image: "images/cat4.jpg",
        features: ["Спокойный", "Мудрый", "Для квартиры"]
    },
    {
        id: 8,
        name: "Люси",
        type: "cat",
        age: "8 месяцев",
        ageCategory: "young",
        gender: "female",
        temperament: ["active", "playful"],
        description: "Молодая и энергичная кошечка. Очень игривая и любопытная. Нуждается в активных играх.",
        image: "images/cat5.jpg",
        features: ["Молодая", "Энергичная", "Игривая"]
    },
    {
        id: 9,
        name: "Джек",
        type: "dog",
        age: "3 года",
        ageCategory: "adult",
        gender: "male",
        temperament: ["calm", "friendly"],
        description: "Верный и преданный друг. Отлично ладит с детьми. Прошел базовую дрессировку.",
        image: "images/dog4.jpg",
        features: ["Верный", "С детьми", "Дрессированный"]
    },
    {
        id: 10,
        name: "Лола",
        type: "dog",
        age: "1.5 года",
        ageCategory: "young",
        gender: "female",
        temperament: ["active", "playful", "friendly"],
        description: "Небольшая собака с большим сердцем. Очень общительная и веселая. Идеальна для городской квартиры.",
        image: "images/dog5.jpg",
        features: ["Небольшая", "Общительная", "Для квартиры"]
    },
    {
        id: 11,
        name: "Рыжик",
        type: "cat",
        age: "2.5 года",
        ageCategory: "adult",
        gender: "male",
        temperament: ["calm"],
        description: "Яркий рыжий кот с характером. Независимый, но очень ласковый с теми, кому доверяет.",
        image: "images/cat6.jpg",
        features: ["Яркий", "Независимый", "Ласковый"]
    },
    {
        id: 12,
        name: "Белла",
        type: "dog",
        age: "2 года",
        ageCategory: "adult",
        gender: "female",
        temperament: ["calm", "friendly"],
        description: "Красивая и грациозная собака. Очень умная и легко обучаемая. Любит длительные прогулки.",
        image: "images/dog6.jpg",
        features: ["Красивая", "Умная", "Обучаемая"]
    },
    {
        id: 13,
        name: "Малыш",
        type: "cat",
        age: "6 месяцев",
        ageCategory: "young",
        gender: "male",
        temperament: ["playful", "active"],
        description: "Маленький непоседа. Очень любит игры и веселье. Идеален для активных хозяев.",
        image: "images/cat7.jpg",
        features: ["Малыш", "Непоседа", "Игривый"]
    },
    {
        id: 14,
        name: "Старина",
        type: "dog",
        age: "7 лет",
        ageCategory: "senior",
        gender: "male",
        temperament: ["calm"],
        description: "Мудрый и спокойный пёс. Ищет тихий дом для спокойной жизни. Очень преданный.",
        image: "images/dog7.jpg",
        features: ["Спокойный", "Мудрый", "Преданный"]
    },
    {
        id: 15,
        name: "Пушинка",
        type: "cat",
        age: "6 лет",
        ageCategory: "senior",
        gender: "female",
        temperament: ["calm", "friendly"],
        description: "Нежная и ласковая кошечка. Обожает внимание и заботу. Отлично подходит для квартиры.",
        image: "images/cat8.jpg",
        features: ["Нежная", "Ласковая", "Для квартиры"]
    }
];

function paginateAnimals(animalsArray, page = 1) {
    const startIndex = (page - 1) * PAGINATION_CONFIG.itemsPerPage;
    const endIndex = startIndex + PAGINATION_CONFIG.itemsPerPage;
    return animalsArray.slice(startIndex, endIndex);
}

function updatePaginationDisplay(totalItems, currentPage, totalPages) {
    const paginationInfo = document.getElementById('paginationInfo');
    const pageNumbers = document.getElementById('pageNumbers');
    
    if (!paginationInfo || !pageNumbers) return;
    
    const startItem = (currentPage - 1) * PAGINATION_CONFIG.itemsPerPage + 1;
    const endItem = Math.min(currentPage * PAGINATION_CONFIG.itemsPerPage, totalItems);
    paginationInfo.textContent = `Показано ${startItem}-${endItem} из ${totalItems} питомцев`;
    
    pageNumbers.innerHTML = '';
    
    if (totalPages <= 1) return;
    
    addPageButton(1, currentPage, pageNumbers);
    
    if (currentPage > 3) {
        addDotsButton(pageNumbers);
    }
    
    const startPage = Math.max(2, currentPage - 1);
    const endPage = Math.min(totalPages - 1, currentPage + 1);
    
    for (let i = startPage; i <= endPage; i++) {
        if (i > 1 && i < totalPages) {
            addPageButton(i, currentPage, pageNumbers);
        }
    }
    
    if (currentPage < totalPages - 2) {
        addDotsButton(pageNumbers);
    }
    
    if (totalPages > 1) {
        addPageButton(totalPages, currentPage, pageNumbers);
    }
    
    updateNavigationButtons(currentPage, totalPages);
}

function addPageButton(pageNumber, currentPage, container) {
    const button = document.createElement('button');
    button.className = `page-btn ${pageNumber === currentPage ? 'active' : ''}`;
    button.textContent = pageNumber;
    button.addEventListener('click', () => goToPage(pageNumber));
    container.appendChild(button);
}

function addDotsButton(container) {
    const dots = document.createElement('span');
    dots.className = 'page-btn dots';
    dots.textContent = '...';
    container.appendChild(dots);
}

function updateNavigationButtons(currentPage, totalPages) {
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    if (prevBtn) {
        prevBtn.disabled = currentPage === 1;
        prevBtn.style.opacity = currentPage === 1 ? '0.5' : '1';
        prevBtn.style.cursor = currentPage === 1 ? 'not-allowed' : 'pointer';
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.style.opacity = currentPage === totalPages ? '0.5' : '1';
        nextBtn.style.cursor = currentPage === totalPages ? 'not-allowed' : 'pointer';
    }
}

function goToPage(page) {
    currentPage = page;
    const paginatedAnimals = paginateAnimals(filteredAnimals, currentPage);
    displayAnimals(paginatedAnimals);
    
    const totalPages = Math.ceil(filteredAnimals.length / PAGINATION_CONFIG.itemsPerPage);
    updatePaginationDisplay(filteredAnimals.length, currentPage, totalPages);
    
    document.getElementById('animals').scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
    });
}

function getAnimalIcon(type) {
    return type === 'cat' ? 'fa-cat' : 'fa-dog';
}

function createAnimalCard(animal) {
    const card = document.createElement('div');
    card.className = 'animal-card';
    card.dataset.type = animal.type;
    
    const genderIcon = animal.gender === 'male' ? 'fa-mars' : 'fa-venus';
    const genderColor = animal.gender === 'male' ? '#3498db' : '#e84393';
    
    const temperamentNames = {
        'calm': 'спокойный',
        'active': 'активный',
        'playful': 'игривый',
        'friendly': 'дружелюбный'
    };
    
    const temperamentText = animal.temperament.map(t => temperamentNames[t]).join(', ');
    
    card.innerHTML = `
        <div class="card-image">
            <img src="${animal.image}" alt="${animal.name}" 
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="card-image-fallback">
                <i class="fas ${getAnimalIcon(animal.type)}"></i>
            </div>
            <div class="card-badge">${animal.type === 'cat' ? 'Кошка' : 'Собака'}</div>
            <div class="gender-badge" style="background: ${genderColor}">
                <i class="fas ${genderIcon}"></i>
            </div>
        </div>
        <div class="card-content">
            <div class="card-header">
                <h3 class="card-title">${animal.name}</h3>
                <span class="card-age">${animal.age}</span>
            </div>
            <p class="card-description">${animal.description}</p>
            <div class="card-features">
                ${animal.features.map(feature => `
                    <span class="feature">${feature}</span>
                `).join('')}
            </div>
            <div class="card-temperament">
                <small>Характер: ${temperamentText}</small>
            </div>
        </div>
    `;
    
    return card;
}

function displayAnimals(animalsToShow) {
    const container = document.getElementById('animals-container');
    container.innerHTML = '';
    
    if (animalsToShow.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 4rem 2rem; color: var(--text-light);">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; color: var(--primary);"></i>
                <h3 style="font-family: 'Rubik', sans-serif; margin-bottom: 1rem;">Питомцы не найдены</h3>
                <p>Попробуйте изменить параметры фильтра</p>
            </div>
        `;
        return;
    }
    
    animalsToShow.forEach(animal => {
        const card = createAnimalCard(animal);
        container.appendChild(card);
    });
}

function applyAllFilters() {
    const ageFilter = document.getElementById('ageFilter').value;
    const temperamentFilter = document.getElementById('temperamentFilter').value;
    const genderFilter = document.getElementById('genderFilter').value;
    
    let filtered = animals;
    
    if (currentFilter !== 'all') {
        filtered = filtered.filter(animal => animal.type === currentFilter);
    }
    
    if (ageFilter !== 'all') {
        filtered = filtered.filter(animal => animal.ageCategory === ageFilter);
    }
    
    if (temperamentFilter !== 'all') {
        filtered = filtered.filter(animal => 
            animal.temperament.includes(temperamentFilter)
        );
    }
    
    if (genderFilter !== 'all') {
        filtered = filtered.filter(animal => animal.gender === genderFilter);
    }
    
    filteredAnimals = filtered;
    currentPage = 1;
    
    const paginatedAnimals = paginateAnimals(filteredAnimals, currentPage);
    displayAnimals(paginatedAnimals);
    
    const totalPages = Math.ceil(filteredAnimals.length / PAGINATION_CONFIG.itemsPerPage);
    updatePaginationDisplay(filteredAnimals.length, currentPage, totalPages);
}

function resetFilters() {
    document.getElementById('ageFilter').value = 'all';
    document.getElementById('temperamentFilter').value = 'all';
    document.getElementById('genderFilter').value = 'all';
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => btn.classList.remove('active'));
    const allButton = document.querySelector('.filter-btn[data-filter="all"]');
    if (allButton) {
        allButton.classList.add('active');
    }
    
    currentFilter = 'all';
    applyAllFilters();
}

function filterAnimals(filter) {
    currentFilter = filter;
    applyAllFilters();
}

function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    
    if (mobileMenuBtn && mobileNav) {
        mobileMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            mobileNav.classList.toggle('active');
            const icon = this.querySelector('i');
            if (mobileNav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                document.body.classList.add('modal-open');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                document.body.classList.remove('modal-open');
            }
        });
        
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileNav.classList.remove('active');
                const menuBtn = document.getElementById('mobileMenuBtn');
                if (menuBtn) {
                    menuBtn.querySelector('i').classList.remove('fa-times');
                    menuBtn.querySelector('i').classList.add('fa-bars');
                }
                document.body.classList.remove('modal-open');
            });
        });
        
        document.addEventListener('click', function(event) {
            if (!event.target.closest('.header-content') && mobileNav.classList.contains('active')) {
                mobileNav.classList.remove('active');
                const menuBtn = document.getElementById('mobileMenuBtn');
                if (menuBtn) {
                    menuBtn.querySelector('i').classList.remove('fa-times');
                    menuBtn.querySelector('i').classList.add('fa-bars');
                }
                document.body.classList.remove('modal-open');
            }
        });
    }
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.classList.add('modal-open');
        
        const mobileNav = document.getElementById('mobileNav');
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        if (mobileNav && mobileNav.classList.contains('active')) {
            mobileNav.classList.remove('active');
            if (mobileMenuBtn) {
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
            }
        }
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.classList.remove('modal-open');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    
    filteredAnimals = animals;
    const paginatedAnimals = paginateAnimals(filteredAnimals, currentPage);
    displayAnimals(paginatedAnimals);
    
    const totalPages = Math.ceil(filteredAnimals.length / PAGINATION_CONFIG.itemsPerPage);
    updatePaginationDisplay(filteredAnimals.length, currentPage, totalPages);
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            filterAnimals(this.dataset.filter);
        });
    });
    
    const ageFilter = document.getElementById('ageFilter');
    const temperamentFilter = document.getElementById('temperamentFilter');
    const genderFilter = document.getElementById('genderFilter');
    const resetFiltersBtn = document.getElementById('resetFilters');
    
    if (ageFilter) ageFilter.addEventListener('change', applyAllFilters);
    if (temperamentFilter) temperamentFilter.addEventListener('change', applyAllFilters);
    if (genderFilter) genderFilter.addEventListener('change', applyAllFilters);
    if (resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetFilters);
    
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            if (currentPage > 1) {
                goToPage(currentPage - 1);
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            const totalPages = Math.ceil(filteredAnimals.length / PAGINATION_CONFIG.itemsPerPage);
            if (currentPage < totalPages) {
                goToPage(currentPage + 1);
            }
        });
    }
    
    const callBtn = document.getElementById('callBtn');
    const visitBtn = document.getElementById('visitBtn');
    const helpBtn2 = document.getElementById('helpBtn2');
    
    if (callBtn) callBtn.addEventListener('click', () => openModal('callModal'));
    if (visitBtn) visitBtn.addEventListener('click', () => openModal('visitModal'));
    if (helpBtn2) helpBtn2.addEventListener('click', () => openModal('requisitesModal'));
    
    const closeButtons = document.querySelectorAll('.close');
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                closeModal(modal.id);
            }
        });
    });
    
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            closeModal(event.target.id);
        }
    });
    
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => {
                if (modal.style.display === 'block') {
                    closeModal(modal.id);
                }
            });
        }
    });
    
    const helpBtn = document.getElementById('helpBtn');
    const findFriendBtn = document.getElementById('findFriendBtn');
    
    if (helpBtn) helpBtn.addEventListener('click', () => {
        window.location.href = '#animals';
    });
    
    if (findFriendBtn) findFriendBtn.addEventListener('click', () => {
        window.location.href = '#animals';
    });

    const copyPhoneBtn = document.getElementById('copyPhoneBtn');
    if (copyPhoneBtn) {
        copyPhoneBtn.addEventListener('click', function() {
            navigator.clipboard.writeText('+74162123456').then(() => {
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-check"></i> Скопировано!';
                this.disabled = true;
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.disabled = false;
                }, 2000);
            }).catch(() => {
                alert('Не удалось скопировать номер. Скопируйте вручную: +7 (4162) 123-456');
            });
        });
    }

    const copyCardBtn = document.getElementById('copyCardBtn');
    if (copyCardBtn) {
        copyCardBtn.addEventListener('click', function() {
            navigator.clipboard.writeText('2202 2050 3255 1212').then(() => {
                const originalIcon = this.innerHTML;
                this.innerHTML = '<i class="fas fa-check"></i>';
                this.style.background = 'var(--primary)';
                this.style.color = 'var(--white)';
                this.disabled = true;
                setTimeout(() => {
                    this.innerHTML = originalIcon;
                    this.style.background = 'var(--white)';
                    this.style.color = 'var(--text-light)';
                    this.disabled = false;
                }, 2000);
            }).catch(() => {
                alert('Не удалось скопировать номер карты. Скопируйте вручную: 2202 2050 3255 1212');
            });
        });
    }
});