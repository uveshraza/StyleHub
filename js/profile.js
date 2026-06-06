// Profile Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    loadUserProfile();
    updateCartCount();
    setupMobileMenu();
});

// Load User Profile
function loadUserProfile() {
    // Update profile sidebar
    if (user.name) {
        const names = user.name.split(' ');
        document.getElementById('profile-name').textContent = user.name;
        document.getElementById('firstName').value = names[0] || '';
        document.getElementById('lastName').value = names[1] || '';
    }
    
    if (user.email) {
        document.getElementById('profile-email').textContent = user.email;
        document.getElementById('email').value = user.email;
    }
    
    if (user.phone) {
        document.getElementById('phone').value = user.phone;
    }
    
    if (user.address) {
        document.getElementById('address').value = user.address;
    }
    
    if (user.city) {
        document.getElementById('city').value = user.city;
    }
    
    if (user.zipCode) {
        document.getElementById('zipCode').value = user.zipCode;
    }
    
    if (user.country) {
        document.getElementById('country').value = user.country;
    }
}

// Show Section
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.profile-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all nav buttons
    document.querySelectorAll('.profile-nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(`${sectionName}-section`).classList.add('active');
    
    // Add active class to clicked button
    event.target.closest('.profile-nav-btn').classList.add('active');
}

// Save Personal Details
function savePersonalDetails(event) {
    event.preventDefault();
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    
    // Update user data
    user.name = `${firstName} ${lastName}`;
    user.email = email;
    user.phone = phone;
    
    // Save to localStorage
    localStorage.setItem('user', JSON.stringify(user));
    
    // Update profile sidebar
    document.getElementById('profile-name').textContent = user.name;
    document.getElementById('profile-email').textContent = user.email;
    
    showNotification('Personal details saved successfully!');
}

// Save Address
function saveAddress(event) {
    event.preventDefault();
    
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const zipCode = document.getElementById('zipCode').value;
    const country = document.getElementById('country').value;
    
    // Update user data
    user.address = address;
    user.city = city;
    user.zipCode = zipCode;
    user.country = country;
    
    // Save to localStorage
    localStorage.setItem('user', JSON.stringify(user));
    
    showNotification('Address saved successfully!');
}

// Change Password
function changePassword(event) {
    event.preventDefault();
    
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validate passwords
    if (!currentPassword || !newPassword || !confirmPassword) {
        showNotification('Please fill in all password fields');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        showNotification('New passwords do not match');
        return;
    }
    
    if (newPassword.length < 6) {
        showNotification('Password must be at least 6 characters long');
        return;
    }
    
    // In a real application, you would verify the current password
    // and update it on the server. For this demo, we'll just show a success message.
    
    // Clear form
    document.getElementById('currentPassword').value = '';
    document.getElementById('newPassword').value = '';
    document.getElementById('confirmPassword').value = '';
    
    showNotification('Password changed successfully!');
}

// Logout
function logout() {
    // Clear user session (optional - you might want to keep user data)
    // For this demo, we'll just redirect to home
    showNotification('Logged out successfully!');
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--accent-color);
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}
