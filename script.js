// Data Storage (using localStorage)
const STORAGE_KEYS = {
    MEMBERS: 'hospo_members',
    GALLERY: 'hospo_gallery',
    ADMIN_SESSION: 'hospo_admin_session'
};

const ADMIN_PASSWORD = 'BROWNHOSPO2026';

// Initialize default data
function initializeData() {
    if (!localStorage.getItem(STORAGE_KEYS.MEMBERS)) {
        const defaultMembers = [
            { id: 1, name: 'Sarah Johnson', email: 'sarah_johnson@brown.edu', year: '2025' },
            { id: 2, name: 'Michael Chen', email: 'michael_chen@brown.edu', year: '2026' },
            { id: 3, name: 'Emily Rodriguez', email: 'emily_rodriguez@brown.edu', year: '2025' },
            { id: 4, name: 'David Park', email: 'david_park@brown.edu', year: '2027' }
        ];
        localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(defaultMembers));
    }
    
    if (!localStorage.getItem(STORAGE_KEYS.GALLERY)) {
        const defaultGallery = [
            'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800',
            'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800',
            'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
            'https://images.unsplash.com/photo-1555244162-803834f70033?w=800',
            'https://images.unsplash.com/photo-1529638002019-64d1cf07f4b7?w=800',
            'https://images.unsplash.com/photo-1460533893735-45cea2212645?w=800',
            'https://images.unsplash.com/photo-1591160690555-5debfba289f0?w=800',
            'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800'
        ];
        localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(defaultGallery));
    }
}

// Data functions
function getMembers() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.MEMBERS) || '[]');
}

function setMembers(members) {
    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(members));
}

function addMember(member) {
    const members = getMembers();
    member.id = Date.now();
    members.push(member);
    setMembers(members);
}

function deleteMember(id) {
    const members = getMembers().filter(m => m.id !== id);
    setMembers(members);
}

function getGallery() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.GALLERY) || '[]');
}

function setGallery(gallery) {
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(gallery));
}

function addImage(url) {
    const gallery = getGallery();
    gallery.push(url);
    setGallery(gallery);
}

function deleteImage(url) {
    const gallery = getGallery().filter(img => img !== url);
    setGallery(gallery);
}

// Check admin session
function isAdminLoggedIn() {
    return localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION) === 'true';
}

function setAdminSession(loggedIn) {
    if (loggedIn) {
        localStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, 'true');
    } else {
        localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
    }
}

// Render functions
function renderGallery() {
    const galleryTrack = document.getElementById('galleryTrack');
    const images = getGallery();
    
    // Duplicate images for seamless loop
    const duplicatedImages = [...images, ...images];
    
    galleryTrack.innerHTML = duplicatedImages.map(url => `
        <div class="gallery-item">
            <img src="${url}" alt="Hospitality Club Event" onerror="this.src='https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800'">
        </div>
    `).join('');
}

function renderMembers() {
    const membersGrid = document.getElementById('membersGrid');
    const members = getMembers();
    
    membersGrid.innerHTML = members.map(member => `
        <div class="member-card">
            <h3>${member.name}</h3>
            <p class="member-email">${member.email}</p>
            <p class="member-year">Class of ${member.year}</p>
        </div>
    `).join('');
}

function renderAdminMembers() {
    const adminMembersList = document.getElementById('adminMembersList');
    const members = getMembers();
    
    if (members.length === 0) {
        adminMembersList.innerHTML = '<p style="text-align: center; color: #757575;">No members yet.</p>';
        return;
    }
    
    adminMembersList.innerHTML = members.map(member => `
        <div class="admin-member-item">
            <div class="admin-member-info">
                <h4>${member.name}</h4>
                <p>${member.email} - Class of ${member.year}</p>
            </div>
            <button class="delete-button" onclick="handleDeleteMember(${member.id})">Delete</button>
        </div>
    `).join('');
}

function renderAdminGallery() {
    const adminGalleryList = document.getElementById('adminGalleryList');
    const images = getGallery();
    
    if (images.length === 0) {
        adminGalleryList.innerHTML = '<p style="text-align: center; color: #757575;">No images yet.</p>';
        return;
    }
    
    adminGalleryList.innerHTML = images.map(url => `
        <div class="admin-gallery-item">
            <img src="${url}" alt="Gallery Image" onerror="this.src='https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800'">
            <button class="delete-button" onclick="handleDeleteImage('${url}')">×</button>
        </div>
    `).join('');
}

// Event handlers
function handleJoinForm(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        year: document.getElementById('year').value
    };
    
    addMember(formData);
    renderMembers();
    
    document.getElementById('joinForm').reset();
    
    const message = document.getElementById('joinMessage');
    message.textContent = 'Successfully joined! Welcome to the club! 🎉';
    message.className = 'message success';
    
    setTimeout(() => {
        message.textContent = '';
        message.className = 'message';
    }, 3000);
}

function handleAdminLogin(e) {
    e.preventDefault();
    
    const password = document.getElementById('adminPassword').value;
    const message = document.getElementById('loginMessage');
    
    if (password === ADMIN_PASSWORD) {
        setAdminSession(true);
        document.getElementById('adminModal').style.display = 'none';
        document.getElementById('adminDashboard').style.display = 'block';
        document.getElementById('adminPassword').value = '';
        message.textContent = '';
        message.className = 'message';
        renderAdminMembers();
        renderAdminGallery();
    } else {
        message.textContent = 'Incorrect password!';
        message.className = 'message error';
    }
}

function handleDeleteMember(id) {
    if (confirm('Are you sure you want to delete this member?')) {
        deleteMember(id);
        renderMembers();
        renderAdminMembers();
    }
}

function handleDeleteImage(url) {
    if (confirm('Are you sure you want to delete this image?')) {
        deleteImage(url);
        renderGallery();
        renderAdminGallery();
    }
}

function handleAddImage() {
    const urlInput = document.getElementById('newImageUrl');
    const url = urlInput.value.trim();
    
    if (url) {
        addImage(url);
        renderGallery();
        renderAdminGallery();
        urlInput.value = '';
    }
}

function handleLogout() {
    setAdminSession(false);
    document.getElementById('adminDashboard').style.display = 'none';
}

// Modal controls
function setupModals() {
    const adminModal = document.getElementById('adminModal');
    const adminDashboard = document.getElementById('adminDashboard');
    const adminLink = document.getElementById('adminLink');
    const closeButtons = document.querySelectorAll('.close');
    
    adminLink.addEventListener('click', (e) => {
        e.preventDefault();
        if (isAdminLoggedIn()) {
            adminDashboard.style.display = 'block';
            renderAdminMembers();
            renderAdminGallery();
        } else {
            adminModal.style.display = 'block';
        }
    });
    
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            adminModal.style.display = 'none';
            adminDashboard.style.display = 'none';
        });
    });
    
    document.getElementById('closeDashboard').addEventListener('click', () => {
        adminDashboard.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === adminModal) {
            adminModal.style.display = 'none';
        }
        if (e.target === adminDashboard) {
            adminDashboard.style.display = 'none';
        }
    });
}

// Smooth scrolling for navigation links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#adminLink') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    initializeData();
    renderGallery();
    renderMembers();
    setupModals();
    setupSmoothScrolling();
    
    // Event listeners
    document.getElementById('joinForm').addEventListener('submit', handleJoinForm);
    document.getElementById('adminLoginForm').addEventListener('submit', handleAdminLogin);
    document.getElementById('addImageBtn').addEventListener('click', handleAddImage);
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    
    // Allow Enter key to add image
    document.getElementById('newImageUrl').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddImage();
        }
    });
});
