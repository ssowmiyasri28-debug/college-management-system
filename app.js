// Global State Management
let currentUser = null;
let currentTheme = 'dark'; // Default to dark theme like model image
let currentLanguage = 'en';
let sessionTimeout = null;
let isLoggedIn = false;

// Translation Dictionary
const translations = {
    en: {
        welcome: 'Welcome Back!',
        dashboard: 'Dashboard',
        logout: 'Logout'
    },
    es: {
        welcome: '¡Bienvenido de nuevo!',
        dashboard: 'Tablero',
        logout: 'Cerrar sesión'
    },
    fr: {
        welcome: 'Bon retour!',
        dashboard: 'Tableau de bord',
        logout: 'Se déconnecter'
    },
    hi: {
        welcome: 'वापसी पर स्वागत है!',
        dashboard: 'डैशबोर्ड',
        logout: 'लॉग आउट'
    }
};

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    generateQRCode();
    fetchWeather();
    initializeChatbot();
    
    // Check for existing session
    checkExistingSession();
});

function checkExistingSession() {
    // Check if user is already logged in
    const storedUser = localStorage.getItem('currentUser');
    const storedLoggedIn = localStorage.getItem('isLoggedIn');
    
    if (storedUser && storedLoggedIn === 'true') {
        try {
            currentUser = JSON.parse(storedUser);
            isLoggedIn = true;
            
            // Start session timeout
            startSessionTimeout();
            
            // Hide login page and show appropriate dashboard
            document.getElementById('loginPage').classList.remove('active');
            
            if (currentUser.role === 'student') {
                document.getElementById('studentDashboard').classList.add('active');
                loadStudentDashboard();
            } else if (currentUser.role === 'faculty') {
                document.getElementById('facultyDashboard').classList.add('active');
                loadFacultyDashboard();
            } else if (currentUser.role === 'admin') {
                document.getElementById('adminDashboard').classList.add('active');
                loadAdminDashboard();
            }
            
            console.log('Restored existing session for user:', currentUser.name);
        } catch (e) {
            console.error('Error restoring session:', e);
            // Clear invalid session data
            localStorage.removeItem('currentUser');
            localStorage.removeItem('isLoggedIn');
        }
    }
}

function initializeApp() {
    // Check for saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark'; // Default to dark theme
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        currentTheme = 'dark';
    }
    
    // Check for saved language
    const savedLang = localStorage.getItem('language') || 'en';
    currentLanguage = savedLang;
}

function startSessionTimeout() {
    // Clear any existing timeout
    if (sessionTimeout) {
        clearTimeout(sessionTimeout);
    }
    
    // Set timeout for 30 minutes (1800000 ms)
    sessionTimeout = setTimeout(() => {
        if (isLoggedIn) {
            alert('Your session has expired due to inactivity. Please log in again.');
            logout();
        }
    }, 1800000); // 30 minutes
    
    // Reset timeout on user activity
    document.addEventListener('click', resetSessionTimeout);
    document.addEventListener('keypress', resetSessionTimeout);
}

function resetSessionTimeout() {
    // Reset the session timeout on user activity
    if (sessionTimeout) {
        clearTimeout(sessionTimeout);
        startSessionTimeout();
    }
}

// Authentication Functions
function login() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const role = document.querySelector('input[name="role"]:checked').value;
    
    if (!email || !password) {
        alert('Please enter email and password');
        return;
    }
    
    // Accept any password for demo purposes
    // Create a user object based on the selected role
    let user;
    if (role === 'student') {
        user = { id: 'STU' + Math.floor(100000 + Math.random() * 900000), email: email, password: password, name: 'Student User', role: 'student' };
    } else if (role === 'faculty') {
        user = { id: 'FAC' + Math.floor(100000 + Math.random() * 900000), email: email, password: password, name: 'Faculty User', role: 'faculty' };
    } else {
        user = { id: 'ADM' + Math.floor(100000 + Math.random() * 900000), email: email, password: password, name: 'Admin User', role: 'admin' };
    }
    
    // Set current user
    currentUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
    };
    
    // Mark as logged in
    isLoggedIn = true;
    
    // Store in localStorage
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('isLoggedIn', 'true');
    
    // Start session timeout (30 minutes)
    startSessionTimeout();
    
    // Skip 2FA for demo purposes and directly show dashboard
    document.getElementById('loginPage').classList.remove('active');
    
    if (currentUser.role === 'student') {
        document.getElementById('studentDashboard').classList.add('active');
        loadStudentDashboard();
    } else if (currentUser.role === 'faculty') {
        document.getElementById('facultyDashboard').classList.add('active');
        loadFacultyDashboard();
    } else {
        document.getElementById('adminDashboard').classList.add('active');
        loadAdminDashboard();
    }
    
    // Log successful login
    console.log(`User ${currentUser.name} (${currentUser.role}) logged in successfully`);
}

// Simplified 2FA for demo purposes - automatically proceeds without requiring OTP input
function show2FA() {
    // For demo purposes, we'll automatically verify and proceed
    setTimeout(() => {
        verify2FA();
    }, 500);
}

function close2FA() {
    document.getElementById('twoFAModal').classList.remove('active');
}

// This function is kept for backward compatibility but no longer used in the login flow
function verify2FA() {
    const otpBoxes = document.querySelectorAll('.otp-box');
    const otp = Array.from(otpBoxes).map(box => box.value).join('');
    
    // In a real application, you would verify the OTP here
    // For this demo, we'll just close the modal and proceed
    close2FA();
    
    // Show appropriate dashboard
    document.getElementById('loginPage').classList.remove('active');
    
    if (currentUser && currentUser.role === 'student') {
        document.getElementById('studentDashboard').classList.add('active');
        loadStudentDashboard();
    } else if (currentUser && currentUser.role === 'faculty') {
        document.getElementById('facultyDashboard').classList.add('active');
        loadFacultyDashboard();
    } else if (currentUser && currentUser.role === 'admin') {
        document.getElementById('adminDashboard').classList.add('active');
        loadAdminDashboard();
    }
    
    // Log successful login
    if (currentUser) {
        console.log(`User ${currentUser.name} (${currentUser.role}) logged in successfully`);
    }
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        // Clear user data
        currentUser = null;
        isLoggedIn = false;
        
        // Clear localStorage
        localStorage.removeItem('currentUser');
        localStorage.removeItem('isLoggedIn');
        
        // Clear session timeout
        if (sessionTimeout) {
            clearTimeout(sessionTimeout);
            sessionTimeout = null;
        }
        
        // Hide all dashboards
        document.querySelectorAll('.dashboard').forEach(d => d.classList.remove('active'));
        
        // Show login page
        document.getElementById('loginPage').classList.add('active');
        
        // Clear login form
        document.getElementById('loginEmail').value = '';
        document.getElementById('loginPassword').value = '';
        
        console.log('User logged out successfully');
    }
}

// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    localStorage.setItem('theme', currentTheme);
    
    // Update icon
    const icon = document.querySelector('.theme-toggle i');
    icon.className = currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// Language Change
function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    
    // Update UI text based on language
    // This is a simplified version - you'd expand this for all text
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(el => {
        const key = el.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
}

// Navigation
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all menu items
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected section
    const section = document.getElementById(sectionName + 'Section');
    if (section) {
        section.classList.add('active');
        
        // Load content for the section
        loadSectionContent(sectionName);
    }
    
    // Add active class to clicked menu item
    event.target.closest('.menu-item').classList.add('active');
}

// QR Code Generation
function generateQRCode() {
    const canvas = document.getElementById('qrCanvas');
    if (canvas && window.QRCode && currentUser) {
        QRCode.toCanvas(canvas, currentUser.id, {
            width: 200,
            margin: 2,
            color: {
                dark: '#000000',
                light: '#ffffff'
            }
        });
    } else if (canvas && window.QRCode) {
        // Fallback to default ID if currentUser is not available
        QRCode.toCanvas(canvas, 'STU2025001', {
            width: 200,
            margin: 2,
            color: {
                dark: '#000000',
                light: '#ffffff'
            }
        });
    }
}

