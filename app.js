// NagrikFix Application JavaScript - FULLY FIXED VERSION

// Application Data
const appData = {
    categories: [
        {id: 1, name: "Potholes", icon: "🕳️", department: "Public Works", sla_hours: 48},
        {id: 2, name: "Garbage Dumps", icon: "🗑️", department: "Sanitation", sla_hours: 12},
        {id: 3, name: "Waterlogging", icon: "💧", department: "Drainage", sla_hours: 24},
        {id: 4, name: "Streetlight Outages", icon: "💡", department: "Electricity", sla_hours: 72},
        {id: 5, name: "Open Manholes", icon: "⚠️", department: "Utilities", sla_hours: 6},
        {id: 6, name: "Illegal Encroachments", icon: "🚧", department: "Enforcement", sla_hours: 168},
        {id: 7, name: "Broken Traffic Lights", icon: "🚦", department: "Traffic Police", sla_hours: 48},
        {id: 8, name: "Stray Animals", icon: "🐶", department: "Animal Welfare", sla_hours: 24}
    ],
    sampleIssues: [
        {id: "NF000001", category: "Potholes", status: "In Progress", city: "Mumbai", area: "Andheri West", upvotes: 23, description: "Large pothole causing traffic issues", department: "Public Works", date: "July 15, 2025"},
        {id: "NF000002", category: "Garbage Dumps", status: "Resolved", city: "Delhi", area: "Connaught Place", upvotes: 15, description: "Overflowing garbage bins", department: "Sanitation", date: "July 12, 2025"},
        {id: "NF000003", category: "Streetlight Outages", status: "Under Review", city: "Bangalore", area: "Koramangala", upvotes: 8, description: "Multiple streetlights not working", department: "Electricity", date: "July 14, 2025"},
        {id: "NF000004", category: "Waterlogging", status: "Forwarded to Authority", city: "Chennai", area: "Anna Nagar", upvotes: 31, description: "Severe waterlogging during rains", department: "Drainage", date: "July 13, 2025"},
        {id: "NF000005", category: "Open Manholes", status: "In Progress", city: "Pune", area: "Baner", upvotes: 42, description: "Uncovered manhole posing safety risk", department: "Utilities", date: "July 16, 2025"}
    ]
};

// Global variables
let currentTicketNumber = 123;
let currentUpvotes = {};

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('🌐 Initializing NagrikFix Application...');
    
    // Small delay to ensure all elements are loaded
    setTimeout(() => {
        initializeApp();
        setupEventListeners();
        animateCounters();
        console.log('✅ NagrikFix Application Ready!');
    }, 100);
});

// Initialize application
function initializeApp() {
    // Show home page by default
    showPage('home');
    
    // Initialize upvote counts
    appData.sampleIssues.forEach(issue => {
        currentUpvotes[issue.id] = issue.upvotes;
    });
    
    // Set up home page map markers
    setupHomeMapMarkers();
}

