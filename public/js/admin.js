redirectIfNotAuth();

async function loadTab(tabName) {
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.remove('active');
  });
  document.getElementById(tabName + '-tab').classList.add('active');

  if (tabName === 'dashboard') loadAdminDashboard();
  if (tabName === 'reports') loadAdminReports();
  if (tabName === 'events') loadAdminEvents();
  if (tabName === 'exams') loadAdminExams();
  if (tabName === 'users') loadAdminUsers();
}

async function loadAdminDashboard() {
  const token = getAuthToken();
  try {
    const response = await fetch('/api/admin/stats', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const stats = await response.json();
    
    document.getElementById('totalUsers').textContent = stats.totalUsers;
    document.getElementById('totalReports').textContent = stats.totalReports;
    document.getElementById('pendingReports').textContent = stats.pendingReports;
    document.getElementById('resolvedReports').textContent = stats.resolvedReports;
  } catch (error) {
    console.error('Error loading dashboard:', error);
  }
}

async function loadAdminReports() {
  const token = getAuthToken();
  try {
    const response = await fetch('/api/reports', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const reports = await response.json();
    
    const reportsList = document.getElementById('reportsList');
    reportsList.innerHTML = '';
    
    reports.forEach(report => {
      const card = document.createElement('div');
      card.className = 'report-card';
      card.innerHTML = `
        <h3>${report.title}</h3>
        <p><strong>Submitted by:</strong> ${report.userId.name}</p>
        <p><strong>Location:</strong> ${report.location}</p>
        <p><strong>Description:</strong> ${report.description}</p>
        <span class="status-badge status-${report.status}">${report.status.toUpperCase()}</span>
        <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid #ddd;">
          <input type="text" id="comment-${report._id}" placeholder="Admin comment" style="width: 100%; margin-bottom: 0.5rem;">
          <input type="number" id="coins-${report._id}" placeholder="Coins to reward" value="0" style="width: 100%; margin-bottom: 0.5rem;">
          <select id="status-${report._id}" style="width: 100%; margin-bottom: 0.5rem;">
            <option value="pending">Pending</option>
            <option value="reviewed">Reviewed</option>
            <option value="resolved">Resolved</option>
          </select>
          <button class="btn btn-primary btn-sm" onclick="updateReport('${report._id}')">Update Report</button>
        </div>
      `;
      reportsList.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading reports:', error);
  }
}

async function updateReport(reportId) {
  const token = getAuthToken();
  const status = document.getElementById(`status-${reportId}`).value;
  const adminComment = document.getElementById(`comment-${reportId}`).value;
  const coinsRewarded = parseInt(document.getElementById(`coins-${reportId}`).value) || 0;

  try {
    const response = await fetch(`/api/reports/${reportId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ status, adminComment, coinsRewarded })
    });

    if (response.ok) {
      alert('Report updated successfully!');
      loadAdminReports();
    }
  } catch (error) {
    console.error('Error updating report:', error);
  }
}

async function loadAdminEvents() {
  const token = getAuthToken();
  try {
    const response = await fetch('/api/events', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const events = await response.json();
    
    const eventsList = document.getElementById('eventsList');
    eventsList.innerHTML = '';
    
    events.forEach(event => {
      const card = document.createElement('div');
      card.className = 'event-card';
      const date = new Date(event.date).toLocaleDateString();
      card.innerHTML = `
        <h3>${event.title}</h3>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Location:</strong> ${event.location}</p>
        <p><strong>Attendees:</strong> ${event.attendees.length}/${event.capacity || 'Unlimited'}</p>
      `;
      eventsList.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading events:', error);
  }
}

const eventForm = document.getElementById('eventForm');
if (eventForm) {
  eventForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const token = getAuthToken();
    const event = {
      title: document.getElementById('eventTitle').value,
      description: document.getElementById('eventDesc').value,
      date: new Date(document.getElementById('eventDate').value).toISOString(),
      location: document.getElementById('eventLocation').value,
      capacity: parseInt(document.getElementById('eventCapacity').value)
    };

    try {
      const response = await fetch('/api/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(event)
      });

      if (response.ok) {
        alert('Event created successfully!');
        eventForm.reset();
        loadAdminEvents();
      }
    } catch (error) {
      console.error('Error creating event:', error);
    }
  });
}

async function loadAdminExams() {
  try {
    const response = await fetch('/api/exams');
    const exams = await response.json();
    
    const examsList = document.getElementById('examsList');
    examsList.innerHTML = '';
    
    exams.forEach(exam => {
      const card = document.createElement('div');
      card.className = 'exam-card';
      card.innerHTML = `
        <h3>${exam.title}</h3>
        <p>${exam.description || 'No description'}</p>
        <p><strong>Questions:</strong> ${exam.questions.length}</p>
      `;
      examsList.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading exams:', error);
  }
}

const examForm = document.getElementById('examForm');
if (examForm) {
  examForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const token = getAuthToken();
    const exam = {
      title: document.getElementById('examTitle').value,
      description: document.getElementById('examDesc').value,
      passingScore: parseInt(document.getElementById('examPass').value),
      coinsReward: parseInt(document.getElementById('examCoins').value),
      questions: [] // Add question input form separately
    };

    try {
      const response = await fetch('/api/exams', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(exam)
      });

      if (response.ok) {
        alert('Exam created successfully!');
        examForm.reset();
        loadAdminExams();
      }
    } catch (error) {
      console.error('Error creating exam:', error);
    }
  });
}

async function loadAdminUsers() {
  const token = getAuthToken();
  try {
    const response = await fetch('/api/admin/users', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const users = await response.json();
    
    const usersList = document.getElementById('usersList');
    usersList.innerHTML = '';
    
    users.forEach(user => {
      const card = document.createElement('div');
      card.className = 'user-card';
      card.innerHTML = `
        <h3>${user.name}</h3>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Role:</strong> ${user.role}</p>
        <p><strong>Coins:</strong> ${user.coins}</p>
        <p><strong>Reports:</strong> ${user.reportsSubmitted.length}</p>
      `;
      usersList.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading users:', error);
  }
}

// Load dashboard on page load
document.addEventListener('DOMContentLoaded', () => {
  loadTab('dashboard');
});