function downloadID() {
    // Check if jsPDF is available
    if (typeof jspdf === 'undefined') {
        alert('PDF generation library not loaded. Please try again.');
        return;
    }
    
    // Create a new PDF document
    const { jsPDF } = jspdf;
    const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: [85, 54] // Standard credit card size in mm
    });
    
    // Add college header
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text('COLLEGE NAME', 42.5, 10, null, null, 'center');
    
    // Add horizontal line
    doc.setDrawColor(0, 0, 0);
    doc.line(10, 13, 75, 13);
    
    // Add student information
    doc.setFontSize(10);
    doc.text('Student ID: ' + (document.getElementById('studentId').textContent || 'N/A'), 10, 20);
    doc.text('Name: ' + (document.getElementById('idName').textContent || 'N/A'), 10, 27);
    doc.text('Department: ' + (document.getElementById('department').textContent || 'N/A'), 10, 34);
    doc.text('Year: ' + (document.getElementById('year').textContent || 'N/A'), 10, 41);
    doc.text('Blood Group: ' + (document.getElementById('bloodGroup').textContent || 'N/A'), 10, 48);
    
    // Convert QR code canvas to data URL
    const qrCanvas = document.getElementById('qrCanvas');
    if (qrCanvas) {
        const qrDataUrl = qrCanvas.toDataURL('image/png');
        // Add QR code to PDF (positioned on the right side)
        doc.addImage(qrDataUrl, 'PNG', 55, 18, 25, 25);
        doc.setFontSize(8);
        doc.text('Scan for Attendance', 57.5, 46, null, null, 'center');
    }
    
    // Save the PDF
    doc.save('Digital_ID_Card.pdf');
}

// Weather Widget
async function fetchWeather() {
    const widget = document.getElementById('weatherWidget');
    if (!widget) return;
    
    // Simulated weather data
    setTimeout(() => {
        widget.innerHTML = `
            <i class="fas fa-cloud-sun"></i>
            <span>25°C, Partly Cloudy</span>
        `;
    }, 1000);
}

// Emergency SOS
function triggerSOS() {
    if (confirm('This will send an emergency alert to campus security with your location. Proceed?')) {
        // Get geolocation
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(function(position) {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                
                // Simulate sending SOS
                alert(`Emergency alert sent!\nLocation: ${lat.toFixed(4)}, ${lon.toFixed(4)}\nSecurity has been notified.`);
                
                // Log to console
                console.log('SOS Triggered:', { lat, lon, user: currentUser, time: new Date() });
            }, function() {
                alert('Unable to get location. Emergency alert sent without location data.');
            });
        } else {
            alert('Geolocation not supported. Emergency alert sent without location data.');
        }
    }
}

