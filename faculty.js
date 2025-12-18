// Faculty Dashboard Functions

// Initialize faculty dashboard for standalone pages
function initializeFaculty() {
    // Set default theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
    
    // Set default language
    const savedLang = localStorage.getItem('language') || 'en';
    
    // Load faculty dashboard
    loadFacultyDashboard();
}

// Faculty data store
const facultyData = {
    classes: [
        { id: 'DS301', name: 'Data Structures', class: 'CSE-3A', room: 'Room 201', time: '9:00 AM' },
        { id: 'AL301', name: 'Algorithms', class: 'CSE-3B', room: 'Room 305', time: '11:00 AM' }
    ],
    students: [
        { id: 'STU2025001', name: 'John Doe', class: 'CSE-3A', attendance: [] },
        { id: 'STU2025002', name: 'Jane Smith', class: 'CSE-3A', attendance: [] },
        { id: 'STU2025003', name: 'Alice Johnson', class: 'CSE-3B', attendance: [] }
    ],
    assignments: [
        { id: 'ASG001', title: 'Binary Tree Implementation', class: 'CSE-3A', dueDate: '2025-12-10', submissions: [] },
        { id: 'ASG002', title: 'Database Design Project', class: 'CSE-3A', dueDate: '2025-12-05', submissions: [] }
    ]
};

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
                <div class="language-selector">
                    <select onchange="changeLanguage(this.value)">
                        <option value="en">English</option>
                        <option value="es">Español</option>
                        <option value="fr">Français</option>
                        <option value="hi">हिंदी</option>
                    </select>
                </div>
                <div class="user-profile" onclick="toggleProfileMenu()">
                    <img src="https://via.placeholder.com/40" alt="Profile">
                    <span id="facultyName">${currentUser ? currentUser.name : 'Faculty'}</span>
                </div>
            </div>
        </nav>
        
        <div class="dashboard-layout">
            <aside class="sidebar">
                <div class="sidebar-menu">
                    <a href="#" class="menu-item active" onclick="showFacultySection('home')">
                        <i class="fas fa-home"></i>
                        <span>Dashboard</span>
                    </a>
                    <a href="#" class="menu-item" onclick="showFacultySection('attendance')">
                        <i class="fas fa-qrcode"></i>
                        <span>QR Attendance</span>
                    </a>
                    <a href="#" class="menu-item" onclick="showFacultySection('grading')">
                        <i class="fas fa-graduation-cap"></i>
                        <span>Grading</span>
                    </a>
                    <a href="#" class="menu-item" onclick="showFacultySection('announcements')">
                        <i class="fas fa-bullhorn"></i>
                        <span>Announcements</span>
                    </a>
                    <a href="#" class="menu-item" onclick="showFacultySection('analytics')">
                        <i class="fas fa-chart-bar"></i>
                        <span>Class Analytics</span>
                    </a>
                    <a href="#" class="menu-item" onclick="showFacultySection('content')">
                        <i class="fas fa-upload"></i>
                        <span>Content Upload</span>
                    </a>
                    <a href="#" class="menu-item" onclick="logout()">
                        <i class="fas fa-sign-out-alt"></i>
                        <span>Logout</span>
                    </a>
                </div>
            </aside>
            
            <main class="main-content">
                <section id="facultyHomeSection" class="content-section active">
                    <h2>Faculty Dashboard</h2>
                    
                    <div class="stats-grid">
                        <div class="stat-card">
                            <i class="fas fa-users"></i>
                            <div>
                                <h3>${facultyData.students.length}</h3>
                                <p>Total Students</p>
                            </div>
                        </div>
                        <div class="stat-card">
                            <i class="fas fa-tasks"></i>
                            <div>
                                <h3>${facultyData.assignments.filter(a => a.submissions.length < facultyData.students.length).length}</h3>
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
                                <h3>${facultyData.classes.length}</h3>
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
                                ${facultyData.classes.map(cls => `
                                    <tr>
                                        <td>${cls.time}</td>
                                        <td>${cls.name}</td>
                                        <td>${cls.class}</td>
                                        <td>${cls.room}</td>
                                        <td><button class="btn-primary" onclick="startAttendance('${cls.id}')">Start Class</button></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </section>
                
                <section id="facultyAttendanceSection" class="content-section"></section>
                <section id="facultyGradingSection" class="content-section"></section>
                <section id="facultyAnnouncementsSection" class="content-section"></section>
                <section id="facultyAnalyticsSection" class="content-section"></section>
                <section id="facultyContentSection" class="content-section"></section>
            </main>
        </div>
    `;
}

function showFacultySection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all menu items
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected section
    const section = document.getElementById('faculty' + capitalize(sectionName) + 'Section');
    if (section) {
        section.classList.add('active');
        loadFacultySectionContent(sectionName);
    }
    
    // Add active class to clicked menu item
    event.target.closest('.menu-item').classList.add('active');
}