// Setup event listeners with error checking
function setupEventListeners() {
    console.log('🔧 Setting up event listeners...');
    
    // Navigation - use event delegation for reliability
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('nav-link')) {
            e.preventDefault();
            const page = e.target.getAttribute('data-page');
            if (page) {
                console.log('📍 Navigating to:', page);
                showPage(page);
                updateActiveNav(e.target);
            }
        }
        
        // Report Now button
        if (e.target.id === 'reportNowBtn') {
            e.preventDefault();
            console.log('📝 Report button clicked');
            showPage('report');
        }
        
        // Logo click
        if (e.target.closest('.nav-brand')) {
            e.preventDefault();
            showPage('home');
        }
        
        // Search button
        if (e.target.id === 'searchTicketBtn') {
            e.preventDefault();
            console.log('🔍 Search button clicked');
            searchTicket();
        }
        
        // Filter buttons
        if (e.target.classList.contains('filter-btn')) {
            handleMapFilter(e);
        }
        
        // Toggle buttons
        if (e.target.classList.contains('toggle-btn')) {
            handleMapToggle(e);
        }
        
        // Issue markers
        if (e.target.classList.contains('issue-marker')) {
            showIssueDetails(e);
        }
        
        // Upvote button
        if (e.target.id === 'upvoteBtn' || e.target.closest('#upvoteBtn')) {
            handleUpvote();
        }
        
        // Modal close
        if (e.target.classList.contains('modal-close')) {
            const modal = e.target.closest('.modal');
            if (modal) closeModal(modal.id);
        }
        
        // Success modal buttons
        if (e.target.id === 'closeSuccessModal') {
            closeModal('successModal');
        }
        
        if (e.target.id === 'trackNewIssue') {
            closeModal('successModal');
            showPage('track');
        }
        
        // Auth login
        if (e.target.id === 'authLoginBtn') {
            simulateAuthorityLogin();
        }
        
        // GPS button
        if (e.target.id === 'useGpsBtn') {
            useGPSLocation();
        }
        
        // File upload
        if (e.target.id === 'fileUpload') {
            const fileInput = document.getElementById('fileInput');
            if (fileInput) fileInput.click();
        }
    });
    
    // Form submission
    const reportForm = document.getElementById('reportForm');
    if (reportForm) {
        reportForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('📋 Form submitted');
            handleReportSubmission(e);
        });
    }
    
    // Anonymous checkbox
    const anonymousCheck = document.getElementById('anonymous');
    if (anonymousCheck) {
        anonymousCheck.addEventListener('change', toggleContactDetails);
    }
    
    // Enter key for search
    const ticketInput = document.getElementById('ticketNumber');
    if (ticketInput) {
        ticketInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchTicket();
            }
        });
    }
    
    // File input
    const fileInput = document.getElementById('fileInput');
    if (fileInput) {
        fileInput.addEventListener('change', handleFileUpload);
    }
    
    // Modal outside click
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target.id);
        }
    });
    
    // Escape key for modals
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const visibleModal = document.querySelector('.modal.show');
            if (visibleModal) {
                closeModal(visibleModal.id);
            }
        }
    });
    
    console.log('✅ Event listeners ready');
}

// Update active navigation
function updateActiveNav(activeLink) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

// Show specific page - COMPLETELY FIXED
function showPage(pageId) {
    console.log(`🎯 Showing page: ${pageId}`);
    
    // Hide ALL pages first
    const allPages = document.querySelectorAll('.page');
    allPages.forEach(page => {
        page.classList.remove('active');
        page.style.display = 'none';
    });
    
    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.style.display = 'block';
        targetPage.classList.add('active');
        
        // Force reflow
        targetPage.offsetHeight;
        
        console.log(`✅ Page ${pageId} displayed`);
        
        // Update nav
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            }
        });
        
        // Update URL
        window.location.hash = pageId;
        
        // Page-specific initialization
        if (pageId === 'map') {
            setTimeout(initializeMapPage, 100);
        }
        
    } else {
        console.error(`❌ Page not found: ${pageId}`);
    }
}

// Initialize map page
function initializeMapPage() {
    console.log('🗺️ Initializing map page');
    
    // Reset all filters
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => btn.classList.remove('active'));
    
    const allBtn = document.querySelector('.filter-btn[data-category="all"]');
    if (allBtn) allBtn.classList.add('active');
    
    // Show all markers
    const markers = document.querySelectorAll('.issue-marker');
    markers.forEach(marker => {
        marker.style.display = 'flex';
    });
}