// Load Section Content
function loadSectionContent(sectionName) {
    const section = document.getElementById(sectionName + 'Section');
    if (!section) return;
    
    // Clear the section content to ensure fresh load
    section.innerHTML = '';
    
    switch(sectionName) {
        case 'digitalId':
            loadDigitalId(section);
            break;
        case 'assignments':
            loadAssignments(section);
            break;
        case 'feePayment':
            loadFeePayment(section);
            break;
        case 'exams':
            loadExams(section);
            break;
        case 'library':
            loadLibrary(section);
            break;
        case 'scholarships':
            loadScholarships(section);
            break;
        case 'internships':
            loadInternships(section);
            break;
        case 'forum':
            loadForum(section);
            break;
        case 'hostel':
            loadHostel(section);
            break;
        case 'canteen':
            loadCanteen(section);
            break;
        case 'clubs':
            loadClubs(section);
            break;
        case 'talent':
            loadTalentZone(section);
            break;
        case 'busTracker':
            loadBusTracker(section);
            break;
        case 'campusMap':
            loadCampusMap(section);
            break;
        case 'complaints':
            loadComplaints(section);
            break;
    }
}
// Digital ID Management
function loadDigitalId(section) {
    // Get current user data
    const user = getCurrentUser();
    
    section.innerHTML = `
        <div class="section-header">
            <h2><i class="fas fa-id-card"></i> Digital ID Card</h2>
            <button class="btn-primary" onclick="createNewDigitalId()">
                <i class="fas fa-plus"></i> Create New ID
            </button>
        </div>
        
        <div class="center-content">
            <!-- Current Digital ID Box - Centered at Top -->
            <div class="card" style="max-width: 600px; margin-bottom: 24px;">
                <h3>Current Digital ID</h3>
                <div class="id-card-professional">
                    <div class="id-card-header-professional">
                        <div class="logo-placeholder">
                            <i class="fas fa-graduation-cap"></i>
                        </div>
                        <h3>COLLEGE MANAGEMENT SYSTEM</h3>
                        <p>Official Student Identification</p>
                    </div>
                    <div class="id-card-body-professional">
                        <div class="photo-section">
                            <img src="https://via.placeholder.com/150" alt="Student Photo" class="student-photo-professional">
                            <div class="photo-overlay">
                                <i class="fas fa-camera"></i>
                            </div>
                        </div>
                        <div class="details-section">
                            <div class="detail-row">
                                <span class="detail-label">Name:</span>
                                <span class="detail-value" id="idName">${user.name || 'John Doe'}</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Student ID:</span>
                                <span class="detail-value" id="studentId">${user.id || 'STU2025001'}</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Department:</span>
                                <span class="detail-value" id="department">Computer Science</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Year:</span>
                                <span class="detail-value" id="year">3rd Year</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Blood Group:</span>
                                <span class="detail-value" id="bloodGroup">O+</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Issue Date:</span>
                                <span class="detail-value">${new Date().toLocaleDateString()}</span>
                            </div>
                        </div>
                    </div>
                    <div class="id-card-footer">
                        <div class="qr-section">
                            <div class="qr-container" id="qrCode">
                                <canvas id="qrCanvas"></canvas>
                                <p class="qr-label">SCAN FOR ATTENDANCE</p>
                            </div>
                        </div>
                        <div class="signature-section">
                            <p class="signature-label">Authorized Signature</p>
                            <div class="signature-line"></div>
                        </div>
                    </div>
                </div>
            </div>                    
                    <div class="card">
                        <h3>ID Management</h3>
                        <div class="action-buttons-professional">
                            <button class="btn-primary" onclick="downloadID()">
                                <i class="fas fa-download"></i> Download ID
                            </button>
                            <button class="btn-secondary" onclick="editDigitalId()">
                                <i class="fas fa-edit"></i> Edit ID
                            </button>
                            <button class="btn-danger" onclick="deleteDigitalId()">
                                <i class="fas fa-trash"></i> Delete ID
                            </button>
                        </div>
                    </div>
                </div>
                
                <div class="col-6">
                    <div class="card" id="digitalIdForm" style="display: none;">
                        <h3 id="formTitle">Create/Edit Digital ID</h3>
                        <div class="form-group">
                            <label for="studentName">Full Name *</label>
                            <input type="text" id="studentName" placeholder="Enter full name">
                        </div>
                        <div class="form-group">
                            <label for="studentIdInput">Student ID *</label>
                            <input type="text" id="studentIdInput" placeholder="Enter student ID">
                        </div>
                        <div class="form-group">
                            <label for="departmentInput">Department *</label>
                            <input type="text" id="departmentInput" placeholder="Enter department">
                        </div>
                        <div class="form-group">
                            <label for="yearInput">Year</label>
                            <select id="yearInput">
                                <option value="1st Year">1st Year</option>
                                <option value="2nd Year">2nd Year</option>
                                <option value="3rd Year" selected>3rd Year</option>
                                <option value="4th Year">4th Year</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="bloodGroupInput">Blood Group</label>
                            <select id="bloodGroupInput">
                                <option value="A+">A+</option>
                                <option value="A-">A-</option>
                                <option value="B+">B+</option>
                                <option value="B-">B-</option>
                                <option value="O+" selected>O+</option>
                                <option value="O-">O-</option>
                                <option value="AB+">AB+</option>
                                <option value="AB-">AB-</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="photoInput">Photo</label>
                            <input type="file" id="photoInput" accept="image/*">
                        </div>
                        <div class="form-actions">
                            <button class="btn-primary" onclick="saveDigitalId()">
                                <i class="fas fa-save"></i> Save ID
                            </button>
                            <button class="btn-secondary" onclick="cancelEdit()">
                                <i class="fas fa-times"></i> Cancel
                            </button>
                        </div>
                    </div>
                    
                    <div class="card">
                        <h3>About Digital ID</h3>
                        <div class="info-section">
                            <p>Your digital ID card is an official college identification document that provides access to various campus services.</p>
                            <div class="features-list">
                                <div class="feature-item">
                                    <i class="fas fa-check-circle"></i>
                                    <span>Attendance tracking via QR code</span>
                                </div>
                                <div class="feature-item">
                                    <i class="fas fa-check-circle"></i>
                                    <span>Library access and services</span>
                                </div>
                                <div class="feature-item">
                                    <i class="fas fa-check-circle"></i>
                                    <span>Hostel and facility access</span>
                                </div>
                                <div class="feature-item">
                                    <i class="fas fa-check-circle"></i>
                                    <span>Event participation</span>
                                </div>
                            </div>
                            <div class="security-note">
                                <i class="fas fa-shield-alt"></i>
                                <strong>Security Note:</strong> Keep your digital ID secure and report lost IDs immediately.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;    
    // Generate QR code
    generateQRCode();
}// Helper function to get current user
function getCurrentUser() {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
        try {
            return JSON.parse(storedUser);
        } catch (e) {
            console.error('Error parsing user data:', e);
        }
    }
    // Default user if none found
    return {
        id: 'STU2025001',
        name: 'John Doe',
        email: 'john.doe@example.com',
        role: 'student'
    };
}

// CRUD Operations for Digital ID
function createNewDigitalId() {
    // Show the form for creating a new ID
    document.getElementById('formTitle').textContent = 'Create New Digital ID';
    document.getElementById('digitalIdForm').style.display = 'block';
    
    // Clear form fields
    document.getElementById('studentName').value = '';
    document.getElementById('studentIdInput').value = '';
    document.getElementById('departmentInput').value = '';
    document.getElementById('yearInput').value = '3rd Year';
    document.getElementById('bloodGroupInput').value = 'O+';
    document.getElementById('photoInput').value = '';
    
    // Scroll to form
    document.getElementById('digitalIdForm').scrollIntoView({ behavior: 'smooth' });
}

function editDigitalId() {
    // Show the form for editing the current ID
    document.getElementById('formTitle').textContent = 'Edit Digital ID';
    document.getElementById('digitalIdForm').style.display = 'block';
    
    // Populate form with current data
    document.getElementById('studentName').value = document.getElementById('idName').textContent;
    document.getElementById('studentIdInput').value = document.getElementById('studentId').textContent;
    document.getElementById('departmentInput').value = document.getElementById('department').textContent;
    document.getElementById('yearInput').value = document.getElementById('year').textContent;
    document.getElementById('bloodGroupInput').value = document.getElementById('bloodGroup').textContent;
    
    // Scroll to form
    document.getElementById('digitalIdForm').scrollIntoView({ behavior: 'smooth' });
}

function saveDigitalId() {
    // Get form values
    const name = document.getElementById('studentName').value;
    const id = document.getElementById('studentIdInput').value;
    const department = document.getElementById('departmentInput').value;
    const year = document.getElementById('yearInput').value;
    const bloodGroup = document.getElementById('bloodGroupInput').value;
    
    // Validation
    if (!name || !id || !department) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Update the displayed ID card
    document.getElementById('idName').textContent = name;
    document.getElementById('studentId').textContent = id;
    document.getElementById('department').textContent = department;
    document.getElementById('year').textContent = year;
    document.getElementById('bloodGroup').textContent = bloodGroup;
    
    // If a photo was selected, update it
    const photoInput = document.getElementById('photoInput');
    if (photoInput.files && photoInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.querySelector('.student-photo').src = e.target.result;
        };
        reader.readAsDataURL(photoInput.files[0]);
    }
    
    // Hide the form
    document.getElementById('digitalIdForm').style.display = 'none';
    
    // Regenerate QR code with new ID
    generateQRCode();
    
    // Show success message
    alert('Digital ID saved successfully!');
}

function cancelEdit() {
    // Hide the form
    document.getElementById('digitalIdForm').style.display = 'none';
}

function deleteDigitalId() {
    if (confirm('Are you sure you want to delete this Digital ID? This action cannot be undone.')) {
        // Reset to default values
        document.getElementById('idName').textContent = 'John Doe';
        document.getElementById('studentId').textContent = 'STU2025001';
        document.getElementById('department').textContent = 'Computer Science';
        document.getElementById('year').textContent = '3rd Year';
        document.getElementById('bloodGroup').textContent = 'O+';
        document.querySelector('.student-photo').src = 'https://via.placeholder.com/120';
        
        // Regenerate QR code
        generateQRCode();
        
        // Show success message
        alert('Digital ID deleted successfully!');
    }
}

// Assignment Manager
function loadAssignments(section) {
    section.innerHTML = `
        <h2><i class="fas fa-tasks"></i> Assignment Manager</h2>
        
        <div class="card">
            <h3>Pending Assignments</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Subject</th>
                        <th>Title</th>
                        <th>Deadline</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Data Structures</td>
                        <td>Binary Tree Implementation</td>
                        <td>Dec 10, 2025</td>
                        <td><span class="badge badge-warning">Pending</span></td>
                        <td>
                            <button class="btn-primary" onclick="uploadAssignment('DS001')">Upload</button>
                        </td>
                    </tr>
                    <tr>
                        <td>Web Development</td>
                        <td>Responsive Website</td>
                        <td>Dec 8, 2025</td>
                        <td><span class="badge badge-danger">Due Soon</span></td>
                        <td>
                            <button class="btn-primary" onclick="uploadAssignment('WD001')">Upload</button>
                        </td>
                    </tr>
                    <tr>
                        <td>Database Systems</td>
                        <td>ER Diagram Assignment</td>
                        <td>Dec 5, 2025</td>
                        <td><span class="badge badge-success">Submitted</span></td>
                        <td>
                            <button class="btn-secondary" disabled>Submitted</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        
        <div class="card">
            <h3>Upload Assignment</h3>
            <div class="form-group">
                <label>Select Assignment</label>
                <select id="assignmentSelect">
                    <option>Data Structures - Binary Tree</option>
                    <option>Web Development - Responsive Website</option>
                </select>
            </div>
            <div class="form-group">
                <label>Upload File</label>
                <input type="file" id="assignmentFile">
            </div>
            <div class="form-group">
                <label>Comments (Optional)</label>
                <textarea rows="3" placeholder="Add any comments..."></textarea>
            </div>
            <button class="btn-primary" onclick="submitAssignment()">
                <i class="fas fa-upload"></i> Submit Assignment
            </button>
        </div>
    `;
}

function uploadAssignment(assignmentId) {
    document.getElementById('assignmentSelect').value = assignmentId;
    window.scrollTo({ top: document.querySelector('.card:last-child').offsetTop, behavior: 'smooth' });
}

function submitAssignment() {
    const file = document.getElementById('assignmentFile').files[0];
    const assignmentSelect = document.getElementById('assignmentSelect').value;
    
    // Validate file
    if (!file) {
        alert('Please select a file to upload');
        return;
    }
    
    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    if (!allowedTypes.includes(file.type)) {
        alert('Please upload a valid file (PDF, Word, or Text document)');
        return;
    }
    
    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
        alert('File size must be less than 10MB');
        return;
    }
    
    // Validate assignment selection
    if (!assignmentSelect) {
        alert('Please select an assignment');
        return;
    }
    
    alert('Assignment submitted successfully!');
}

// Fee Payment
function loadFeePayment(section) {
    section.innerHTML = `
        <h2><i class="fas fa-credit-card"></i> Fee Payment</h2>
        
        <div class="stats-grid">
            <div class="stat-card">
                <i class="fas fa-money-bill-wave"></i>
                <div>
                    <h3>$5,000</h3>
                    <p>Total Fees</p>
                </div>
            </div>
            <div class="stat-card">
                <i class="fas fa-check-circle" style="color: var(--success-color)"></i>
                <div>
                    <h3>$5,000</h3>
                    <p>Paid</p>
                </div>
            </div>
            <div class="stat-card">
                <i class="fas fa-exclamation-circle" style="color: var(--danger-color)"></i>
                <div>
                    <h3>$0</h3>
                    <p>Pending</p>
                </div>
            </div>
        </div>
        
        <div class="card">
            <h3>Payment History</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Description</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Receipt</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Nov 1, 2025</td>
                        <td>Semester Fee - Fall 2025</td>
                        <td>$2,500</td>
                        <td><span class="badge badge-success">Paid</span></td>
                        <td><button class="btn-secondary" onclick="downloadReceipt('REC001')">
                            <i class="fas fa-download"></i> Download
                        </button></td>
                    </tr>
                    <tr>
                        <td>Aug 1, 2025</td>
                        <td>Semester Fee - Summer 2025</td>
                        <td>$2,500</td>
                        <td><span class="badge badge-success">Paid</span></td>
                        <td><button class="btn-secondary" onclick="downloadReceipt('REC002')">
                            <i class="fas fa-download"></i> Download
                        </button></td>
                    </tr>
                </tbody>
            </table>
        </div>
        
        <div class="card">
            <h3>Make Payment</h3>
            <div class="form-group">
                <label>Payment Type</label>
                <select>
                    <option>Semester Fee</option>
                    <option>Hostel Fee</option>
                    <option>Library Fine</option>
                    <option>Other</option>
                </select>
            </div>
            <div class="form-group">
                <label>Amount</label>
                <input type="number" placeholder="Enter amount">
            </div>
            <div class="form-group">
                <label>Payment Method</label>
                <select>
                    <option>Credit Card</option>
                    <option>Debit Card</option>
                    <option>Net Banking</option>
                    <option>UPI</option>
                </select>
            </div>
            <button class="btn-primary" onclick="processPayment()">
                <i class="fas fa-credit-card"></i> Pay Now
            </button>
        </div>
    `;
}

function downloadReceipt(receiptId) {
    alert(`Downloading receipt ${receiptId}...`);
}

function processPayment() {
    const paymentType = document.querySelector('#feePaymentSection select:nth-of-type(1)').value;
    const amount = document.querySelector('#feePaymentSection input[type="number"]').value;
    const paymentMethod = document.querySelector('#feePaymentSection select:nth-of-type(2)').value;
    
    // Validate amount
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
        alert('Please enter a valid amount');
        return;
    }
    
    // Validate payment type
    if (!paymentType) {
        alert('Please select a payment type');
        return;
    }
    
    // Validate payment method
    if (!paymentMethod) {
        alert('Please select a payment method');
        return;
    }
    
    alert('Payment processed successfully! Receipt has been generated.');
}

// Exams & Results
function loadExams(section) {
    section.innerHTML = `
        <h2><i class="fas fa-file-alt"></i> Exams & Results</h2>
        
        <div class="card">
            <h3>Upcoming Exams</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Subject</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Room</th>
                        <th>Type</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Data Structures</td>
                        <td>Dec 15, 2025</td>
                        <td>10:00 AM</td>
                        <td>Room 201</td>
                        <td><span class="badge badge-warning">Mid-term</span></td>
                    </tr>
                    <tr>
                        <td>Web Development</td>
                        <td>Dec 17, 2025</td>
                        <td>2:00 PM</td>
                        <td>Room 305</td>
                        <td><span class="badge badge-warning">Mid-term</span></td>
                    </tr>
                </tbody>
            </table>
        </div>
        
        <div class="card">
            <h3>Recent Results</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Subject</th>
                        <th>Exam Type</th>
                        <th>Marks Obtained</th>
                        <th>Total Marks</th>
                        <th>Grade</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Database Systems</td>
                        <td>Mid-term</td>
                        <td>85</td>
                        <td>100</td>
                        <td><span class="badge badge-success">A</span></td>
                    </tr>
                    <tr>
                        <td>Operating Systems</td>
                        <td>Mid-term</td>
                        <td>78</td>
                        <td>100</td>
                        <td><span class="badge badge-success">B+</span></td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

// E-Library
function loadLibrary(section) {
    section.innerHTML = `
        <h2><i class="fas fa-book"></i> E-Library</h2>
        
        <div class="card">
            <div class="form-group">
                <input type="text" placeholder="Search books, journals, PDFs..." onkeyup="searchLibrary(this.value)">
            </div>
            
            <div class="library-categories">
                <button class="btn-secondary" onclick="filterLibrary('all')">All</button>
                <button class="btn-secondary" onclick="filterLibrary('ebooks')">E-Books</button>
                <button class="btn-secondary" onclick="filterLibrary('journals')">Journals</button>
                <button class="btn-secondary" onclick="filterLibrary('pdfs')">PDFs</button>
            </div>
        </div>
        
        <div class="card">
            <h3>Available Resources</h3>
            <div id="libraryResults">
                <div class="library-item">
                    <h4>Introduction to Algorithms</h4>
                    <p>By Thomas H. Cormen</p>
                    <span class="badge badge-success">E-Book</span>
                    <button class="btn-primary" onclick="readBook('algo101')">
                        <i class="fas fa-book-open"></i> Read
                    </button>
                </div>
                <div class="library-item">
                    <h4>Database Management Systems</h4>
                    <p>By Raghu Ramakrishnan</p>
                    <span class="badge badge-success">PDF</span>
                    <button class="btn-primary" onclick="readBook('dbms101')">
                        <i class="fas fa-file-pdf"></i> Download
                    </button>
                </div>
            </div>
        </div>
    `;
}

function searchLibrary(query) {
    console.log('Searching library for:', query);
}

function filterLibrary(category) {
    console.log('Filtering library by:', category);
}

function readBook(bookId) {
    alert('Opening book: ' + bookId);
}

// Continue with other module functions...
function loadScholarships(section) {
    section.innerHTML = `
        <div class="section-header">
            <h2><i class="fas fa-award"></i> Scholarship Management</h2>
            <button class="btn-primary" onclick="createNewScholarship()">
                <i class="fas fa-plus"></i> Add New Scholarship
            </button>
        </div>
        
        <div class="card">
            <h3>AI Scholarship Finder</h3>
            <p>Get personalized scholarship recommendations based on your profile</p>
            <button class="btn-primary" onclick="findScholarships()">
                <i class="fas fa-search"></i> Find Scholarships for Me
            </button>
        </div>
        
        <div class="card">
            <h3>Available Scholarships</h3>
            <div class="scholarship-list">
                <div class="scholarship-item card">
                    <h4>Merit Scholarship 2025</h4>
                    <p><strong>Amount:</strong> $2,000</p>
                    <p><strong>Eligibility:</strong> CGPA > 8.5</p>
                    <p><strong>Deadline:</strong> Dec 20, 2025</p>
                    <div class="scholarship-actions">
                        <button class="btn-primary" onclick="applyScholarship('SCH001')">Apply Now</button>
                        <button class="btn-secondary" onclick="editScholarship('SCH001')">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="btn-danger" onclick="deleteScholarship('SCH001')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
                
                <div class="scholarship-item card">
                    <h4>Need-Based Financial Aid</h4>
                    <p><strong>Amount:</strong> Up to $5,000</p>
                    <p><strong>Eligibility:</strong> Family income < $50,000</p>
                    <p><strong>Deadline:</strong> Jan 15, 2026</p>
                    <div class="scholarship-actions">
                        <button class="btn-primary" onclick="applyScholarship('SCH002')">Apply Now</button>
                        <button class="btn-secondary" onclick="editScholarship('SCH002')">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="btn-danger" onclick="deleteScholarship('SCH002')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
                
                <div class="scholarship-item card">
                    <h4>STEM Excellence Award</h4>
                    <p><strong>Amount:</strong> $3,500</p>
                    <p><strong>Eligibility:</strong> Major in STEM field</p>
                    <p><strong>Deadline:</strong> Feb 10, 2026</p>
                    <div class="scholarship-actions">
                        <button class="btn-primary" onclick="applyScholarship('SCH003')">Apply Now</button>
                        <button class="btn-secondary" onclick="editScholarship('SCH003')">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="btn-danger" onclick="deleteScholarship('SCH003')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
                
                <div class="scholarship-item card">
                    <h4>Leadership Development Grant</h4>
                    <p><strong>Amount:</strong> $1,500</p>
                    <p><strong>Eligibility:</strong> Active in student organizations</p>
                    <p><strong>Deadline:</strong> Mar 5, 2026</p>
                    <div class="scholarship-actions">
                        <button class="btn-primary" onclick="applyScholarship('SCH004')">Apply Now</button>
                        <button class="btn-secondary" onclick="editScholarship('SCH004')">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="btn-danger" onclick="deleteScholarship('SCH004')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="card" id="scholarshipForm" style="display: none;">
            <h3 id="formTitle">Add/Edit Scholarship</h3>
            <div class="form-group">
                <label for="scholarshipName">Scholarship Name *</label>
                <input type="text" id="scholarshipName" placeholder="Enter scholarship name">
            </div>
            <div class="form-group">
                <label for="scholarshipAmount">Amount *</label>
                <input type="text" id="scholarshipAmount" placeholder="Enter amount (e.g., $2,000 or Up to $5,000)">
            </div>
            <div class="form-group">
                <label for="scholarshipEligibility">Eligibility Criteria *</label>
                <textarea id="scholarshipEligibility" rows="3" placeholder="Enter eligibility criteria"></textarea>
            </div>
            <div class="form-group">
                <label for="scholarshipDeadline">Deadline *</label>
                <input type="date" id="scholarshipDeadline">
            </div>
            <div class="form-actions">
                <button class="btn-primary" onclick="saveScholarship()">
                    <i class="fas fa-save"></i> Save Scholarship
                </button>
                <button class="btn-secondary" onclick="cancelScholarshipEdit()">
                    <i class="fas fa-times"></i> Cancel
                </button>
            </div>
        </div>
    `;
}
function findScholarships() {
    alert('AI is analyzing your profile... Found 3 matching scholarships!');
}

function applyScholarship(id) {
    // In a real implementation, this would open a scholarship application form
    // with validation for required fields
    alert('Application form for ' + id + ' will open\n\nForm will include:\n- Personal information\n- Academic records\n- Financial details\n- Essay submission\n- Reference letters');
}

// CRUD Functions for Scholarships
function createNewScholarship() {
    // Show the form for creating a new scholarship
    document.getElementById('formTitle').textContent = 'Add New Scholarship';
    document.getElementById('scholarshipForm').style.display = 'block';
    
    // Clear form fields
    document.getElementById('scholarshipName').value = '';
    document.getElementById('scholarshipAmount').value = '';
    document.getElementById('scholarshipEligibility').value = '';
    document.getElementById('scholarshipDeadline').value = '';
    
    // Scroll to form
    document.getElementById('scholarshipForm').scrollIntoView({ behavior: 'smooth' });
}

function editScholarship(id) {
    // Show the form for editing a scholarship
    document.getElementById('formTitle').textContent = 'Edit Scholarship';
    document.getElementById('scholarshipForm').style.display = 'block';
    
    // In a real implementation, populate form with scholarship data based on ID
    // For demo, we'll just clear the form
    document.getElementById('scholarshipName').value = '';
    document.getElementById('scholarshipAmount').value = '';
    document.getElementById('scholarshipEligibility').value = '';
    document.getElementById('scholarshipDeadline').value = '';
    
    // Scroll to form
    document.getElementById('scholarshipForm').scrollIntoView({ behavior: 'smooth' });
}

function saveScholarship() {
    // Get form values
    const name = document.getElementById('scholarshipName').value;
    const amount = document.getElementById('scholarshipAmount').value;
    const eligibility = document.getElementById('scholarshipEligibility').value;
    const deadline = document.getElementById('scholarshipDeadline').value;
    
    // Validation
    if (!name || !amount || !eligibility || !deadline) {
        alert('Please fill in all required fields');
        return;
    }
    
    // In a real implementation, save the scholarship data
    // For demo, just show success message
    alert('Scholarship saved successfully!');
    
    // Hide the form
    document.getElementById('scholarshipForm').style.display = 'none';
}

function cancelScholarshipEdit() {
    // Hide the form
    document.getElementById('scholarshipForm').style.display = 'none';
}

function deleteScholarship(id) {
    if (confirm('Are you sure you want to delete this scholarship?')) {
        // In a real implementation, delete the scholarship data
        // For demo, just show success message
        alert('Scholarship deleted successfully!');
    }
}
// Internship Portal
function loadInternships(section) {
    section.innerHTML = `
        <h2><i class="fas fa-briefcase"></i> Internship & Job Portal</h2>
        
        <div class="card">
            <div class="form-group">
                <input type="text" placeholder="Search internships, jobs..." onkeyup="searchJobs(this.value)">
            </div>
            <div class="form-group">
                <label>
                    <input type="checkbox" onchange="toggleAlerts(this.checked)">
                    Enable job alerts via email
                </label>
            </div>
        </div>
        
        <div class="card">
            <h3>Featured Opportunities</h3>
            <div class="job-list">
                <div class="job-item card">
                    <h4>Software Engineer Intern</h4>
                    <p><strong>Company:</strong> Tech Corp</p>
                    <p><strong>Location:</strong> Remote</p>
                    <p><strong>Duration:</strong> 6 months</p>
                    <p><strong>Stipend:</strong> $1,000/month</p>
                    <button class="btn-primary" onclick="applyJob('JOB001')">Apply</button>
                </div>
            </div>
        </div>
    `;
}

function searchJobs(query) {
    console.log('Searching jobs:', query);
}

function toggleAlerts(enabled) {
    alert(enabled ? 'Job alerts enabled' : 'Job alerts disabled');
}

function applyJob(id) {
    // In a real implementation, this would open a job application form
    // with validation for resume, cover letter, and other required documents
    alert('Application form for ' + id + '\n\nForm will include:\n- Personal information\n- Educational background\n- Work experience\n- Skills assessment\n- Document uploads');
}

// Forum
function loadForum(section) {
    section.innerHTML = `
        <h2><i class="fas fa-comments"></i> Academic Forum</h2>
        
        <div class="card">
            <button class="btn-primary" onclick="createThread()">
                <i class="fas fa-plus"></i> Create New Thread
            </button>
        </div>
        
        <div class="card">
            <h3>Recent Discussions</h3>
            <div class="forum-threads">
                <div class="thread-item">
                    <h4>How to prepare for Data Structures exam?</h4>
                    <p>Started by Alice • 12 replies • Last activity: 2 hours ago</p>
                    <button class="btn-secondary" onclick="viewThread('THR001')">View Discussion</button>
                </div>
            </div>
        </div>
    `;
}

function createThread() {
    alert('Create thread form will open');
}

function viewThread(id) {
    alert('Opening thread ' + id);
}

// Hostel Management
function loadHostel(section) {
    section.innerHTML = `
        <h2><i class="fas fa-bed"></i> Hostel Management</h2>
        
        <div class="card">
            <h3>My Room Details</h3>
            <p><strong>Building:</strong> Block A</p>
            <p><strong>Room:</strong> 205</p>
            <p><strong>Roommates:</strong> 2</p>
        </div>
        
        <div class="card">
            <h3>Register Complaint</h3>
            <div class="form-group">
                <label>Complaint Type</label>
                <select>
                    <option>Maintenance</option>
                    <option>Cleanliness</option>
                    <option>Other</option>
                </select>
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea rows="4" placeholder="Describe your complaint..."></textarea>
            </div>
            <button class="btn-primary" onclick="submitHostelComplaint()">Submit Complaint</button>
        </div>
    `;
}

function submitHostelComplaint() {
    const complaintType = document.querySelector('#hostelSection select').value;
    const description = document.querySelector('#hostelSection textarea').value;
    
    // Validate complaint type
    if (!complaintType) {
        alert('Please select a complaint type');
        return;
    }
    
    // Validate description
    if (!description || description.trim().length < 10) {
        alert('Please enter a detailed description (minimum 10 characters)');
        return;
    }
    
    alert('Hostel complaint submitted successfully');
}

// Canteen
function loadCanteen(section) {
    section.innerHTML = `
        <h2><i class="fas fa-utensils"></i> Canteen Ordering</h2>
        
        <div class="card">
            <h3>Today's Menu</h3>
            <div class="menu-items">
                <div class="menu-item card">
                    <h4>Vegetable Sandwich</h4>
                    <p>$3.50</p>
                    <button class="btn-primary" onclick="addToCart('ITEM001')">Add to Cart</button>
                </div>
                <div class="menu-item card">
                    <h4>Chicken Burger</h4>
                    <p>$5.00</p>
                    <button class="btn-primary" onclick="addToCart('ITEM002')">Add to Cart</button>
                </div>
            </div>
        </div>
        
        <div class="card">
            <h3>My Cart</h3>
            <div id="cartItems">Empty cart</div>
            <button class="btn-primary" onclick="placeOrder()">Place Order</button>
        </div>
    `;
}

let cart = [];

function addToCart(itemId) {
    cart.push(itemId);
    alert('Item added to cart');
}

function placeOrder() {
    if (cart.length === 0) {
        alert('Cart is empty');
        return;
    }
    alert('Order placed! You will be notified when ready.');
    cart = [];
}

function clearCart() {
    cart = [];
    alert('Cart cleared');
}
// Canteen helper functions
function filterMenu(category) {
    // In a real implementation, this would filter menu items by category
    alert('Filtering menu by: ' + category);
}

function increaseQty(itemId) {
    // In a real implementation, this would increase item quantity
    const qtyElement = event.target.closest('.quantity-control').querySelector('.qty-value');
    let qty = parseInt(qtyElement.textContent);
    qtyElement.textContent = ++qty;
}

function decreaseQty(itemId) {
    // In a real implementation, this would decrease item quantity
    const qtyElement = event.target.closest('.quantity-control').querySelector('.qty-value');
    let qty = parseInt(qtyElement.textContent);
    if (qty > 1) {
        qtyElement.textContent = --qty;
    }
}
// Clubs
function loadClubs(section) {
    section.innerHTML = `
        <h2><i class="fas fa-users"></i> Club Management</h2>
        
        <div class="card">
            <h3>My Clubs</h3>
            <p>Coding Club, Music Club</p>
        </div>
        
        <div class="card">
            <h3>All Clubs</h3>
            <div class="clubs-list">
                <div class="club-item card">
                    <h4>Robotics Club</h4>
                    <p>Members: 45</p>
                    <button class="btn-primary" onclick="joinClub('CLU001')">Join Club</button>
                </div>
            </div>
        </div>
    `;
}

function joinClub(id) {
    alert('Joined club ' + id);
}

// Talent Zone
function loadTalentZone(section) {
    section.innerHTML = `
        <h2><i class="fas fa-video"></i> Talent Zone</h2>
        
        <div class="card">
            <button class="btn-primary" onclick="uploadVideo()">
                <i class="fas fa-upload"></i> Upload Your Talent Video
            </button>
        </div>
        
        <div class="card">
            <h3>Featured Talents</h3>
            <div class="video-grid">
                <div class="video-item card">
                    <div class="video-thumbnail" style="background: #ffffff; height: 150px; border-radius: 8px; border: 1px solid #e2e8f0;"></div>
                    <h4>Amazing Dance Performance</h4>
                    <p>by Sarah • 1.2k views</p>
                </div>
            </div>
        </div>
    `;
}

function uploadVideo() {
    alert('Upload video form will open');
}

// Bus Tracker
function loadBusTracker(section) {
    section.innerHTML = `
        <h2><i class="fas fa-bus"></i> Bus Tracker</h2>
        
        <div class="card">
            <h3><i class="fas fa-map-marker-alt"></i> Live Bus Locations</h3>
            <div id="busMap" style="height: 400px; border-radius: 12px; margin-bottom: 24px;"></div>
        </div>
        
        <div class="row">
            <div class="col-8">
                <div class="card">
                    <h3><i class="fas fa-route"></i> Bus Routes</h3>
                    <div class="route-info" style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--border-color);">
                        <div>
                            <h4>Bus 1 - Campus to City Center</h4>
                            <p>Route: Main Gate → Library → Hostel → City Center</p>
                        </div>
                        <div>
                            <span class="bus-status status-active" style="display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; background: var(--success-color); color: white;">Active</span>
                            <div class="eta" style="font-weight: 600; color: var(--primary-color);">ETA: 5 mins</div>
                        </div>
                    </div>
                    
                    <div class="route-info" style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--border-color);">
                        <div>
                            <h4>Bus 2 - Campus to Railway Station</h4>
                            <p>Route: Admin Block → Canteen → Hostel → Railway Station</p>
                        </div>
                        <div>
                            <span class="bus-status status-delayed" style="display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; background: var(--warning-color); color: white;">Delayed</span>
                            <div class="eta" style="font-weight: 600; color: var(--primary-color);">ETA: 15 mins</div>
                        </div>
                    </div>
                    
                    <div class="route-info" style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--border-color);">
                        <div>
                            <h4>Bus 3 - Campus Circular Route</h4>
                            <p>Route: All major campus buildings</p>
                        </div>
                        <div>
                            <span class="bus-status status-active" style="display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; background: var(--success-color); color: white;">Active</span>
                            <div class="eta" style="font-weight: 600; color: var(--primary-color);">ETA: 8 mins</div>
                        </div>
                    </div>
                    
                    <div class="route-info" style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0;">
                        <div>
                            <h4>Bus 4 - Campus to Shopping Mall</h4>
                            <p>Route: Main Gate → Library → Canteen → Shopping Mall</p>
                        </div>
                        <div>
                            <span class="bus-status status-active" style="display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; background: var(--success-color); color: white;">Active</span>
                            <div class="eta" style="font-weight: 600; color: var(--primary-color);">ETA: 12 mins</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="col-4">
                <div class="card">
                    <h3><i class="fas fa-info-circle"></i> Bus Information</h3>
                    <div class="info-section" style="margin-bottom: 20px;">
                        <h4>Operating Hours</h4>
                        <p>Monday - Friday: 7:00 AM - 9:00 PM</p>
                        <p>Saturday - Sunday: 8:00 AM - 6:00 PM</p>
                    </div>
                    
                    <div class="info-section" style="margin-bottom: 20px;">
                        <h4>Frequency</h4>
                        <p>Peak Hours (8:00-10:00 AM, 4:00-6:00 PM): Every 10 minutes</p>
                        <p>Off-Peak Hours: Every 20 minutes</p>
                    </div>
                    
                    <div class="info-section" style="margin-bottom: 20px;">
                        <h4>Contact</h4>
                        <p>Transport Office: +1 (555) 123-4567</p>
                        <p>Email: transport@college.edu</p>
                    </div>
                </div>
                
                <div class="card">
                    <h3><i class="fas fa-bell"></i> Notifications</h3>
                    <div class="info-section" style="margin-bottom: 20px;">
                        <p><i class="fas fa-exclamation-circle" style="color: var(--warning-color);"></i> Bus 2 delayed by 10 minutes due to traffic</p>
                        <p><i class="fas fa-check-circle" style="color: var(--success-color);"></i> All other buses running on schedule</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Initialize the map after the HTML is rendered
    setTimeout(initBusMap, 100);
}

// Initialize Bus Map
function initBusMap() {
    // Check if the map container exists
    const mapContainer = document.getElementById('busMap');
    if (!mapContainer) return;
    
    // Clear the container
    mapContainer.innerHTML = '';
    
    // Create the map
    const map = L.map('busMap').setView([51.505, -0.09], 13);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    
    // Sample bus locations (in a real application, these would come from an API)
    const busLocations = [
        { id: 1, name: 'Bus 1', lat: 51.505, lng: -0.09, route: 'Campus to City Center' },
        { id: 2, name: 'Bus 2', lat: 51.51, lng: -0.1, route: 'Campus to Railway Station' },
        { id: 3, name: 'Bus 3', lat: 51.515, lng: -0.07, route: 'Campus Circular Route' },
        { id: 4, name: 'Bus 4', lat: 51.52, lng: -0.08, route: 'Campus to Shopping Mall' }
    ];
    
    // Add bus markers to the map
    busLocations.forEach(bus => {
        const marker = L.marker([bus.lat, bus.lng]).addTo(map);
        marker.bindPopup(`<b>${bus.name}</b><br>${bus.route}<br><small>Next stop: 5 mins</small>`);
    });
    
    // Function to simulate moving buses (in a real app, this would come from live data)
    function updateBusPositions() {
        // This is just a simulation - in a real app, you would fetch updated positions from an API
        console.log('Updating bus positions...');
    }
    
    // Update bus positions every 30 seconds
    setInterval(updateBusPositions, 30000);
}

// Campus Map
function loadCampusMap(section) {
    section.innerHTML = `
        <h2><i class="fas fa-map-marked-alt"></i> Campus Map</h2>
        
        <div class="card">
            <h3><i class="fas fa-map-marked"></i> Interactive Campus Map</h3>
            <div id="campusMap" style="height: 500px; border-radius: 12px; margin-bottom: 24px;"></div>
        </div>
        
        <div class="row">
            <div class="col-8">
                <div class="card">
                    <h3><i class="fas fa-map-signs"></i> Campus Locations</h3>
                    <div class="location-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 15px; margin-top: 20px;">
                        <div class="location-item" style="padding: 15px; border: 1px solid var(--border-color); border-radius: 8px; transition: var(--transition);" onmouseover="highlightLocation('library')" onmouseout="resetHighlight()">
                            <h4><i class="fas fa-book"></i> Library</h4>
                            <p>Main academic library with study spaces and resources</p>
                        </div>
                        <div class="location-item" style="padding: 15px; border: 1px solid var(--border-color); border-radius: 8px; transition: var(--transition);" onmouseover="highlightLocation('cafeteria')" onmouseout="resetHighlight()">
                            <h4><i class="fas fa-utensils"></i> Cafeteria</h4>
                            <p>Main dining hall with various food options</p>
                        </div>
                        <div class="location-item" style="padding: 15px; border: 1px solid var(--border-color); border-radius: 8px; transition: var(--transition);" onmouseover="highlightLocation('admin')" onmouseout="resetHighlight()">
                            <h4><i class="fas fa-building"></i> Admin Block</h4>
                            <p>Administrative offices and student services</p>
                        </div>
                        <div class="location-item" style="padding: 15px; border: 1px solid var(--border-color); border-radius: 8px; transition: var(--transition);" onmouseover="highlightLocation('hostel')" onmouseout="resetHighlight()">
                            <h4><i class="fas fa-bed"></i> Hostel</h4>
                            <p>Student accommodation facilities</p>
                        </div>
                        <div class="location-item" style="padding: 15px; border: 1px solid var(--border-color); border-radius: 8px; transition: var(--transition);" onmouseover="highlightLocation('sports')" onmouseout="resetHighlight()">
                            <h4><i class="fas fa-futbol"></i> Sports Complex</h4>
                            <p>Gymnasium, courts, and athletic facilities</p>
                        </div>
                        <div class="location-item" style="padding: 15px; border: 1px solid var(--border-color); border-radius: 8px; transition: var(--transition);" onmouseover="highlightLocation('auditorium')" onmouseout="resetHighlight()">
                            <h4><i class="fas fa-microphone"></i> Auditorium</h4>
                            <p>Events, lectures, and performances venue</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="col-4">
                <div class="card">
                    <h3><i class="fas fa-directions"></i> Quick Navigation</h3>
                    <div class="location-buttons" style="display: flex; flex-direction: column; gap: 10px; margin-top: 20px;">
                        <button class="btn-secondary" onclick="navigateTo('library')" style="padding: 12px; text-align: left;">
                            <i class="fas fa-book"></i> Library
                        </button>
                        <button class="btn-secondary" onclick="navigateTo('cafeteria')" style="padding: 12px; text-align: left;">
                            <i class="fas fa-utensils"></i> Cafeteria
                        </button>
                        <button class="btn-secondary" onclick="navigateTo('admin')" style="padding: 12px; text-align: left;">
                            <i class="fas fa-building"></i> Admin Block
                        </button>
                        <button class="btn-secondary" onclick="navigateTo('hostel')" style="padding: 12px; text-align: left;">
                            <i class="fas fa-bed"></i> Hostel
                        </button>
                        <button class="btn-secondary" onclick="navigateTo('sports')" style="padding: 12px; text-align: left;">
                            <i class="fas fa-futbol"></i> Sports Complex
                        </button>
                        <button class="btn-secondary" onclick="navigateTo('auditorium')" style="padding: 12px; text-align: left;">
                            <i class="fas fa-microphone"></i> Auditorium
                        </button>
                    </div>
                </div>
                
                <div class="card">
                    <h3><i class="fas fa-info-circle"></i> Map Legend</h3>
                    <div class="legend-item" style="display: flex; align-items: center; margin: 10px 0;">
                        <div style="width: 20px; height: 20px; background: var(--primary-color); border-radius: 50%; margin-right: 10px;"></div>
                        <span>Academic Buildings</span>
                    </div>
                    <div class="legend-item" style="display: flex; align-items: center; margin: 10px 0;">
                        <div style="width: 20px; height: 20px; background: var(--secondary-color); border-radius: 50%; margin-right: 10px;"></div>
                        <span>Residential Areas</span>
                    </div>
                    <div class="legend-item" style="display: flex; align-items: center; margin: 10px 0;">
                        <div style="width: 20px; height: 20px; background: var(--success-color); border-radius: 50%; margin-right: 10px;"></div>
                        <span>Dining Facilities</span>
                    </div>
                    <div class="legend-item" style="display: flex; align-items: center; margin: 10px 0;">
                        <div style="width: 20px; height: 20px; background: var(--warning-color); border-radius: 50%; margin-right: 10px;"></div>
                        <span>Recreational Areas</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Initialize the map after the HTML is rendered
    setTimeout(initCampusMap, 100);
}

// Initialize Campus Map
function initCampusMap() {
    // Check if the map container exists
    const mapContainer = document.getElementById('campusMap');
    if (!mapContainer) return;
    
    // Clear the container
    mapContainer.innerHTML = '';
    
    // Create the map centered on a default location
    const map = L.map('campusMap').setView([51.505, -0.09], 15);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    
    // Sample campus locations
    const campusLocations = [
        { 
            id: 'library', 
            name: 'Central Library', 
            lat: 51.505, 
            lng: -0.09, 
            iconColor: 'blue',
            description: 'Main academic library with study spaces and resources'
        },
        { 
            id: 'cafeteria', 
            name: 'Student Cafeteria', 
            lat: 51.51, 
            lng: -0.1, 
            iconColor: 'green',
            description: 'Main dining hall with various food options'
        },
        { 
            id: 'admin', 
            name: 'Administration Block', 
            lat: 51.515, 
            lng: -0.07, 
            iconColor: 'red',
            description: 'Administrative offices and student services'
        },
        { 
            id: 'hostel', 
            name: 'Student Hostel', 
            lat: 51.52, 
            lng: -0.08, 
            iconColor: 'orange',
            description: 'Student accommodation facilities'
        },
        { 
            id: 'sports', 
            name: 'Sports Complex', 
            lat: 51.50, 
            lng: -0.11, 
            iconColor: 'purple',
            description: 'Gymnasium, courts, and athletic facilities'
        },
        { 
            id: 'auditorium', 
            name: 'Main Auditorium', 
            lat: 51.49, 
            lng: -0.08, 
            iconColor: 'cadetblue',
            description: 'Events, lectures, and performances venue'
        }
    ];
    
    // Add markers to the map
    campusLocations.forEach(location => {
        const marker = L.marker([location.lat, location.lng]).addTo(map);
        marker.bindPopup(`<b>${location.name}</b><br>${location.description}`);
        
        // Store reference to marker for highlighting
        location.marker = marker;
    });
    
    // Store locations globally for highlighting
    window.campusLocations = campusLocations;
}

// Highlight a location on the map
function highlightLocation(locationId) {
    if (window.campusLocations) {
        const location = window.campusLocations.find(loc => loc.id === locationId);
        if (location && location.marker) {
            location.marker.openPopup();
        }
    }
}

// Reset map highlights
function resetHighlight() {
    // In a real implementation, you might close popups or reset styles
    // For now, we'll just leave the popups as they are
}

function navigateTo(location) {
    alert('Navigating to ' + location);
}

// Complaints
function loadComplaints(section) {
    section.innerHTML = `
        <h2><i class="fas fa-flag"></i> Complaints & Grievances</h2>
        
        <div class="card">
            <h3>File New Complaint (Private)</h3>
            <div class="form-group">
                <label>Category</label>
                <select>
                    <option>Academic</option>
                    <option>Harassment</option>
                    <option>Facility</option>
                    <option>Other</option>
                </select>
            </div>
            <div class="form-group">
                <label>Subject</label>
                <input type="text" placeholder="Brief subject">
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea rows="4" placeholder="Detailed description..."></textarea>
            </div>
            <div class="form-group">
                <label>
                    <input type="checkbox" checked>
                    Keep this complaint anonymous
                </label>
            </div>
            <button class="btn-primary" onclick="submitComplaint()">Submit Complaint</button>
        </div>
        
        <div class="card">
            <h3>My Complaints</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Subject</th>
                        <th>Date</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>CMP001</td>
                        <td>WiFi connectivity issue</td>
                        <td>Nov 28, 2025</td>
                        <td><span class="badge badge-warning">In Progress</span></td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

function submitComplaint() {
    const category = document.querySelector('#complaintsSection select').value;
    const subject = document.querySelector('#complaintsSection input[type="text"]').value;
    const description = document.querySelector('#complaintsSection textarea').value;
    const isAnonymous = document.querySelector('#complaintsSection input[type="checkbox"]').checked;
    
    // Validate category
    if (!category) {
        alert('Please select a category');
        return;
    }
    
    // Validate subject
    if (!subject || subject.trim().length < 5) {
        alert('Please enter a subject (minimum 5 characters)');
        return;
    }
    
    // Validate description
    if (!description || description.trim().length < 10) {
        alert('Please enter a detailed description (minimum 10 characters)');
        return;
    }
    
    alert('Complaint submitted successfully. You will be notified of updates.');
}

// Student Dashboard Loader
function loadStudentDashboard() {
    if (currentUser) {
        document.getElementById('userName').textContent = currentUser.name;
        document.getElementById('idName').textContent = currentUser.name;
        document.getElementById('studentId').textContent = currentUser.id;
        
        // Update other digital ID fields
        document.getElementById('department').textContent = 'Computer Science';
        document.getElementById('year').textContent = '3rd Year';
        document.getElementById('bloodGroup').textContent = 'O+';
        
        // Generate QR code with current user's ID
        setTimeout(generateQRCode, 100);
    }
}

// Faculty Dashboard
function loadFacultyDashboard() {
    const facultyDash = document.getElementById('facultyDashboard');
    facultyDash.innerHTML = `
        <nav class="navbar">
            <div class="nav-left">
                <i class="fas fa-chalkboard-teacher"></i>
                <h2>Faculty Portal</h2>
            </div>
            <div class="nav-right">
                <button onclick="toggleTheme()" class="theme-toggle">
                    <i class="fas fa-moon"></i>
                </button>
                <div class="user-profile">
                    <img src="https://via.placeholder.com/40" alt="Profile">
                    <span>${currentUser ? currentUser.name : 'Faculty'}</span>
                </div>
            </div>
        </nav>
        
        <div class="dashboard-layout">
            <aside class="sidebar">
                <div class="sidebar-menu">
                    <a href="faculty-dashboard.html" class="menu-item active">
                        <i class="fas fa-home"></i>
                        <span>Dashboard</span>
                    </a>
                    <a href="qr-attendance.html" class="menu-item">
                        <i class="fas fa-qrcode"></i>
                        <span>QR Attendance</span>
                    </a>
                    <a href="grading.html" class="menu-item">
                        <i class="fas fa-graduation-cap"></i>
                        <span>Grading</span>
                    </a>
                    <a href="announcements.html" class="menu-item">
                        <i class="fas fa-bullhorn"></i>
                        <span>Announcements</span>
                    </a>
                    <a href="analytics.html" class="menu-item">
                        <i class="fas fa-chart-bar"></i>
                        <span>Class Analytics</span>
                    </a>
                    <a href="content-upload.html" class="menu-item">
                        <i class="fas fa-upload"></i>
                        <span>Content Upload</span>
                    </a>
                    <a href="index.html" class="menu-item" onclick="logout()">
                        <i class="fas fa-sign-out-alt"></i>
                        <span>Logout</span>
                    </a>
                </div>
            </aside>
            
            <main class="main-content">
                <h2>Faculty Dashboard</h2>
                <p>Welcome to the Faculty Portal. Use the navigation menu to access different modules.</p>
                
                <div class="stats-grid">
                    <div class="stat-card">
                        <i class="fas fa-users"></i>
                        <div>
                            <h3>120</h3>
                            <p>Total Students</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <i class="fas fa-tasks"></i>
                        <div>
                            <h3>5</h3>
                            <p>Pending Assignments</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <i class="fas fa-chart-line"></i>
                        <div>
                            <h3>85%</h3>
                            <p>Avg. Class Performance</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <i class="fas fa-calendar"></i>
                        <div>
                            <h3>2</h3>
                            <p>Classes Today</p>
                        </div>
                    </div>
                </div>
                
                <div class="card">
                    <h3>Today's Schedule</h3>
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Time</th>
                                <th>Subject</th>
                                <th>Class</th>
                                <th>Room</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>9:00 AM</td>
                                <td>Data Structures</td>
                                <td>CSE-3A</td>
                                <td>Room 201</td>
                                <td><button class="btn-primary" onclick="startAttendance('DS301')">Start Class</button></td>
                            </tr>
                            <tr>
                                <td>11:00 AM</td>
                                <td>Algorithms</td>
                                <td>CSE-3B</td>
                                <td>Room 305</td>
                                <td><button class="btn-primary" onclick="startAttendance('AL301')">Start Class</button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    `;
}
// Admin Dashboard
function loadAdminDashboard() {
    const adminDash = document.getElementById('adminDashboard');
    adminDash.innerHTML = `
        <nav class="navbar">
            <div class="nav-left">
                <i class="fas fa-user-shield"></i>
                <h2>Admin Portal</h2>
            </div>
            <div class="nav-right">
                <button onclick="toggleTheme()" class="theme-toggle">
                    <i class="fas fa-moon"></i>
                </button>
                <div class="user-profile">
                    <img src="https://via.placeholder.com/40" alt="Profile">
                    <span>${currentUser ? currentUser.name : 'Admin'}</span>
                </div>
            </div>
        </nav>
        
        <div class="dashboard-layout">
            <aside class="sidebar">
                <div class="sidebar-menu">
                    <a href="admin-dashboard.html" class="menu-item active">
                        <i class="fas fa-home"></i>
                        <span>Dashboard</span>
                    </a>
                    <a href="user-management.html" class="menu-item">
                        <i class="fas fa-users-cog"></i>
                        <span>User Management</span>
                    </a>
                    <a href="role-management.html" class="menu-item">
                        <i class="fas fa-user-lock"></i>
                        <span>Role Management</span>
                    </a>
                    <a href="reports.html" class="menu-item">
                        <i class="fas fa-file-export"></i>
                        <span>Reports</span>
                    </a>
                    <a href="activity-logs.html" class="menu-item">
                        <i class="fas fa-history"></i>
                        <span>Activity Logs</span>
                    </a>
                    <a href="notice-board.html" class="menu-item">
                        <i class="fas fa-clipboard-list"></i>
                        <span>Notice Board</span>
                    </a>
                    <a href="events.html" class="menu-item">
                        <i class="fas fa-calendar-alt"></i>
                        <span>Events</span>
                    </a>
                    <a href="course-management.html" class="menu-item">
                        <i class="fas fa-book"></i>
                        <span>Course Management</span>
                    </a>
                    <a href="assignment-management.html" class="menu-item">
                        <i class="fas fa-tasks"></i>
                        <span>Assignment Management</span>
                    </a>
                    <a href="certificates.html" class="menu-item">
                        <i class="fas fa-certificate"></i>
                        <span>Certificates</span>
                    </a>
                    <a href="index.html" class="menu-item" onclick="logout()">
                        <i class="fas fa-sign-out-alt"></i>
                        <span>Logout</span>
                    </a>
                </div>
            </aside>
            
            <main class="main-content">
                <h2>Admin Dashboard</h2>
                <p>Welcome to the Admin Portal. Use the navigation menu to access different modules.</p>
                
                <div class="stats-grid">
                    <div class="stat-card">
                        <i class="fas fa-user-graduate"></i>
                        <div>
                            <h3>1,250</h3>
                            <p>Total Students</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <i class="fas fa-chalkboard-teacher"></i>
                        <div>
                            <h3>85</h3>
                            <p>Faculty Members</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <i class="fas fa-building"></i>
                        <div>
                            <h3>12</h3>
                            <p>Departments</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <i class="fas fa-exclamation-circle"></i>
                        <div>
                            <h3>8</h3>
                            <p>Pending Approvals</p>
                        </div>
                    </div>
                </div>
                
                <div class="card">
                    <h3>System Overview</h3>
                    <div class="stats-grid">
                        <div class="stat-card">
                            <i class="fas fa-user-check" style="color: var(--success-color)"></i>
                            <div>
                                <h3>1,180</h3>
                                <p>Active Users</p>
                            </div>
                        </div>
                        <div class="stat-card">
                            <i class="fas fa-user-clock" style="color: var(--warning-color)"></i>
                            <div>
                                <h3>15</h3>
                                <p>Pending Verifications</p>
                            </div>
                        </div>
                        <div class="stat-card">
                            <i class="fas fa-user-slash" style="color: var(--danger-color)"></i>
                            <div>
                                <h3>5</h3>
                                <p>Suspended Accounts</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="card">
                    <h3>Recent Activity</h3>
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Time</th>
                                <th>User</th>
                                <th>Action</th>
                                <th>Details</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>10:30 AM</td>
                                <td>John Doe (Student)</td>
                                <td>Fee Payment</td>
                                <td>$2,500 paid</td>
                            </tr>
                            <tr>
                                <td>10:15 AM</td>
                                <td>Dr. Smith (Faculty)</td>
                                <td>Content Upload</td>
                                <td>Lecture PDF uploaded</td>
                            </tr>
                            <tr>
                                <td>09:45 AM</td>
                                <td>Jane Wilson (Admin)</td>
                                <td>User Created</td>
                                <td>New student account created</td>
                            </tr>
                            <tr>
                                <td>09:20 AM</td>
                                <td>Robert Brown (Student)</td>
                                <td>Assignment Submission</td>
                                <td>Data Structures assignment</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    `;
}// Chatbot Functions
function initializeChatbot() {
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages) {
        chatMessages.innerHTML = `
            <div class="message bot">
                Hello! I'm your AI assistant. How can I help you today?
            </div>
        `;
    }
}

function toggleChatbot() {
    const chatbotBody = document.getElementById('chatbotBody');
    chatbotBody.classList.toggle('active');
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    const chatMessages = document.getElementById('chatMessages');
    
    // Add user message
    chatMessages.innerHTML += `
        <div class="message user">${message}</div>
    `;
    
    // Simulate bot response
    setTimeout(() => {
        const response = getBotResponse(message);
        chatMessages.innerHTML += `
            <div class="message bot">${response}</div>
        `;
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 500);
    
    input.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotResponse(message) {
    const lowerMsg = message.toLowerCase();
    
    if (lowerMsg.includes('assignment')) {
        return 'You can view and submit assignments in the Assignment Manager section.';
    } else if (lowerMsg.includes('fee') || lowerMsg.includes('payment')) {
        return 'Visit the Fee Payment section to view dues and make payments.';
    } else if (lowerMsg.includes('exam') || lowerMsg.includes('result')) {
        return 'Check the Exams & Results section for schedules and grades.';
    } else if (lowerMsg.includes('library') || lowerMsg.includes('book')) {
        return 'Access e-books, PDFs, and journals in the E-Library section.';
    } else {
        return 'I can help you with assignments, fees, exams, library, and more. What would you like to know?';
    }
}

// Enter key support for chat
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && document.activeElement.id === 'chatInput') {
        sendMessage();
    }
});

// Offline Mode Support
window.addEventListener('online', () => {
    console.log('Connection restored');
});

window.addEventListener('offline', () => {
    alert('You are offline. Some features may not be available.');
});

// Break Reminder (every 45 minutes)
let studyTime = 0;
setInterval(() => {
    studyTime++;
    if (studyTime >= 45) {
        alert('You\'ve been studying for 45 minutes. Time for a short break!');
        studyTime = 0;
    }
}, 60000); // Check every minute

console.log('College Management System Initialized');