function loadFacultySectionContent(sectionName) {
    const section = document.getElementById('faculty' + capitalize(sectionName) + 'Section');
    if (!section || section.innerHTML.trim() !== '') return;
    
    switch(sectionName) {
        case 'attendance':
            loadQRAttendance(section);
            break;
        case 'grading':
            loadGrading(section);
            break;
        case 'announcements':
            loadAnnouncements(section);
            break;
        case 'analytics':
            loadAnalytics(section);
            break;
        case 'content':
            loadContentUpload(section);
            break;
    }
}

function loadQRAttendance(section) {
    section.innerHTML = `
        <h2><i class="fas fa-qrcode"></i> QR Code Attendance System</h2>
        
        <div class="card">
            <h3>Start Attendance Session</h3>
            <div class="form-group">
                <label>Select Class</label>
                <select id="attendanceClass">
                    <option>CSE-3A - Data Structures</option>
                    <option>CSE-3B - Algorithms</option>
                    <option>CSE-2A - Database Systems</option>
                </select>
            </div>
            <button class="btn-primary" onclick="generateAttendanceQR()">
                <i class="fas fa-qrcode"></i> Generate QR Code
            </button>
        </div>
        
        <div id="attendanceQRDisplay" class="card" style="display: none;">
            <h3>Students can scan this QR code to mark attendance</h3>
            <div style="text-align: center; padding: 20px;">
                <canvas id="attendanceQRCanvas"></canvas>
                <p style="margin-top: 15px;">Session expires in: <span id="qrTimer">5:00</span></p>
            </div>
            <button class="btn-danger" onclick="stopAttendance()">Stop Session</button>
        </div>
        
        <div class="card">
            <h3>Attendance Report</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Student ID</th>
                        <th>Name</th>
                        <th>Time</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody id="attendanceList">
                    <tr>
                        <td colspan="4" style="text-align: center; color: var(--text-secondary);">
                            No active session
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

let attendanceTimer;
let currentClassId = null;

function generateAttendanceQR() {
    const classSelect = document.getElementById('attendanceClass').value;
    const display = document.getElementById('attendanceQRDisplay');
    const canvas = document.getElementById('attendanceQRCanvas');
    
    // Extract class ID from selection
    currentClassId = classSelect.split(' - ')[0];
    
    // Generate unique session ID
    const sessionId = 'ATD-' + Date.now();
    
    // Generate QR code
    if (window.QRCode) {
        QRCode.toCanvas(canvas, sessionId, {
            width: 300,
            margin: 2
        });
    }
    
    display.style.display = 'block';
    
    // Start 5-minute timer
    let timeLeft = 300; // 5 minutes
    attendanceTimer = setInterval(() => {
        timeLeft--;
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        document.getElementById('qrTimer').textContent = 
            `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        if (timeLeft <= 0) {
            stopAttendance();
        }
    }, 1000);
    
    // Simulate students marking attendance
    setTimeout(() => {
        const classStudents = facultyData.students.filter(s => s.class === facultyData.classes.find(c => c.id === currentClassId).class);
        const currentTime = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        // Mark first two students as present
        const presentStudents = classStudents.slice(0, 2).map(student => ({
            id: student.id,
            name: student.name,
            time: currentTime
        }));
        
        updateAttendanceList(presentStudents);
        
        // Update student attendance records
        presentStudents.forEach(student => {
            const studentRecord = facultyData.students.find(s => s.id === student.id);
            if (studentRecord) {
                studentRecord.attendance.push({
                    date: new Date().toISOString().split('T')[0],
                    classId: currentClassId,
                    time: student.time
                });
            }
        });
    }, 3000);
}