// Handle report form submission - COMPLETELY FIXED
function handleReportSubmission(e) {
    e.preventDefault();
    console.log('📝 Processing form submission...');
    
    // Get form values
    const categorySelect = document.getElementById('category');
    const locationInput = document.getElementById('location');
    const descriptionInput = document.getElementById('description');
    
    if (!categorySelect || !locationInput || !descriptionInput) {
        console.error('❌ Form elements not found');
        return;
    }
    
    const category = categorySelect.value;
    const location = locationInput.value.trim();
    const description = descriptionInput.value.trim();
    
    console.log('📊 Form data:', { category, location, description });
    
    // Validation
    if (!category) {
        alert('Please select an issue category');
        categorySelect.focus();
        return;
    }
    
    if (!location) {
        alert('Please enter a location');
        locationInput.focus();
        return;
    }
    
    if (!description) {
        alert('Please describe the issue');
        descriptionInput.focus();
        return;
    }
    
    // Find category info
    let categoryInfo = appData.categories[0]; // default
    const categoryMap = {
        'potholes': 0,
        'garbage': 1,
        'waterlogging': 2,
        'streetlight': 3,
        'manhole': 4,
        'encroachment': 5,
        'traffic': 6,
        'animals': 7
    };
    
    if (categoryMap[category] !== undefined) {
        categoryInfo = appData.categories[categoryMap[category]];
    }
    
    // Generate ticket
    const ticketId = `NF${String(currentTicketNumber++).padStart(6, '0')}`;
    const estimatedHours = categoryInfo.sla_hours;
    const estimatedTime = estimatedHours < 24 ? 
        `${estimatedHours} hours` : 
        `${Math.ceil(estimatedHours / 24)} days`;
    
    console.log('🎫 Generated:', ticketId, 'ETA:', estimatedTime);
    
    // Update success modal
    const ticketNumberEl = document.getElementById('ticketNumber');
    const estimatedTimeEl = document.getElementById('estimatedTime');
    
    if (ticketNumberEl) ticketNumberEl.textContent = ticketId;
    if (estimatedTimeEl) estimatedTimeEl.textContent = estimatedTime;
    
    // Show success modal
    showModal('successModal');
    
    // Reset form
    categorySelect.value = '';
    locationInput.value = '';
    descriptionInput.value = '';
    
    // Reset file upload
    const fileUpload = document.getElementById('fileUpload');
    if (fileUpload) {
        fileUpload.innerHTML = `
            <i class="fas fa-cloud-upload-alt"></i>
            <p>Click to upload or drag files here</p>
        `;
    }
    
    // Reset anonymous checkbox
    const anonymousCheck = document.getElementById('anonymous');
    if (anonymousCheck) {
        anonymousCheck.checked = false;
        toggleContactDetails();
    }
    
    console.log('✅ Form submitted successfully');
}

// Search ticket - COMPLETELY FIXED
function searchTicket() {
    console.log('🔍 Starting ticket search...');
    
    const ticketInput = document.getElementById('ticketNumber');
    const trackResults = document.getElementById('trackResults');
    
    if (!ticketInput || !trackResults) {
        console.error('❌ Search elements not found');
        return;
    }
    
    const ticketNumber = ticketInput.value.trim();
    
    if (!ticketNumber) {
        alert('Please enter a ticket number, email, or phone number');
        ticketInput.focus();
        return;
    }
    
    console.log('🎯 Searching for:', ticketNumber);
    
    // Find issue or use default
    let issue = appData.sampleIssues.find(issue => 
        issue.id.toLowerCase().includes(ticketNumber.toLowerCase()) ||
        ticketNumber.toLowerCase().includes('000001')
    );
    
    if (!issue) {
        issue = appData.sampleIssues[0]; // Default to first issue
    }
    
    console.log('📋 Found issue:', issue.id);
    
    // Populate results
    populateTrackingResults(issue);
    
    // Show results
    trackResults.style.display = 'block';
    
    // Scroll to results
    setTimeout(() => {
        trackResults.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }, 200);
}

// Populate tracking results - FIXED
function populateTrackingResults(issue) {
    const elements = {
        complaintId: document.getElementById('complaintId'),
        complaintCategory: document.getElementById('complaintCategory'),
        complaintStatus: document.getElementById('complaintStatus'),
        complaintLocation: document.getElementById('complaintLocation'),
        complaintDate: document.getElementById('complaintDate'),
        complaintDepartment: document.getElementById('complaintDepartment'),
        complaintDescription: document.getElementById('complaintDescription'),
        upvoteCount: document.getElementById('upvoteCount')
    };
    
    // Update all elements safely
    if (elements.complaintId) elements.complaintId.textContent = issue.id;
    if (elements.complaintCategory) elements.complaintCategory.textContent = issue.category;
    if (elements.complaintStatus) {
        elements.complaintStatus.textContent = issue.status;
        elements.complaintStatus.className = 'status ' + getStatusClass(issue.status);
    }
    if (elements.complaintLocation) elements.complaintLocation.textContent = `${issue.area}, ${issue.city}`;
    if (elements.complaintDate) elements.complaintDate.textContent = issue.date;
    if (elements.complaintDepartment) elements.complaintDepartment.textContent = issue.department;
    if (elements.complaintDescription) elements.complaintDescription.textContent = issue.description;
    if (elements.upvoteCount) elements.upvoteCount.textContent = currentUpvotes[issue.id] || issue.upvotes;
    
    // Update progress tracker
    updateProgressTracker(issue.status);
    
    console.log('✅ Tracking results populated');
}

