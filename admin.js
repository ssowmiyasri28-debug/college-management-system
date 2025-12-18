// Admin Dashboard Functions

// Initialize admin dashboard for standalone pages
function initializeAdmin() {
    // Set default theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
    
    // Set default language
    const savedLang = localStorage.getItem('language') || 'en';
    
    // Load admin dashboard
    loadAdminDashboard();
}
// Admin data store
const adminData = {
    users: [
        { id: 'STU2025001', name: 'John Doe', email: 'john.doe@college.edu', role: 'student', status: 'active', department: 'computer-science', phone: '+1234567890' },
        { id: 'FAC2025001', name: 'Dr. Smith', email: 'smith@college.edu', role: 'faculty', status: 'active', department: 'computer-science', phone: '+1234567891' },
        { id: 'STU2025002', name: 'Jane Wilson', email: 'jane.wilson@college.edu', role: 'student', status: 'pending', department: 'computer-science', phone: '+1234567892' },
        { id: 'ADM2025001', name: 'Admin User', email: 'admin@college.edu', role: 'admin', status: 'active', department: 'administration', phone: '+1234567893' }
    ],
    notices: [
        { id: 'NOT001', title: 'Annual Tech Fest Registration', content: 'Registration for the Annual Tech Fest 2025 is now open.', audience: 'students', priority: 'important', date: '2025-12-05', expiry: '2025-12-20' },
        { id: 'NOT002', title: 'Mid-term Exam Schedule', content: 'The mid-term exam schedule has been finalized.', audience: 'all-users', priority: 'urgent', date: '2025-12-04' }
    ],
    assignments: [
        { id: 'ASG001', title: 'Binary Tree Implementation', course: 'CS101', dueDate: '2025-12-10', submissions: 45, totalStudents: 120, status: 'active' },
        { id: 'ASG002', title: 'Database Design Project', course: 'CS101', dueDate: '2025-12-05', submissions: 110, totalStudents: 120, status: 'completed' }
    ],
    courses: [
        { id: 'CS101', code: 'CS101', name: 'Introduction to Computer Science', department: 'computer-science', credits: 3, faculty: 'Dr. Smith' },
        { id: 'MATH201', code: 'MATH201', name: 'Calculus II', department: 'mathematics', credits: 4, faculty: 'Prof. Johnson' }
    ],
    activityLogs: [
        { timestamp: '2025-12-05 10:30:45', user: 'John Doe', role: 'Student', action: 'Payment', details: 'Semester fee paid - $2,500', ip: '192.168.1.100' },
        { timestamp: '2025-12-05 10:25:12', user: 'Dr. Smith', role: 'Faculty', action: 'Upload', details: 'Uploaded lecture PDF - Data Structures', ip: '192.168.1.50' },
        { timestamp: '2025-12-05 10:15:33', user: 'Admin User', role: 'Admin', action: 'Edit', details: 'Modified user permissions', ip: '192.168.1.10' }
    ]
};