function stopAttendance() {
    clearInterval(attendanceTimer);
    document.getElementById('attendanceQRDisplay').style.display = 'none';
    alert('Attendance session closed');
    
    // Reset current class
    currentClassId = null;
}

function updateAttendanceList(students) {
    const tbody = document.getElementById('attendanceList');
    if (students.length === 0) {
        tbody.innerHTML = `<tr>
            <td colspan="4" style="text-align: center; color: var(--text-secondary);">
                No students have marked attendance yet
            </td>
        </tr>`;
        return;
    }
    
    tbody.innerHTML = students.map(student => `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.time}</td>
            <td><span class="badge badge-success">Present</span></td>
        </tr>
    `).join('');
}

function loadGrading(section) {
    section.innerHTML = `
        <h2><i class="fas fa-graduation-cap"></i> Assignment Grading</h2>
        
        <div class="card">
            <h3>Pending Submissions</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Student</th>
                        <th>Assignment</th>
                        <th>Submitted</th>
                        <th>File</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>John Doe</td>
                        <td>Binary Tree Implementation</td>
                        <td>Dec 3, 2025</td>
                        <td><a href="#" onclick="viewSubmission('SUB001')">View File</a></td>
                        <td><button class="btn-primary" onclick="gradeAssignment('SUB001')">Grade</button></td>
                    </tr>
                    <tr>
                        <td>Jane Smith</td>
                        <td>Binary Tree Implementation</td>
                        <td>Dec 4, 2025</td>
                        <td><a href="#" onclick="viewSubmission('SUB002')">View File</a></td>
                        <td><button class="btn-primary" onclick="gradeAssignment('SUB002')">Grade</button></td>
                    </tr>
                </tbody>
            </table>
        </div>
        
        <div class="card">
            <h3>Performance Dashboard</h3>
            <div class="stats-grid">
                <div class="stat-card">
                    <i class="fas fa-star" style="color: var(--success-color)"></i>
                    <div>
                        <h3>85%</h3>
                        <p>Average Score</p>
                    </div>
                </div>
                <div class="stat-card">
                    <i class="fas fa-check-circle" style="color: var(--success-color)"></i>
                    <div>
                        <h3>45/50</h3>
                        <p>Submissions Received</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function gradeAssignment(submissionId) {
    // Find the assignment and submission
    let assignment = null;
    let submission = null;
    
    for (let a of facultyData.assignments) {
        submission = a.submissions.find(s => s.id === submissionId);
        if (submission) {
            assignment = a;
            break;
        }
    }
    
    if (!assignment || !submission) {
        alert('Submission not found');
        return;
    }
    
    // Create a modal for grading
    const modalHtml = `
        <div id="gradingModal" class="modal active">
            <div class="modal-content" style="max-width: 500px;">
                <span class="close" onclick="closeGradingModal()">&times;</span>
                <h2>Grade Assignment</h2>
                <p><strong>Student:</strong> ${submission.studentName}</p>
                <p><strong>Assignment:</strong> ${assignment.title}</p>
                <div class="form-group">
                    <label for="gradeInput">Grade (0-100):</label>
                    <input type="number" id="gradeInput" class="form-control" min="0" max="100" value="${submission.grade || ''}">
                </div>
                <div class="form-group">
                    <label for="feedbackInput">Feedback:</label>
                    <textarea id="feedbackInput" class="form-control" rows="4" placeholder="Enter feedback...">${submission.feedback || ''}</textarea>
                </div>
                <button class="btn-primary" onclick="saveGrade('${assignment.id}', '${submissionId}')">Save Grade</button>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

function viewSubmission(submissionId) {
    // Find the submission
    let submission = null;
    let assignment = null;
    
    for (let a of facultyData.assignments) {
        const sub = a.submissions.find(s => s.id === submissionId);
        if (sub) {
            submission = sub;
            assignment = a;
            break;
        }
    }
    
    if (!submission) {
        alert('Submission not found');
        return;
    }
    
    // Show submission details
    alert(`Viewing submission:

Student: ${submission.studentName}
Assignment: ${assignment.title}
Submitted: ${submission.submittedDate}

In a real implementation, this would show the actual submitted file.`);
}

function loadAnnouncements(section) {
    section.innerHTML = `
        <h2><i class="fas fa-bullhorn"></i> Push Announcements</h2>
        
        <div class="card">
            <h3>Send Announcement</h3>
            <div class="form-group">
                <label>Target Audience</label>
                <select id="announcementTarget">
                    <option>All Students</option>
                    <option>CSE-3A</option>
                    <option>CSE-3B</option>
                    <option>CSE-2A</option>
                </select>
            </div>
            <div class="form-group">
                <label>Subject</label>
                <input type="text" id="announcementSubject" placeholder="Enter subject">
            </div>
            <div class="form-group">
                <label>Message</label>
                <textarea id="announcementMessage" rows="4" placeholder="Enter your announcement..."></textarea>
            </div>
            <div class="form-group">
                <label>
                    <input type="checkbox" id="urgentAnnouncement">
                    Mark as urgent
                </label>
            </div>
            <button class="btn-primary" onclick="sendAnnouncement()">
                <i class="fas fa-paper-plane"></i> Send Announcement
            </button>
        </div>
        
        <div class="card">
            <h3>Recent Announcements</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Subject</th>
                        <th>Target</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Dec 4, 2025</td>
                        <td>Assignment deadline extended</td>
                        <td>CSE-3A</td>
                        <td><span class="badge badge-success">Sent</span></td>
                    </tr>
                    <tr>
                        <td>Dec 3, 2025</td>
                        <td>Extra class on Saturday</td>
                        <td>All Students</td>
                        <td><span class="badge badge-success">Sent</span></td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

function sendAnnouncement() {
    const target = document.getElementById('announcementTarget').value;
    const subject = document.getElementById('announcementSubject').value;
    const message = document.getElementById('announcementMessage').value;
    const urgent = document.getElementById('urgentAnnouncement').checked;
    
    // Show loading state
    if (typeof showLoadingState !== 'undefined') {
        showLoadingState('Sending announcement...');
    }
    
    // Validate target
    if (!target) {
        if (typeof hideLoadingState !== 'undefined') {
            hideLoadingState();
        }
        alert('Please select a target audience');
        return;
    }
    
    // Validate subject
    if (!subject || subject.trim().length < 5) {
        if (typeof hideLoadingState !== 'undefined') {
            hideLoadingState();
        }
        alert('Please enter a subject (minimum 5 characters)');
        return;
    }
    
    // Validate message
    if (!message || message.trim().length < 10) {
        if (typeof hideLoadingState !== 'undefined') {
            hideLoadingState();
        }
        alert('Please enter a detailed message (minimum 10 characters)');
        return;
    }
    
    // Limit subject length
    if (subject.length > 100) {
        if (typeof hideLoadingState !== 'undefined') {
            hideLoadingState();
        }
        alert('Subject must be less than 100 characters');
        return;
    }
    
    // Limit message length
    if (message.length > 1000) {
        if (typeof hideLoadingState !== 'undefined') {
            hideLoadingState();
        }
        alert('Message must be less than 1000 characters');
        return;
    }
    
    // Simulate sending delay
    setTimeout(() => {
        if (typeof hideLoadingState !== 'undefined') {
            hideLoadingState();
        }
        if (typeof showSuccessMessage !== 'undefined') {
            showSuccessMessage(`Announcement sent to ${target}!\n${urgent ? '[URGENT] ' : ''}${subject}`);
        } else {
            alert(`Announcement sent to ${target}!\n${urgent ? '[URGENT] ' : ''}${subject}`);
        }
    }, 1500);
    
    // Clear form
    document.getElementById('announcementSubject').value = '';
    document.getElementById('announcementMessage').value = '';
    document.getElementById('urgentAnnouncement').checked = false;
}

function loadAnalytics(section) {
    section.innerHTML = `
        <h2><i class="fas fa-chart-bar"></i> Class Analytics</h2>
        
        <div class="card">
            <h3>Performance Overview</h3>
            <div class="stats-grid">
                <div class="stat-card">
                    <i class="fas fa-trophy" style="color: gold"></i>
                    <div>
                        <h3>5</h3>
                        <p>Top Performers (>90%)</p>
                    </div>
                </div>
                <div class="stat-card">
                    <i class="fas fa-exclamation-triangle" style="color: var(--danger-color)"></i>
                    <div>
                        <h3>3</h3>
                        <p>Need Attention (<60%)</p>
                    </div>
                </div>
                <div class="stat-card">
                    <i class="fas fa-chart-line" style="color: var(--success-color)"></i>
                    <div>
                        <h3>85%</h3>
                        <p>Class Average</p>
                    </div>
                </div>
                <div class="stat-card">
                    <i class="fas fa-user-check" style="color: var(--primary-color)"></i>
                    <div>
                        <h3>92%</h3>
                        <p>Attendance Rate</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="card">
            <h3>Top Performers</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Rank</th>
                        <th>Student</th>
                        <th>ID</th>
                        <th>Average Score</th>
                        <th>Attendance</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><i class="fas fa-medal" style="color: gold"></i> 1</td>
                        <td>Alice Johnson</td>
                        <td>STU2025010</td>
                        <td>95%</td>
                        <td>98%</td>
                    </tr>
                    <tr>
                        <td><i class="fas fa-medal" style="color: silver"></i> 2</td>
                        <td>Bob Smith</td>
                        <td>STU2025011</td>
                        <td>92%</td>
                        <td>96%</td>
                    </tr>
                    <tr>
                        <td><i class="fas fa-medal" style="color: #cd7f32"></i> 3</td>
                        <td>Carol White</td>
                        <td>STU2025012</td>
                        <td>90%</td>
                        <td>95%</td>
                    </tr>
                </tbody>
            </table>
        </div>
        
        <div class="card">
            <h3>Students Needing Attention</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Student</th>
                        <th>ID</th>
                        <th>Average Score</th>
                        <th>Attendance</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>David Brown</td>
                        <td>STU2025020</td>
                        <td>55%</td>
                        <td>78%</td>
                        <td><button class="btn-primary" onclick="contactStudent('STU2025020')">Contact</button></td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

function contactStudent(studentId) {
    const student = facultyData.students.find(s => s.id === studentId);
    if (student) {
        alert(`Contacting student: ${student.name}\n\nIn a real implementation, this would open a messaging interface.`);
    } else {
        alert('Student not found');
    }
}

function loadContentUpload(section) {
    section.innerHTML = `
        <h2><i class="fas fa-upload"></i> Content Upload</h2>
        
        <div class="card">
            <h3>Upload Study Material</h3>
            <div class="form-group">
                <label>Content Type</label>
                <select id="contentType">
                    <option>Lecture Notes (PDF)</option>
                    <option>Video Lecture</option>
                    <option>Assignment</option>
                    <option>Reference Material</option>
                </select>
            </div>
            <div class="form-group">
                <label>Subject</label>
                <select id="contentSubject">
                    <option>Data Structures</option>
                    <option>Algorithms</option>
                    <option>Database Systems</option>
                </select>
            </div>
            <div class="form-group">
                <label>Title</label>
                <input type="text" id="contentTitle" placeholder="Enter title">
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea id="contentDesc" rows="3" placeholder="Brief description..."></textarea>
            </div>
            <div class="form-group">
                <label>Upload File</label>
                <input type="file" id="contentFile">
            </div>
            <button class="btn-primary" onclick="uploadContent()">
                <i class="fas fa-cloud-upload-alt"></i> Upload Content
            </button>
        </div>
        
        <div class="card">
            <h3>Uploaded Content</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Type</th>
                        <th>Subject</th>
                        <th>Date</th>
                        <th>Views</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Binary Trees - Lecture 5</td>
                        <td>PDF</td>
                        <td>Data Structures</td>
                        <td>Dec 1, 2025</td>
                        <td>45</td>
                        <td><button class="btn-danger" onclick="deleteContent('CNT001')">Delete</button></td>
                    </tr>
                    <tr>
                        <td>Sorting Algorithms Video</td>
                        <td>Video</td>
                        <td>Algorithms</td>
                        <td>Nov 28, 2025</td>
                        <td>38</td>
                        <td><button class="btn-danger" onclick="deleteContent('CNT002')">Delete</button></td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

function uploadContent() {
    const file = document.getElementById('contentFile').files[0];
    const title = document.getElementById('contentTitle').value;
    
    if (!file || !title) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Simulate content upload
    const contentType = document.getElementById('contentType').value;
    const subject = document.getElementById('contentSubject').value;
    const description = document.getElementById('contentDesc').value;
    
    // In a real implementation, this would upload to a server
    console.log('Uploading content:', { title, contentType, subject, description, fileName: file.name });
    
    alert(`Content uploaded successfully!

Title: ${title}
Type: ${contentType}
Subject: ${subject}`);
    
    // Clear form
    document.getElementById('contentTitle').value = '';
    document.getElementById('contentDesc').value = '';
    document.getElementById('contentFile').value = '';
}

function deleteContent(contentId) {
    if (confirm('Are you sure you want to delete this content? This action cannot be undone.')) {
        // In a real implementation, this would delete from server
        console.log('Deleting content:', contentId);
        alert('Content deleted successfully!');
        
        // Refresh the content list
        const section = document.getElementById('facultyContentSection');
        if (section) {
            loadContentUpload(section);
        }
    }
}

function saveGrade(assignmentId, submissionId) {
    const grade = document.getElementById('gradeInput').value;
    const feedback = document.getElementById('feedbackInput').value;
    
    if (grade === '' || isNaN(grade) || grade < 0 || grade > 100) {
        alert('Please enter a valid grade between 0 and 100');
        return;
    }
    
    // Update submission
    const assignment = facultyData.assignments.find(a => a.id === assignmentId);
    if (assignment) {
        const submission = assignment.submissions.find(s => s.id === submissionId);
        if (submission) {
            submission.grade = parseInt(grade);
            submission.feedback = feedback;
            submission.gradedDate = new Date().toISOString().split('T')[0];
            
            alert(`Assignment graded successfully!\nGrade: ${grade}\nFeedback: ${feedback}`);
            closeGradingModal();
            
            // Refresh grading section
            loadGrading(document.getElementById('facultyGradingSection'));
        }
    }
}

function closeGradingModal() {
    const modal = document.getElementById('gradingModal');
    if (modal) {
        modal.remove();
    }
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function startAttendance(classId) {
    showFacultySection('attendance');
    // Set the class in the dropdown
    setTimeout(() => {
        const classSelect = document.getElementById('attendanceClass');
        if (classSelect) {
            const classOption = facultyData.classes.find(c => c.id === classId);
            if (classOption) {
                classSelect.value = `${classOption.id} - ${classOption.name}`;
            }
        }
    }, 100);
}