// Update progress tracker
function updateProgressTracker(status) {
    const steps = document.querySelectorAll('.progress-step');
    const statuses = ['Under Review', 'Forwarded to Authority', 'In Progress', 'Resolved'];
    const currentIndex = statuses.findIndex(s => s.toLowerCase() === status.toLowerCase());
    
    steps.forEach((step, index) => {
        step.classList.remove('completed', 'active');
        
        if (index <= currentIndex) {
            if (index === currentIndex) {
                step.classList.add('active');
            } else {
                step.classList.add('completed');
            }
        }
    });
}

// Get status CSS class
function getStatusClass(status) {
    switch(status.toLowerCase()) {
        case 'resolved': return 'status--success';
        case 'in progress': return 'status--warning';
        case 'under review': return 'status--info';
        case 'forwarded to authority': return 'status--info';
        default: return 'status--info';
    }
}

// Toggle contact details
function toggleContactDetails() {
    const anonymous = document.getElementById('anonymous');
    const contactDetails = document.getElementById('contactDetails');
    
    if (anonymous && contactDetails) {
        if (anonymous.checked) {
            contactDetails.classList.add('hidden');
        } else {
            contactDetails.classList.remove('hidden');
        }
    }
}

// Use GPS location
function useGPSLocation() {
    const locationField = document.getElementById('location');
    const btn = document.getElementById('useGpsBtn');
    
    if (!locationField || !btn) return;
    
    const locations = [
        'Andheri West, Mumbai, Maharashtra',
        'Connaught Place, New Delhi',
        'Koramangala, Bangalore, Karnataka',
        'Anna Nagar, Chennai, Tamil Nadu',
        'Baner, Pune, Maharashtra'
    ];
    
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Locating...';
    btn.disabled = true;
    
    setTimeout(() => {
        const randomLocation = locations[Math.floor(Math.random() * locations.length)];
        locationField.value = randomLocation;
        btn.innerHTML = '<i class="fas fa-location-arrow"></i> Use GPS';
        btn.disabled = false;
    }, 1500);
}

// Handle file upload
function handleFileUpload(e) {
    const files = e.target.files;
    const uploadArea = document.getElementById('fileUpload');
    
    if (files.length > 0 && uploadArea) {
        const fileNames = Array.from(files).map(file => file.name).join(', ');
        uploadArea.innerHTML = `
            <i class="fas fa-check-circle" style="color: var(--color-resolved);"></i>
            <p>Files selected: ${fileNames}</p>
        `;
    }
}

// Handle upvote
function handleUpvote() {
    const upvoteBtn = document.getElementById('upvoteBtn');
    const upvoteCount = document.getElementById('upvoteCount');
    
    if (!upvoteBtn || !upvoteCount) return;
    
    const currentCount = parseInt(upvoteCount.textContent) || 0;
    
    if (upvoteBtn.classList.contains('active')) {
        upvoteBtn.classList.remove('active');
        upvoteCount.textContent = currentCount - 1;
    } else {
        upvoteBtn.classList.add('active');
        upvoteCount.textContent = currentCount + 1;
    }
}

// Handle map filters
function handleMapFilter(e) {
    const category = e.target.getAttribute('data-category');
    const markers = document.querySelectorAll('.issue-marker');
    
    // Update active filter
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Show/hide markers
    markers.forEach(marker => {
        if (category === 'all') {
            marker.style.display = 'flex';
        } else {
            const hasCategory = marker.classList.contains(category);
            marker.style.display = hasCategory ? 'flex' : 'none';
        }
    });
    
    console.log('🗺️ Filter applied:', category);
}