function loadAdminDashboard() {
    const adminDash = document.getElementById('adminDashboard');
    const studentCount = adminData.users.filter(u => u.role === 'student').length;
    const facultyCount = adminData.users.filter(u => u.role === 'faculty').length;
    const pendingApprovals = adminData.users.filter(u => u.status === 'pending').length;
    const activeUsers = adminData.users.filter(u => u.status === 'active').length;
    const suspendedAccounts = adminData.users.filter(u => u.status === 'suspended').length;
    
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
                <div class="language-selector">
                    <select onchange="changeLanguage(this.value)">
                        <option value="en">English</option>
                        <option value="es">Español</option>
                        <option value="fr">Français</option>
                        <option value="hi">हिंदी</option>
                    </select>
                </div>
                <div class="user-profile">
                    <img src="https://via.placeholder.com/40" alt="Profile">
                    <span id="adminName">${currentUser ? currentUser.name : 'Admin'}</span>
                </div>
            </div>
        </nav>
        
        <div class="dashboard-layout">
            <aside class="sidebar">
                <div class="sidebar-menu">
                    <a href="#" class="menu-item active" onclick="showAdminSection('home')">
                        <i class="fas fa-home"></i>
                        <span>Dashboard</span>
                    </a>
                    <a href="#" class="menu-item" onclick="showAdminSection('users')">
                        <i class="fas fa-users-cog"></i>
                        <span>User Management</span>
                    </a>
                    <a href="#" class="menu-item" onclick="showAdminSection('roles')">
                        <i class="fas fa-user-lock"></i>
                        <span>Role Management</span>
                    </a>
                    <a href="#" class="menu-item" onclick="showAdminSection('reports')">
                        <i class="fas fa-file-export"></i>
                        <span>Reports</span>
                    </a>
                    <a href="#" class="menu-item" onclick="showAdminSection('logs')">
                        <i class="fas fa-history"></i>
                        <span>Activity Logs</span>
                    </a>
                    <a href="#" class="menu-item" onclick="showAdminSection('notices')">
                        <i class="fas fa-clipboard-list"></i>
                        <span>Notice Board</span>
                    </a>
                    <a href="#" class="menu-item" onclick="showAdminSection('events')">
                        <i class="fas fa-calendar-alt"></i>
                        <span>Events</span>
                    </a>
                    <a href="#" class="menu-item" onclick="showAdminSection('courses')">
                        <i class="fas fa-book"></i>
                        <span>Course Management</span>
                    </a>
                    <a href="#" class="menu-item" onclick="showAdminSection('assignments')">
                        <i class="fas fa-tasks"></i>
                        <span>Assignment Management</span>
                    </a>
                    <a href="#" class="menu-item" onclick="showAdminSection('certificates')">
                        <i class="fas fa-certificate"></i>
                        <span>Certificates</span>
                    </a>
                    <a href="#" class="menu-item" onclick="logout()">
                        <i class="fas fa-sign-out-alt"></i>
                        <span>Logout</span>
                    </a>
                </div>
            </aside>
            
            <main class="main-content">
                <section id="adminHomeSection" class="content-section active">
                    <h2>Admin Dashboard</h2>
                    
                    <div class="stats-grid">
                        <div class="stat-card">
                            <i class="fas fa-user-graduate"></i>
                            <div>
                                <h3>${studentCount.toLocaleString()}</h3>
                                <p>Total Students</p>
                            </div>
                        </div>
                        <div class="stat-card">
                            <i class="fas fa-chalkboard-teacher"></i>
                            <div>
                                <h3>${facultyCount}</h3>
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
                                <h3>${pendingApprovals}</h3>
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
                                    <h3>${activeUsers}</h3>
                                    <p>Active Users</p>
                                </div>
                            </div>
                            <div class="stat-card">
                                <i class="fas fa-user-clock" style="color: var(--warning-color)"></i>
                                <div>
                                    <h3>${adminData.users.filter(u => u.status === 'pending').length}</h3>
                                    <p>Pending Verifications</p>
                                </div>
                            </div>
                            <div class="stat-card">
                                <i class="fas fa-user-slash" style="color: var(--danger-color)"></i>
                                <div>
                                    <h3>${suspendedAccounts}</h3>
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
                                ${adminData.activityLogs.slice(0, 5).map(log => `
                                    <tr>
                                        <td>${log.timestamp}</td>
                                        <td>${log.user} (${log.role})</td>
                                        <td><span class="badge ${log.action === 'Payment' ? 'badge-success' : log.action === 'Upload' ? 'badge-info' : log.action === 'Edit' ? 'badge-warning' : 'badge-secondary'}">${log.action}</span></td>
                                        <td>${log.details}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </section>
                
                <section id="adminUsersSection" class="content-section"></section>
                <section id="adminRolesSection" class="content-section"></section>
                <section id="adminReportsSection" class="content-section"></section>
                <section id="adminLogsSection" class="content-section"></section>
                <section id="adminNoticesSection" class="content-section"></section>
                <section id="adminEventsSection" class="content-section"></section>
                <section id="adminCoursesSection" class="content-section"></section>
                <section id="adminAssignmentsSection" class="content-section"></section>
                <section id="adminCertificatesSection" class="content-section"></section>
            </main>
        </div>
    `;
}

function showAdminSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all menu items
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected section
    const section = document.getElementById('admin' + capitalize(sectionName) + 'Section');
    if (section) {
        section.classList.add('active');
        loadAdminSectionContent(sectionName);
    }
    
    // Add active class to clicked menu item
    event.target.closest('.menu-item').classList.add('active');
}

function loadAdminSectionContent(sectionName) {
    const section = document.getElementById('admin' + capitalize(sectionName) + 'Section');
    if (!section || section.innerHTML.trim() !== '') return;
    
    switch(sectionName) {
        case 'users':
            loadUserManagement(section);
            break;
        case 'roles':
            loadRoleManagement(section);
            break;
        case 'reports':
            loadReportGenerator(section);
            break;
        case 'logs':
            loadActivityLogs(section);
            break;
        case 'notices':
            loadNoticeBoard(section);
            break;
        case 'events':
            loadEventManagement(section);
            break;
        case 'courses':
            loadCourseManagement(section);
            break;
        case 'assignments':
            loadAssignmentManagement(section);
            break;
        case 'certificates':
            loadCertificateGenerator(section);
            break;
    }
}

function loadUserManagement(section) {
    section.innerHTML = `
        <h2><i class="fas fa-users-cog"></i> User Management</h2>
        
        <div class="card">
            <h3>Search & Filter Users</h3>
            <div style="display: flex; gap: 10px; margin-bottom: 20px;">
                <input type="text" placeholder="Search by name, ID, email..." style="flex: 1;" onkeyup="searchUsers(this.value)" id="userSearchInput">
                <select onchange="filterUsersByRole(this.value)" id="userRoleFilter">
                    <option value="all">All Roles</option>
                    <option value="student">Students</option>
                    <option value="faculty">Faculty</option>
                    <option value="admin">Admin</option>
                </select>
                <select onchange="filterUsersByStatus(this.value)" id="userStatusFilter">
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="pending">Pending</option>
                    <option value="suspended">Suspended</option>
                </select>
            </div>
        </div>
        
        <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h3>User List</h3>
                <button class="btn-primary" onclick="showAddUserForm()">
                    <i class="fas fa-user-plus"></i> Add New User
                </button>
            </div>
            <table class="table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody id="userTableBody">
                    ${renderUserTable()}
                </tbody>
            </table>
        </div>
        
        <!-- Add/Edit User Modal -->
        <div id="userModal" class="modal">
            <div class="modal-content" style="max-width: 600px;">
                <span class="close" onclick="closeUserModal()">&times;</span>
                <h2 id="userModalTitle">Add New User</h2>
                <form id="userForm">
                    <input type="hidden" id="userId">
                    <div class="form-group">
                        <label for="userName">Full Name</label>
                        <input type="text" id="userName" class="form-control" placeholder="Enter full name">
                    </div>
                    <div class="form-group">
                        <label for="userEmail">Email Address</label>
                        <input type="email" id="userEmail" class="form-control" placeholder="Enter email address">
                    </div>
                    <div class="form-group">
                        <label for="userRole">Role</label>
                        <select id="userRole" class="form-control">
                            <option value="student">Student</option>
                            <option value="faculty">Faculty</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="userStatus">Status</label>
                        <select id="userStatus" class="form-control">
                            <option value="active">Active</option>
                            <option value="pending">Pending</option>
                            <option value="suspended">Suspended</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="userDepartment">Department</label>
                        <select id="userDepartment" class="form-control">
                            <option value="computer-science">Computer Science</option>
                            <option value="electronics">Electronics</option>
                            <option value="mechanical">Mechanical</option>
                            <option value="civil">Civil</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="userPhone">Phone Number</label>
                        <input type="tel" id="userPhone" class="form-control" placeholder="Enter phone number">
                    </div>
                    <button type="button" class="btn-primary" onclick="saveUser()">Save User</button>
                </form>
            </div>
        </div>
    `;
}

let currentSearchQuery = '';
let currentRoleFilter = 'all';
let currentStatusFilter = 'all';

function searchUsers(query) {
    currentSearchQuery = query.toLowerCase();
    renderFilteredUserTable();
}

function filterUsersByRole(role) {
    currentRoleFilter = role;
    renderFilteredUserTable();
}

function filterUsersByStatus(status) {
    currentStatusFilter = status;
    renderFilteredUserTable();
}

function showAddUserForm() {
    document.getElementById('userModalTitle').textContent = 'Add New User';
    document.getElementById('userId').value = '';
    document.getElementById('userName').value = '';
    document.getElementById('userEmail').value = '';
    document.getElementById('userRole').value = 'student';
    document.getElementById('userStatus').value = 'pending';
    document.getElementById('userDepartment').value = 'computer-science';
    document.getElementById('userPhone').value = '';
    document.getElementById('userModal').classList.add('active');
}

function showEditUserForm(userId) {
    const user = adminData.users.find(u => u.id === userId);
    if (!user) {
        alert('User not found');
        return;
    }
    
    document.getElementById('userModalTitle').textContent = 'Edit User';
    document.getElementById('userId').value = user.id;
    document.getElementById('userName').value = user.name;
    document.getElementById('userEmail').value = user.email;
    document.getElementById('userRole').value = user.role;
    document.getElementById('userStatus').value = user.status;
    document.getElementById('userDepartment').value = user.department;
    document.getElementById('userPhone').value = user.phone;
    
    document.getElementById('userModal').classList.add('active');
}

function suspendUser(userId) {
    if (confirm(`Are you sure you want to suspend user ${userId}?`)) {
        const user = adminData.users.find(u => u.id === userId);
        if (user) {
            user.status = 'suspended';
            alert('User suspended successfully');
            renderFilteredUserTable();
        }
    }
}

function approveUser(userId) {
    if (confirm(`Approve user ${userId}?`)) {
        const user = adminData.users.find(u => u.id === userId);
        if (user) {
            user.status = 'active';
            alert('User approved successfully');
            renderFilteredUserTable();
        }
    }
}

function deleteUser(userId) {
    if (confirm(`Are you sure you want to delete user ${userId}? This action cannot be undone.`)) {
        const userIndex = adminData.users.findIndex(u => u.id === userId);
        if (userIndex !== -1) {
            adminData.users.splice(userIndex, 1);
            alert('User deleted successfully');
            renderFilteredUserTable();
        }
    }
}

function rejectUser(userId) {
    if (confirm(`Reject user ${userId}? This will permanently delete the user.`)) {
        const userIndex = adminData.users.findIndex(u => u.id === userId);
        if (userIndex !== -1) {
            adminData.users.splice(userIndex, 1);
            alert('User rejected and deleted');
            renderFilteredUserTable();
        }
    }
}

function saveUser() {
    const userId = document.getElementById('userId').value;
    const userName = document.getElementById('userName').value;
    const userEmail = document.getElementById('userEmail').value;
    const userRole = document.getElementById('userRole').value;
    const userStatus = document.getElementById('userStatus').value;
    const userDepartment = document.getElementById('userDepartment').value;
    const userPhone = document.getElementById('userPhone').value;
    
    if (!userName || !userEmail) {
        alert('Please fill in all required fields');
        return;
    }
    
    if (userId) {
        // Update existing user
        const user = adminData.users.find(u => u.id === userId);
        if (user) {
            user.name = userName;
            user.email = userEmail;
            user.role = userRole;
            user.status = userStatus;
            user.department = userDepartment;
            user.phone = userPhone;
            alert('User updated successfully');
        }
    } else {
        // Add new user
        const newUser = {
            id: generateUserId(userRole),
            name: userName,
            email: userEmail,
            role: userRole,
            status: userStatus,
            department: userDepartment,
            phone: userPhone
        };
        adminData.users.push(newUser);
        alert('User added successfully');
    }
    
    closeUserModal();
    renderFilteredUserTable();
}

function loadRoleManagement(section) {
    section.innerHTML = `
        <h2><i class="fas fa-user-lock"></i> Role-Based Access Control</h2>
        
        <div class="card">
            <h3>Roles & Permissions</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Role</th>
                        <th>Users</th>
                        <th>Permissions</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>Student</strong></td>
                        <td>${adminData.users.filter(u => u.role === 'student').length}</td>
                        <td>
                            <button class="btn-secondary" onclick="viewPermissions('student')">
                                View Permissions
                            </button>
                        </td>
                        <td>
                            <button class="btn-primary" onclick="editRolePermissions('student')">
                                Edit
                            </button>
                        </td>
                    </tr>
                    <tr>
                        <td><strong>Faculty</strong></td>
                        <td>${adminData.users.filter(u => u.role === 'faculty').length}</td>
                        <td>
                            <button class="btn-secondary" onclick="viewPermissions('faculty')">
                                View Permissions
                            </button>
                        </td>
                        <td>
                            <button class="btn-primary" onclick="editRolePermissions('faculty')">
                                Edit
                            </button>
                        </td>
                    </tr>
                    <tr>
                        <td><strong>Admin</strong></td>
                        <td>${adminData.users.filter(u => u.role === 'admin').length}</td>
                        <td>
                            <button class="btn-secondary" onclick="viewPermissions('admin')">
                                View Permissions
                            </button>
                        </td>
                        <td>
                            <button class="btn-primary" onclick="editRolePermissions('admin')">
                                Edit
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        
        <div class="card">
            <h3>Create Custom Role</h3>
            <div class="form-group">
                <label>Role Name</label>
                <input type="text" id="newRoleName" placeholder="e.g., Teaching Assistant">
            </div>
            <div class="form-group">
                <label>Permissions</label>
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;">
                    <label><input type="checkbox" value="read_students"> View Students</label>
                    <label><input type="checkbox" value="edit_grades"> Edit Grades</label>
                    <label><input type="checkbox" value="view_reports"> View Reports</label>
                    <label><input type="checkbox" value="manage_content"> Manage Content</label>
                    <label><input type="checkbox" value="send_announcements"> Send Announcements</label>
                    <label><input type="checkbox" value="view_analytics"> View Analytics</label>
                </div>
            </div>
            <button class="btn-primary" onclick="createRole()">
                <i class="fas fa-plus"></i> Create Role
            </button>
        </div>
    `;
}

function viewPermissions(role) {
    let permissions = [];
    
    switch(role) {
        case 'student':
            permissions = ['View assignments', 'Submit assignments', 'View grades', 'Access library', 'Pay fees', 'View schedule'];
            break;
        case 'faculty':
            permissions = ['Create assignments', 'Grade submissions', 'Take attendance', 'Upload content', 'View analytics', 'Send announcements'];
            break;
        case 'admin':
            permissions = ['Manage users', 'Manage roles', 'Generate reports', 'View logs', 'Manage notices', 'Manage courses'];
            break;
        default:
            permissions = ['Basic access'];
    }
    
    alert(`${role.charAt(0).toUpperCase() + role.slice(1)} role permissions:\n\n${permissions.join('\n')}`);
}

function editRolePermissions(role) {
    alert(`Editing permissions for ${role} role\n\nIn a full implementation, this would open a permission editor interface.`);
}

function createRole() {
    const roleName = document.getElementById('newRoleName').value;
    if (!roleName) {
        alert('Please enter a role name');
        return;
    }
    
    // In a real implementation, this would save to database
    console.log('Creating new role:', roleName);
    alert(`Role "${roleName}" created successfully!\n\nIn a full implementation, this would be saved to the database.`);
    
    // Clear input
    document.getElementById('newRoleName').value = '';
}

function closeUserModal() {
    document.getElementById('userModal').classList.remove('active');
}

function renderUserTable() {
    return adminData.users.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td><span class="badge ${user.role === 'student' ? 'badge-success' : user.role === 'faculty' ? '' : 'badge-secondary'}" 
                ${user.role === 'faculty' ? 'style="background: purple; color: white;"' : ''}>
                ${user.role.charAt(0).toUpperCase() + user.role.slice(1)}
            </span></td>
            <td><span class="badge ${user.status === 'active' ? 'badge-success' : user.status === 'pending' ? 'badge-warning' : 'badge-danger'}">
                ${user.status.charAt(0).toUpperCase() + user.status.slice(1)}
            </span></td>
            <td>
                ${user.status === 'pending' ? 
                    `<button class="btn-success" onclick="approveUser('${user.id}')">Approve</button>
                     <button class="btn-danger" onclick="rejectUser('${user.id}')">Reject</button>` : 
                    `<button class="btn-secondary" onclick="showEditUserForm('${user.id}')">Edit</button>
                     ${user.status !== 'suspended' ? 
                        `<button class="btn-warning" onclick="suspendUser('${user.id}')">Suspend</button>` : 
                        `<button class="btn-success" onclick="activateUser('${user.id}')">Activate</button>`}
                     <button class="btn-danger" onclick="deleteUser('${user.id}')">Delete</button>`}
            </td>
        </tr>
    `).join('');
}

function renderFilteredUserTable() {
    let filteredUsers = adminData.users;
    
    // Apply search filter
    if (currentSearchQuery) {
        filteredUsers = filteredUsers.filter(user => 
            user.name.toLowerCase().includes(currentSearchQuery) ||
            user.id.toLowerCase().includes(currentSearchQuery) ||
            user.email.toLowerCase().includes(currentSearchQuery)
        );
    }
    
    // Apply role filter
    if (currentRoleFilter !== 'all') {
        filteredUsers = filteredUsers.filter(user => user.role === currentRoleFilter);
    }
    
    // Apply status filter
    if (currentStatusFilter !== 'all') {
        filteredUsers = filteredUsers.filter(user => user.status === currentStatusFilter);
    }
    
    const tbody = document.getElementById('userTableBody');
    if (tbody) {
        tbody.innerHTML = filteredUsers.length > 0 ? 
            filteredUsers.map(user => `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td><span class="badge ${user.role === 'student' ? 'badge-success' : user.role === 'faculty' ? '' : 'badge-secondary'}" 
                        ${user.role === 'faculty' ? 'style="background: purple; color: white;"' : ''}>
                        ${user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                    </span></td>
                    <td><span class="badge ${user.status === 'active' ? 'badge-success' : user.status === 'pending' ? 'badge-warning' : 'badge-danger'}">
                        ${user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                    </span></td>
                    <td>
                        ${user.status === 'pending' ? 
                            `<button class="btn-success" onclick="approveUser('${user.id}')">Approve</button>
                             <button class="btn-danger" onclick="rejectUser('${user.id}')">Reject</button>` : 
                            `<button class="btn-secondary" onclick="showEditUserForm('${user.id}')">Edit</button>
                             ${user.status !== 'suspended' ? 
                                `<button class="btn-warning" onclick="suspendUser('${user.id}')">Suspend</button>` : 
                                `<button class="btn-success" onclick="activateUser('${user.id}')">Activate</button>`}
                             <button class="btn-danger" onclick="deleteUser('${user.id}')">Delete</button>`}
                    </td>
                </tr>
            `).join('') :
            `<tr><td colspan="6" style="text-align: center;">No users found matching the criteria</td></tr>`;
    }
}

function activateUser(userId) {
    if (confirm(`Are you sure you want to activate user ${userId}?`)) {
        const user = adminData.users.find(u => u.id === userId);
        if (user) {
            user.status = 'active';
            alert('User activated successfully');
            renderFilteredUserTable();
        }
    }
}

function generateUserId(role) {
    const prefix = role === 'student' ? 'STU' : role === 'faculty' ? 'FAC' : 'ADM';
    const year = new Date().getFullYear();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `${prefix}${year}${randomNum}`;
}

function loadReportGenerator(section) {
    section.innerHTML = `
        <h2><i class="fas fa-file-export"></i> Report Generator</h2>
        
        <div class="card">
            <h3>Generate Report</h3>
            <div class="form-group">
                <label>Report Type</label>
                <select id="reportType">
                    <option>Student Attendance Report</option>
                    <option>Fee Collection Report</option>
                    <option>Academic Performance Report</option>
                    <option>Faculty Activity Report</option>
                    <option>Hostel Occupancy Report</option>
                    <option>Library Usage Report</option>
                    <option>Complete System Report</option>
                </select>
            </div>
            <div class="form-group">
                <label>Date Range</label>
                <div style="display: flex; gap: 10px;">
                    <input type="date" id="reportStartDate">
                    <input type="date" id="reportEndDate">
                </div>
            </div>
            <div class="form-group">
                <label>Format</label>
                <select id="reportFormat">
                    <option>PDF</option>
                    <option>Excel (XLSX)</option>
                    <option>CSV</option>
                    <option>JSON</option>
                </select>
            </div>
            <div class="form-group">
                <label>Include Charts</label>
                <label>
                    <input type="checkbox" id="includeCharts" checked>
                    Add visual charts and graphs
                </label>
            </div>
            <button class="btn-primary" onclick="generateReport()">
                <i class="fas fa-file-download"></i> Generate & Download Report
            </button>
        </div>
        
        <div class="card">
            <h3>Recent Reports</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Report Name</th>
                        <th>Generated On</th>
                        <th>Type</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Student Attendance - November 2025</td>
                        <td>Dec 1, 2025</td>
                        <td>PDF</td>
                        <td><button class="btn-secondary" onclick="downloadReport('REP001')">
                            <i class="fas fa-download"></i> Download
                        </button></td>
                    </tr>
                    <tr>
                        <td>Fee Collection - Fall Semester</td>
                        <td>Nov 28, 2025</td>
                        <td>Excel</td>
                        <td><button class="btn-secondary" onclick="downloadReport('REP002')">
                            <i class="fas fa-download"></i> Download
                        </button></td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

function generateReport() {
    const reportType = document.getElementById('reportType').value;
    const format = document.getElementById('reportFormat').value;
    const startDate = document.getElementById('reportStartDate').value;
    const endDate = document.getElementById('reportEndDate').value;
    const includeCharts = document.getElementById('includeCharts').checked;
    
    // Validate dates if provided
    if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
        alert('Start date must be before end date');
        return;
    }
    
    // Simulate report generation
    console.log('Generating report:', { reportType, format, startDate, endDate, includeCharts });
    
    alert(`Generating ${reportType} in ${format} format...

Report details:
- Type: ${reportType}
- Format: ${format}
${startDate ? `- Date Range: ${startDate} to ${endDate}
` : ''}- Charts: ${includeCharts ? 'Included' : 'Not included'}

Download will start shortly.`);
}

function downloadReport(reportId) {
    // Simulate report download
    console.log('Downloading report:', reportId);
    
    const reports = [
        { id: 'REP001', name: 'Student Attendance - November 2025', type: 'PDF' },
        { id: 'REP002', name: 'Fee Collection - Fall Semester', type: 'Excel' }
    ];
    
    const report = reports.find(r => r.id === reportId);
    if (report) {
        alert(`Downloading report: ${report.name}.${report.type.toLowerCase()}\n\nIn a real implementation, this would trigger a file download.`);
    } else {
        alert('Report not found');
    }
}

function loadActivityLogs(section) {
    section.innerHTML = `
        <h2><i class="fas fa-history"></i> Activity Logs</h2>
        
        <div class="card">
            <h3>Filter Logs</h3>
            <div style="display: flex; gap: 10px; margin-bottom: 20px;">
                <select onchange="filterLogsByAction(this.value)">
                    <option value="all">All Actions</option>
                    <option value="login">Logins</option>
                    <option value="payment">Payments</option>
                    <option value="upload">Uploads</option>
                    <option value="delete">Deletions</option>
                    <option value="edit">Edits</option>
                </select>
                <select onchange="filterLogsByUser(this.value)">
                    <option value="all">All Users</option>
                    <option value="student">Students</option>
                    <option value="faculty">Faculty</option>
                    <option value="admin">Admin</option>
                </select>
                <input type="date" onchange="filterLogsByDate(this.value)">
            </div>
        </div>
        
        <div class="card">
            <h3>System Activity Log</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Timestamp</th>
                        <th>User</th>
                        <th>Role</th>
                        <th>Action</th>
                        <th>Details</th>
                        <th>IP Address</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Dec 5, 2025 10:30:45</td>
                        <td>John Doe</td>
                        <td>Student</td>
                        <td><span class="badge badge-success">Payment</span></td>
                        <td>Semester fee paid - $2,500</td>
                        <td>192.168.1.100</td>
                    </tr>
                    <tr>
                        <td>Dec 5, 2025 10:25:12</td>
                        <td>Dr. Smith</td>
                        <td>Faculty</td>
                        <td><span class="badge" style="background: blue; color: white;">Upload</span></td>
                        <td>Uploaded lecture PDF - Data Structures</td>
                        <td>192.168.1.50</td>
                    </tr>
                    <tr>
                        <td>Dec 5, 2025 10:15:33</td>
                        <td>Admin User</td>
                        <td>Admin</td>
                        <td><span class="badge badge-warning">Edit</span></td>
                        <td>Modified user permissions</td>
                        <td>192.168.1.10</td>
                    </tr>
                    <tr>
                        <td>Dec 5, 2025 09:45:21</td>
                        <td>Jane Wilson</td>
                        <td>Student</td>
                        <td><span class="badge badge-success">Login</span></td>
                        <td>Successful 2FA login</td>
                        <td>192.168.1.105</td>
                    </tr>
                    <tr>
                        <td>Dec 5, 2025 09:30:08</td>
                        <td>Unknown</td>
                        <td>-</td>
                        <td><span class="badge badge-danger">Failed Login</span></td>
                        <td>Invalid credentials attempt</td>
                        <td>203.45.67.89</td>
                    </tr>
                </tbody>
            </table>
        </div>
        
        <div class="card">
            <h3>Export Logs</h3>
            <button class="btn-primary" onclick="exportLogs()">
                <i class="fas fa-download"></i> Export All Logs (CSV)
            </button>
        </div>
    `;
}

function filterLogsByAction(action) {
    console.log('Filtering logs by action:', action);
    // In a real implementation, this would filter the logs table
}

function filterLogsByUser(userType) {
    console.log('Filtering logs by user:', userType);
    // In a real implementation, this would filter the logs table
}

function filterLogsByDate(date) {
    console.log('Filtering logs by date:', date);
    // In a real implementation, this would filter the logs table
}

function exportLogs() {
    // Simulate log export
    console.log('Exporting activity logs');
    
    alert(`Exporting ${adminData.activityLogs.length} activity logs to CSV...

File: activity_logs_${new Date().toISOString().split('T')[0]}.csv
Size: ${(adminData.activityLogs.length * 0.5).toFixed(1)} KB

In a real implementation, this would trigger a file download.`);
}

function loadNoticeBoard(section) {
    section.innerHTML = `
        <h2><i class="fas fa-clipboard-list"></i> Notice Board Management</h2>
        
        <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h3>Notice List</h3>
                <button class="btn-primary" onclick="showAddNoticeForm()">
                    <i class="fas fa-plus"></i> Post New Notice
                </button>
            </div>
            
            <div style="display: flex; gap: 10px; margin-bottom: 20px;">
                <select onchange="filterNoticesByPriority(this.value)">
                    <option value="all">All Priorities</option>
                    <option value="normal">Normal</option>
                    <option value="important">Important</option>
                    <option value="urgent">Urgent</option>
                </select>
                <select onchange="filterNoticesByAudience(this.value)">
                    <option value="all">All Audiences</option>
                    <option value="all-users">All Users</option>
                    <option value="students">Students Only</option>
                    <option value="faculty">Faculty Only</option>
                </select>
                <input type="text" placeholder="Search notices..." style="flex: 1;" onkeyup="searchNotices(this.value)">
            </div>
            
            <table class="table">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Date Posted</th>
                        <th>Priority</th>
                        <th>Audience</th>
                        <th>Expires</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Annual Tech Fest Registration</td>
                        <td>Dec 5, 2025</td>
                        <td><span class="badge badge-warning">Important</span></td>
                        <td>All Students</td>
                        <td>Dec 20, 2025</td>
                        <td>
                            <button class="btn-secondary" onclick="showEditNoticeForm('NOT001')">Edit</button>
                            <button class="btn-danger" onclick="deleteNotice('NOT001')">Delete</button>
                        </td>
                    </tr>
                    <tr>
                        <td>Mid-term Exam Schedule</td>
                        <td>Dec 4, 2025</td>
                        <td><span class="badge badge-danger">Urgent</span></td>
                        <td>All Users</td>
                        <td>-</td>
                        <td>
                            <button class="btn-secondary" onclick="showEditNoticeForm('NOT002')">Edit</button>
                            <button class="btn-danger" onclick="deleteNotice('NOT002')">Delete</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        
        <!-- Add/Edit Notice Modal -->
        <div id="noticeModal" class="modal">
            <div class="modal-content" style="max-width: 700px;">
                <span class="close" onclick="closeNoticeModal()">&times;</span>
                <h2 id="noticeModalTitle">Post New Notice</h2>
                <form id="noticeForm">
                    <input type="hidden" id="noticeId">
                    <div class="form-group">
                        <label for="noticeTitle">Notice Title</label>
                        <input type="text" id="noticeTitle" class="form-control" placeholder="Enter notice title">
                    </div>
                    <div class="form-group">
                        <label for="noticeContent">Content</label>
                        <textarea id="noticeContent" class="form-control" rows="6" placeholder="Enter notice content..."></textarea>
                    </div>
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
                        <div class="form-group">
                            <label for="noticeAudience">Target Audience</label>
                            <select id="noticeAudience" class="form-control">
                                <option value="all-users">All Users</option>
                                <option value="students">Students Only</option>
                                <option value="faculty">Faculty Only</option>
                                <option value="specific-department">Specific Department</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="noticePriority">Priority</label>
                            <select id="noticePriority" class="form-control">
                                <option value="normal">Normal</option>
                                <option value="important">Important</option>
                                <option value="urgent">Urgent</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="noticeExpiry">Expiry Date (Optional)</label>
                        <input type="date" id="noticeExpiry" class="form-control">
                    </div>
                    <button type="button" class="btn-primary" onclick="saveNotice()">Save Notice</button>
                </form>
            </div>
        </div>
    `;
}

function showAddNoticeForm() {
    document.getElementById('noticeModalTitle').textContent = 'Post New Notice';
    document.getElementById('noticeId').value = '';
    document.getElementById('noticeTitle').value = '';
    document.getElementById('noticeContent').value = '';
    document.getElementById('noticeAudience').value = 'all-users';
    document.getElementById('noticePriority').value = 'normal';
    document.getElementById('noticeExpiry').value = '';
    document.getElementById('noticeModal').classList.add('active');
}

function showEditNoticeForm(noticeId) {
    const notice = adminData.notices.find(n => n.id === noticeId);
    if (!notice) {
        alert('Notice not found');
        return;
    }
    
    document.getElementById('noticeModalTitle').textContent = 'Edit Notice';
    document.getElementById('noticeId').value = notice.id;
    document.getElementById('noticeTitle').value = notice.title;
    document.getElementById('noticeContent').value = notice.content;
    document.getElementById('noticeAudience').value = notice.audience;
    document.getElementById('noticePriority').value = notice.priority;
    document.getElementById('noticeExpiry').value = notice.expiry || '';
    
    document.getElementById('noticeModal').classList.add('active');
}

function saveNotice() {
    const noticeId = document.getElementById('noticeId').value;
    const title = document.getElementById('noticeTitle').value;
    const content = document.getElementById('noticeContent').value;
    const audience = document.getElementById('noticeAudience').value;
    const priority = document.getElementById('noticePriority').value;
    const expiry = document.getElementById('noticeExpiry').value;
    
    if (!title || !content) {
        alert('Please fill in title and content');
        return;
    }
    
    if (noticeId) {
        // Update existing notice
        const notice = adminData.notices.find(n => n.id === noticeId);
        if (notice) {
            notice.title = title;
            notice.content = content;
            notice.audience = audience;
            notice.priority = priority;
            notice.expiry = expiry || null;
            alert('Notice updated successfully!');
        }
    } else {
        // Create new notice
        const newNotice = {
            id: 'NOT' + (adminData.notices.length + 1).toString().padStart(3, '0'),
            title: title,
            content: content,
            audience: audience,
            priority: priority,
            date: new Date().toISOString().split('T')[0],
            expiry: expiry || null
        };
        adminData.notices.push(newNotice);
        alert('Notice posted successfully!');
    }
    
    closeNoticeModal();
    // Refresh the notices section
    const section = document.getElementById('adminNoticesSection');
    if (section) {
        loadNoticeBoard(section);
    }
}

function postNotice() {
    const title = document.getElementById('noticeTitle').value;
    const content = document.getElementById('noticeContent').value;
    
    if (!title || !content) {
        alert('Please fill in title and content');
        return;
    }
    
    // Create new notice
    const newNotice = {
        id: 'NOT' + (adminData.notices.length + 1).toString().padStart(3, '0'),
        title: title,
        content: content,
        audience: 'all-users',
        priority: 'normal',
        date: new Date().toISOString().split('T')[0]
    };
    adminData.notices.push(newNotice);
    
    alert('Notice posted successfully!');
    document.getElementById('noticeTitle').value = '';
    document.getElementById('noticeContent').value = '';
    
    // Refresh the notices section
    const section = document.getElementById('adminNoticesSection');
    if (section) {
        loadNoticeBoard(section);
    }
}

function closeNoticeModal() {
    document.getElementById('noticeModal').classList.remove('active');
}

function filterNoticesByPriority(priority) {
    console.log('Filtering notices by priority:', priority);
    // In a real implementation, this would filter the notice table
}

function filterNoticesByAudience(audience) {
    console.log('Filtering notices by audience:', audience);
    // In a real implementation, this would filter the notice table
}

function searchNotices(query) {
    console.log('Searching notices:', query);
    // In a real implementation, this would filter the notice table
}

function deleteNotice(noticeId) {
    if (confirm('Delete this notice?')) {
        const noticeIndex = adminData.notices.findIndex(n => n.id === noticeId);
        if (noticeIndex !== -1) {
            adminData.notices.splice(noticeIndex, 1);
            alert('Notice deleted successfully');
            
            // Refresh the notices section
            const section = document.getElementById('adminNoticesSection');
            if (section) {
                loadNoticeBoard(section);
            }
        }
    }
}

function loadAssignmentManagement(section) {
    section.innerHTML = `
        <h2><i class="fas fa-tasks"></i> Assignment Management</h2>
        
        <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h3>Assignment List</h3>
                <button class="btn-primary" onclick="showAddAssignmentForm()">
                    <i class="fas fa-plus"></i> Create New Assignment
                </button>
            </div>
            
            <div style="display: flex; gap: 10px; margin-bottom: 20px;">
                <select onchange="filterAssignmentsByCourse(this.value)">
                    <option value="all">All Courses</option>
                    <option value="cs101">CS101 - Intro to Computer Science</option>
                    <option value="math201">MATH201 - Calculus II</option>
                </select>
                <select onchange="filterAssignmentsByStatus(this.value)">
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="expired">Expired</option>
                </select>
                <input type="text" placeholder="Search assignments..." style="flex: 1;" onkeyup="searchAssignments(this.value)">
            </div>
            
            <table class="table">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Course</th>
                        <th>Due Date</th>
                        <th>Submissions</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Binary Tree Implementation</td>
                        <td>CS101</td>
                        <td>Dec 10, 2025</td>
                        <td>45/120</td>
                        <td><span class="badge badge-warning">Active</span></td>
                        <td>
                            <button class="btn-secondary" onclick="showEditAssignmentForm('ASG001')">Edit</button>
                            <button class="btn-danger" onclick="deleteAssignment('ASG001')">Delete</button>
                        </td>
                    </tr>
                    <tr>
                        <td>Database Design Project</td>
                        <td>CS101</td>
                        <td>Dec 5, 2025</td>
                        <td>110/120</td>
                        <td><span class="badge badge-success">Completed</span></td>
                        <td>
                            <button class="btn-secondary" onclick="showEditAssignmentForm('ASG002')">Edit</button>
                            <button class="btn-danger" onclick="deleteAssignment('ASG002')">Delete</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        
        <!-- Add/Edit Assignment Modal -->
        <div id="assignmentModal" class="modal">
            <div class="modal-content" style="max-width: 700px;">
                <span class="close" onclick="closeAssignmentModal()">&times;</span>
                <h2 id="assignmentModalTitle">Create New Assignment</h2>
                <form id="assignmentForm">
                    <input type="hidden" id="assignmentId">
                    <div class="form-group">
                        <label for="assignmentTitle">Assignment Title</label>
                        <input type="text" id="assignmentTitle" class="form-control" placeholder="Enter assignment title">
                    </div>
                    <div class="form-group">
                        <label for="assignmentCourse">Course</label>
                        <select id="assignmentCourse" class="form-control">
                            <option value="cs101">CS101 - Introduction to Computer Science</option>
                            <option value="math201">MATH201 - Calculus II</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="assignmentDescription">Description</label>
                        <textarea id="assignmentDescription" class="form-control" rows="4" placeholder="Enter assignment description"></textarea>
                    </div>
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
                        <div class="form-group">
                            <label for="assignmentDueDate">Due Date</label>
                            <input type="date" id="assignmentDueDate" class="form-control">
                        </div>
                        <div class="form-group">
                            <label for="assignmentMaxMarks">Maximum Marks</label>
                            <input type="number" id="assignmentMaxMarks" class="form-control" placeholder="Enter maximum marks">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="assignmentInstructions">Submission Instructions</label>
                        <textarea id="assignmentInstructions" class="form-control" rows="3" placeholder="Enter submission instructions"></textarea>
                    </div>
                    <button type="button" class="btn-primary" onclick="saveAssignment()">Save Assignment</button>
                </form>
            </div>
        </div>
    `;
}

function loadCourseManagement(section) {
    section.innerHTML = `
        <h2><i class="fas fa-book"></i> Course Management</h2>
        
        <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h3>Course List</h3>
                <button class="btn-primary" onclick="showAddCourseForm()">
                    <i class="fas fa-plus"></i> Add New Course
                </button>
            </div>
            
            <div class="form-group" style="margin-bottom: 20px;">
                <input type="text" placeholder="Search courses..." style="width: 100%;" onkeyup="searchCourses(this.value)">
            </div>
            
            <table class="table">
                <thead>
                    <tr>
                        <th>Course Code</th>
                        <th>Course Name</th>
                        <th>Department</th>
                        <th>Credits</th>
                        <th>Faculty</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>CS101</td>
                        <td>Introduction to Computer Science</td>
                        <td>Computer Science</td>
                        <td>3</td>
                        <td>Dr. Smith</td>
                        <td>
                            <button class="btn-secondary" onclick="showEditCourseForm('CS101')">Edit</button>
                            <button class="btn-danger" onclick="deleteCourse('CS101')">Delete</button>
                        </td>
                    </tr>
                    <tr>
                        <td>MATH201</td>
                        <td>Calculus II</td>
                        <td>Mathematics</td>
                        <td>4</td>
                        <td>Prof. Johnson</td>
                        <td>
                            <button class="btn-secondary" onclick="showEditCourseForm('MATH201')">Edit</button>
                            <button class="btn-danger" onclick="deleteCourse('MATH201')">Delete</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        
        <!-- Add/Edit Course Modal -->
        <div id="courseModal" class="modal">
            <div class="modal-content" style="max-width: 600px;">
                <span class="close" onclick="closeCourseModal()">&times;</span>
                <h2 id="courseModalTitle">Add New Course</h2>
                <form id="courseForm">
                    <input type="hidden" id="courseId">
                    <div class="form-group">
                        <label for="courseCode">Course Code</label>
                        <input type="text" id="courseCode" class="form-control" placeholder="e.g., CS101">
                    </div>
                    <div class="form-group">
                        <label for="courseName">Course Name</label>
                        <input type="text" id="courseName" class="form-control" placeholder="Enter course name">
                    </div>
                    <div class="form-group">
                        <label for="courseDepartment">Department</label>
                        <select id="courseDepartment" class="form-control">
                            <option value="computer-science">Computer Science</option>
                            <option value="mathematics">Mathematics</option>
                            <option value="physics">Physics</option>
                            <option value="chemistry">Chemistry</option>
                            <option value="biology">Biology</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="courseCredits">Credits</label>
                        <input type="number" id="courseCredits" class="form-control" min="1" max="6" placeholder="Enter credits">
                    </div>
                    <div class="form-group">
                        <label for="courseFaculty">Assigned Faculty</label>
                        <select id="courseFaculty" class="form-control">
                            <option value="dr-smith">Dr. Smith</option>
                            <option value="prof-johnson">Prof. Johnson</option>
                            <option value="dr-williams">Dr. Williams</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="courseDescription">Description</label>
                        <textarea id="courseDescription" class="form-control" rows="3" placeholder="Enter course description"></textarea>
                    </div>
                    <button type="button" class="btn-primary" onclick="saveCourse()">Save Course</button>
                </form>
            </div>
        </div>
    `;
}

function loadEventManagement(section) {
    section.innerHTML = `
        <h2><i class="fas fa-calendar-alt"></i> Event Management</h2>
        
        <div class="card">
            <h3>Create Live Event</h3>
            <div class="form-group">
                <label>Event Name</label>
                <input type="text" id="eventName" placeholder="e.g., Tech Fest 2025">
            </div>
            <div class="form-group">
                <label>Event Type</label>
                <select id="eventType">
                    <option>Festival</option>
                    <option>Seminar</option>
                    <option>Workshop</option>
                    <option>Sports Event</option>
                    <option>Cultural Event</option>
                </select>
            </div>
            <div class="form-group">
                <label>Date & Time</label>
                <input type="datetime-local" id="eventDateTime">
            </div>
            <div class="form-group">
                <label>Venue</label>
                <input type="text" id="eventVenue" placeholder="Location or streaming URL">
            </div>
            <div class="form-group">
                <label>Enable Live Streaming</label>
                <label>
                    <input type="checkbox" id="enableStreaming">
                    Stream this event live
                </label>
            </div>
            <button class="btn-primary" onclick="createEvent()">
                <i class="fas fa-plus"></i> Create Event
            </button>
        </div>
        
        <div class="card">
            <h3>Upcoming Events</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Event</th>
                        <th>Type</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Annual Tech Fest</td>
                        <td>Festival</td>
                        <td>Dec 15, 2025</td>
                        <td><span class="badge badge-success">Scheduled</span></td>
                        <td>
                            <button class="btn-primary" onclick="startLiveStream('EVT001')">
                                <i class="fas fa-broadcast-tower"></i> Go Live
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

function createEvent() {
    const eventName = document.getElementById('eventName').value;
    const eventType = document.getElementById('eventType').value;
    const eventDateTime = document.getElementById('eventDateTime').value;
    const eventVenue = document.getElementById('eventVenue').value;
    const enableStreaming = document.getElementById('enableStreaming').checked;
    
    // Validate event name
    if (!eventName || eventName.trim().length < 5) {
        alert('Please enter an event name (minimum 5 characters)');
        return;
    }
    
    // Validate event type
    if (!eventType) {
        alert('Please select an event type');
        return;
    }
    
    // Validate date/time
    if (!eventDateTime) {
        alert('Please select a date and time for the event');
        return;
    }
    
    // Validate venue
    if (!eventVenue || eventVenue.trim().length < 5) {
        alert('Please enter a venue or streaming URL (minimum 5 characters)');
        return;
    }
    
    // Check if event date is in the future
    if (new Date(eventDateTime) < new Date()) {
        alert('Event date must be in the future');
        return;
    }
    
    alert(`Event created: ${eventName}

Details:
- Type: ${eventType}
- Date/Time: ${eventDateTime}
- Venue: ${eventVenue}
- Streaming: ${enableStreaming ? 'Enabled' : 'Disabled'}`);
}

function startLiveStream(eventId) {
    alert('Starting live stream for event: ' + eventId);
}

// Assignment Management Functions
function showAddAssignmentForm() {
    document.getElementById('assignmentModalTitle').textContent = 'Create New Assignment';
    document.getElementById('assignmentId').value = '';
    document.getElementById('assignmentTitle').value = '';
    document.getElementById('assignmentCourse').value = 'cs101';
    document.getElementById('assignmentDescription').value = '';
    document.getElementById('assignmentDueDate').value = '';
    document.getElementById('assignmentMaxMarks').value = '';
    document.getElementById('assignmentInstructions').value = '';
    document.getElementById('assignmentModal').classList.add('active');
}

function showEditAssignmentForm(assignmentId) {
    const assignment = adminData.assignments.find(a => a.id === assignmentId);
    if (!assignment) {
        alert('Assignment not found');
        return;
    }
    
    document.getElementById('assignmentModalTitle').textContent = 'Edit Assignment';
    document.getElementById('assignmentId').value = assignment.id;
    document.getElementById('assignmentTitle').value = assignment.title;
    document.getElementById('assignmentCourse').value = assignment.course.toLowerCase().replace(' ', '-');
    document.getElementById('assignmentDescription').value = '';
    document.getElementById('assignmentDueDate').value = assignment.dueDate;
    document.getElementById('assignmentMaxMarks').value = '100';
    document.getElementById('assignmentInstructions').value = '';
    
    document.getElementById('assignmentModal').classList.add('active');
}

function saveAssignment() {
    const assignmentId = document.getElementById('assignmentId').value;
    const assignmentTitle = document.getElementById('assignmentTitle').value;
    const assignmentCourse = document.getElementById('assignmentCourse').value;
    const assignmentDescription = document.getElementById('assignmentDescription').value;
    const assignmentDueDate = document.getElementById('assignmentDueDate').value;
    const assignmentMaxMarks = document.getElementById('assignmentMaxMarks').value;
    const assignmentInstructions = document.getElementById('assignmentInstructions').value;
    
    if (!assignmentTitle || !assignmentCourse || !assignmentDueDate) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Validate date
    if (new Date(assignmentDueDate) < new Date()) {
        alert('Due date must be in the future');
        return;
    }
    
    if (assignmentId) {
        // Update existing assignment
        const assignment = adminData.assignments.find(a => a.id === assignmentId);
        if (assignment) {
            assignment.title = assignmentTitle;
            assignment.course = assignmentCourse.toUpperCase();
            assignment.description = assignmentDescription;
            assignment.dueDate = assignmentDueDate;
            assignment.maxMarks = assignmentMaxMarks || 100;
            assignment.instructions = assignmentInstructions;
            alert('Assignment updated successfully');
        }
    } else {
        // Create new assignment
        const newAssignment = {
            id: 'ASG' + (adminData.assignments.length + 1).toString().padStart(3, '0'),
            title: assignmentTitle,
            course: assignmentCourse.toUpperCase(),
            description: assignmentDescription,
            dueDate: assignmentDueDate,
            maxMarks: assignmentMaxMarks || 100,
            instructions: assignmentInstructions,
            submissions: 0,
            totalStudents: 120,
            status: 'active'
        };
        adminData.assignments.push(newAssignment);
        alert('Assignment created successfully');
    }
    
    closeAssignmentModal();
    // Refresh the assignments section
    const section = document.getElementById('adminAssignmentsSection');
    if (section) {
        loadAssignmentManagement(section);
    }
}

function deleteAssignment(assignmentId) {
    if (confirm(`Are you sure you want to delete assignment ${assignmentId}? This action cannot be undone.`)) {
        const assignmentIndex = adminData.assignments.findIndex(a => a.id === assignmentId);
        if (assignmentIndex !== -1) {
            adminData.assignments.splice(assignmentIndex, 1);
            alert('Assignment deleted successfully');
            
            // Refresh the assignments section
            const section = document.getElementById('adminAssignmentsSection');
            if (section) {
                loadAssignmentManagement(section);
            }
        }
    }
}

function closeAssignmentModal() {
    document.getElementById('assignmentModal').classList.remove('active');
}

function filterAssignmentsByCourse(course) {
    console.log('Filtering assignments by course:', course);
    // In a real implementation, this would filter the assignment table
}

function filterAssignmentsByStatus(status) {
    console.log('Filtering assignments by status:', status);
    // In a real implementation, this would filter the assignment table
}

function searchAssignments(query) {
    console.log('Searching assignments:', query);
    // In a real implementation, this would filter the assignment table
}

// Course Management Functions
function showAddCourseForm() {
    document.getElementById('courseModalTitle').textContent = 'Add New Course';
    document.getElementById('courseId').value = '';
    document.getElementById('courseCode').value = '';
    document.getElementById('courseName').value = '';
    document.getElementById('courseDepartment').value = 'computer-science';
    document.getElementById('courseCredits').value = '';
    document.getElementById('courseFaculty').value = 'dr-smith';
    document.getElementById('courseDescription').value = '';
    document.getElementById('courseModal').classList.add('active');
}

function showEditCourseForm(courseId) {
    const course = adminData.courses.find(c => c.id === courseId);
    if (!course) {
        alert('Course not found');
        return;
    }
    
    document.getElementById('courseModalTitle').textContent = 'Edit Course';
    document.getElementById('courseId').value = course.id;
    document.getElementById('courseCode').value = course.code;
    document.getElementById('courseName').value = course.name;
    document.getElementById('courseDepartment').value = course.department;
    document.getElementById('courseCredits').value = course.credits;
    document.getElementById('courseFaculty').value = course.faculty.toLowerCase().replace(' ', '-').replace('.', '');
    document.getElementById('courseDescription').value = '';
    
    document.getElementById('courseModal').classList.add('active');
}

function saveCourse() {
    const courseId = document.getElementById('courseId').value;
    const courseCode = document.getElementById('courseCode').value;
    const courseName = document.getElementById('courseName').value;
    const courseDepartment = document.getElementById('courseDepartment').value;
    const courseCredits = document.getElementById('courseCredits').value;
    const courseFaculty = document.getElementById('courseFaculty').value;
    const courseDescription = document.getElementById('courseDescription').value;
    
    if (!courseCode || !courseName || !courseCredits) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Validate credits
    if (isNaN(courseCredits) || courseCredits < 1 || courseCredits > 6) {
        alert('Credits must be a number between 1 and 6');
        return;
    }
    
    // Map faculty value to name
    const facultyNames = {
        'dr-smith': 'Dr. Smith',
        'prof-johnson': 'Prof. Johnson',
        'dr-williams': 'Dr. Williams'
    };
    
    if (courseId) {
        // Update existing course
        const course = adminData.courses.find(c => c.id === courseId);
        if (course) {
            course.code = courseCode;
            course.name = courseName;
            course.department = courseDepartment;
            course.credits = parseInt(courseCredits);
            course.faculty = facultyNames[courseFaculty] || courseFaculty;
            course.description = courseDescription;
            alert('Course updated successfully');
        }
    } else {
        // Create new course
        const newCourse = {
            id: courseCode,
            code: courseCode,
            name: courseName,
            department: courseDepartment,
            credits: parseInt(courseCredits),
            faculty: facultyNames[courseFaculty] || courseFaculty,
            description: courseDescription
        };
        adminData.courses.push(newCourse);
        alert('Course added successfully');
    }
    
    closeCourseModal();
    // Refresh the courses section
    const section = document.getElementById('adminCoursesSection');
    if (section) {
        loadCourseManagement(section);
    }
}

function deleteCourse(courseId) {
    if (confirm(`Are you sure you want to delete course ${courseId}? This action cannot be undone.`)) {
        const courseIndex = adminData.courses.findIndex(c => c.id === courseId);
        if (courseIndex !== -1) {
            adminData.courses.splice(courseIndex, 1);
            alert('Course deleted successfully');
            
            // Refresh the courses section
            const section = document.getElementById('adminCoursesSection');
            if (section) {
                loadCourseManagement(section);
            }
        }
    }
}

function closeCourseModal() {
    document.getElementById('courseModal').classList.remove('active');
}

function searchCourses(query) {
    console.log('Searching courses:', query);
    // In a real implementation, this would filter the course table
}

function loadCertificateGenerator(section) {
    section.innerHTML = `
        <h2><i class="fas fa-certificate"></i> Certificate Generator</h2>
        
        <div class="card">
            <h3>Generate Certificate</h3>
            <div class="form-group">
                <label>Certificate Type</label>
                <select id="certificateType">
                    <option>Course Completion</option>
                    <option>Participation</option>
                    <option>Achievement</option>
                    <option>Internship</option>
                    <option>Event Winner</option>
                </select>
            </div>
            <div class="form-group">
                <label>Recipient Name</label>
                <input type="text" id="recipientName" placeholder="Enter student name">
            </div>
            <div class="form-group">
                <label>Course/Event Name</label>
                <input type="text" id="courseName" placeholder="e.g., Data Structures">
            </div>
            <div class="form-group">
                <label>Issue Date</label>
                <input type="date" id="issueDate">
            </div>
            <div class="form-group">
                <label>Template Design</label>
                <select id="templateDesign">
                    <option>Professional Blue</option>
                    <option>Elegant Gold</option>
                    <option>Modern Minimal</option>
                    <option>Classic Formal</option>
                </select>
            </div>
            <button class="btn-primary" onclick="generateCertificate()">
                <i class="fas fa-file-pdf"></i> Generate Certificate
            </button>
        </div>
        
        <div class="card">
            <h3>Bulk Certificate Generation</h3>
            <div class="form-group">
                <label>Upload Excel File (Name, Course, Date)</label>
                <input type="file" accept=".xlsx,.csv">
            </div>
            <button class="btn-primary" onclick="generateBulkCertificates()">
                <i class="fas fa-file-excel"></i> Generate Bulk Certificates
            </button>
        </div>
        
        <div class="card">
            <h3>Recent Certificates</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Recipient</th>
                        <th>Type</th>
                        <th>Course/Event</th>
                        <th>Generated On</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>John Doe</td>
                        <td>Course Completion</td>
                        <td>Data Structures</td>
                        <td>Dec 1, 2025</td>
                        <td><button class="btn-secondary" onclick="downloadCertificate('CERT001')">
                            <i class="fas fa-download"></i> Download
                        </button></td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

function generateCertificate() {
    const name = document.getElementById('recipientName').value;
    const course = document.getElementById('courseName').value;
    const type = document.getElementById('certificateType').value;
    const date = document.getElementById('issueDate').value;
    const template = document.getElementById('templateDesign').value;
    
    if (!name || !course) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Simulate certificate generation
    console.log('Generating certificate:', { name, course, type, date, template });
    
    alert(`Certificate generated for ${name}

Details:
- Type: ${type}
- Course/Event: ${course}
- Issue Date: ${date || 'Today'}
- Template: ${template}

In a real implementation, this would generate and download a PDF certificate.`);
    
    // Clear form
    document.getElementById('recipientName').value = '';
    document.getElementById('courseName').value = '';
}

function generateBulkCertificates() {
    const fileInput = document.querySelector('#certificateGeneratorSection input[type="file"]');
    if (!fileInput || !fileInput.files.length) {
        alert('Please upload an Excel or CSV file');
        return;
    }
    
    const file = fileInput.files[0];
    const fileName = file.name;
    const fileSize = (file.size / 1024).toFixed(1); // in KB
    
    // Simulate bulk processing
    console.log('Processing bulk certificates:', fileName);
    
    alert(`Processing bulk certificate generation...

File: ${fileName}
Size: ${fileSize} KB

In a real implementation, this would process the file and generate multiple certificates.`);
}

function downloadCertificate(certId) {
    // Simulate certificate download
    console.log('Downloading certificate:', certId);
    
    alert(`Downloading certificate ${certId}...

File: certificate_${certId}.pdf
Size: 150 KB

In a real implementation, this would trigger a PDF download.`);
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