// Handle map toggle
function handleMapToggle(e) {
    const mode = e.target.getAttribute('data-mode');
    
    // Update active toggle
    document.querySelectorAll('.toggle-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    const mapDisplay = document.querySelector('.map-display');
    if (!mapDisplay) return;
    
    if (mode === 'heatmap') {
        mapDisplay.style.background = 'linear-gradient(45deg, rgba(255, 68, 68, 0.3) 20%, rgba(255, 140, 0, 0.3) 40%, rgba(255, 212, 0, 0.3) 60%, rgba(50, 205, 50, 0.3) 80%)';
    } else {
        mapDisplay.style.background = 'linear-gradient(135deg, #e6f3ff 0%, #f0f8ff 100%)';
    }
    
    console.log('🗺️ Map mode:', mode);
}

// Setup home page map markers
function setupHomeMapMarkers() {
    const markers = document.querySelectorAll('.marker[data-tooltip]');
    
    markers.forEach(marker => {
        marker.addEventListener('mouseenter', function() {
            const tooltip = this.getAttribute('data-tooltip');
            showTooltip(this, tooltip);
        });
        
        marker.addEventListener('mouseleave', function() {
            hideTooltip(this);
        });
        
        marker.addEventListener('click', function() {
            const tooltip = this.getAttribute('data-tooltip');
            alert(`📍 Issue Details:\n${tooltip}\n\nClick "Issue Map" in navigation to view all issues with filters.`);
        });
    });
}

// Show issue details
function showIssueDetails(e) {
    const issueId = e.target.getAttribute('data-issue');
    if (!issueId) return;
    
    const issue = appData.sampleIssues.find(i => i.id === issueId);
    
    if (issue) {
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');
        
        if (modalTitle && modalBody) {
            modalTitle.textContent = `${issue.id} - ${issue.category}`;
            modalBody.innerHTML = `
                <div class="issue-details">
                    <p><strong>Location:</strong> ${issue.area}, ${issue.city}</p>
                    <p><strong>Status:</strong> <span class="status ${getStatusClass(issue.status)}">${issue.status}</span></p>
                    <p><strong>Department:</strong> ${issue.department}</p>
                    <p><strong>Reported:</strong> ${issue.date}</p>
                    <p><strong>Description:</strong> ${issue.description}</p>
                    <p><strong>Community Support:</strong> ${issue.upvotes} upvotes</p>
                </div>
            `;
            
            showModal('issueModal');
        }
    }
}

// Show tooltip
function showTooltip(element, text) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = text;
    tooltip.style.cssText = `
        position: absolute;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 0.5rem;
        border-radius: 4px;
        font-size: 0.8rem;
        z-index: 1000;
        pointer-events: none;
        top: -40px;
        left: 50%;
        transform: translateX(-50%);
        white-space: nowrap;
    `;
    
    element.appendChild(tooltip);
}

// Hide tooltip
function hideTooltip(element) {
    const tooltip = element.querySelector('.tooltip');
    if (tooltip) {
        tooltip.remove();
    }
}

// Modal functions
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        console.log('📱 Modal shown:', modalId);
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = '';
        console.log('📱 Modal closed:', modalId);
    }
}

// Simulate authority login
function simulateAuthorityLogin() {
    const credentials = prompt('Enter department credentials:\nDemo: admin/password');
    if (credentials === 'admin/password') {
        alert('✅ Login Successful!\n\n🏛️ Welcome to Authorities Dashboard!\n\n📊 Features Available:\n• View department performance\n• Manage issue assignments\n• Track resolution metrics\n• Export detailed reports\n\nExplore the dashboard to see real-time statistics!');
        
        // Animate dashboard cards
        const cards = document.querySelectorAll('.dept-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.transform = 'scale(1.05)';
                card.style.boxShadow = '0 10px 25px rgba(255, 153, 51, 0.3)';
                setTimeout(() => {
                    card.style.transform = '';
                    card.style.boxShadow = '';
                }, 1000);
            }, index * 200);
        });
    } else if (credentials !== null) {
        alert('❌ Invalid credentials.\n\nPlease use: admin/password');
    }
}

// Animate counters on homepage
function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current).toLocaleString();
        }, 16);
    });
}

// Handle browser navigation
window.addEventListener('popstate', function() {
    const page = window.location.hash.replace('#', '') || 'home';
    showPage(page);
});

// Initialize on load
window.addEventListener('load', function() {
    const page = window.location.hash.replace('#', '') || 'home';
    showPage(page);
});

// Error handling
window.addEventListener('error', function(e) {
    console.error('🚨 Application error:', e.error);
    console.log('🔧 If you encounter issues, please refresh the page.');
});

// Success message
console.log('🌐 NagrikFix - Report. Resolve. Reform.');
console.log('✅ Application loaded successfully!');
console.log('📋 Ready to serve citizens and authorities.');