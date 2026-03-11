redirectIfNotAuth();

async function loadTab(tabName) {
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.remove('active');
  });
  document.getElementById(tabName + '-tab').classList.add('active');

  if (tabName === 'dashboard') loadDashboard();
  if (tabName === 'reports') loadReports();
  if (tabName === 'events') loadEvents();
  if (tabName === 'exams') loadExams();
  if (tabName === 'certificates') loadCertificates();
}

async function loadDashboard() {
  const token = getAuthToken();
  try {
    const response = await fetch('/api/auth/me', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const user = await response.json();
    
    document.getElementById('userName').textContent = user.name;
    document.getElementById('userCoins').textContent = user.coins;
    document.getElementById('coinCount').textContent = user.coins;
    document.getElementById('reportCount').textContent = user.reportsSubmitted.length;
    document.getElementById('eventCount').textContent = user.eventsAttended.length;
    document.getElementById('certCount').textContent = user.certificatesEarned.length;
  } catch (error) {
    console.error('Error loading dashboard:', error);
  }
}

async function loadReports() {
  const token = getAuthToken();
  try {
    const response = await fetch('/api/reports/user/my-reports', {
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
        <p><strong>Location:</strong> ${report.location}</p>
        <p><strong>Description:</strong> ${report.description}</p>
        <span class="status-badge status-${report.status}">${report.status.toUpperCase()}</span>
        <p><strong>Coins Earned:</strong> ${report.coinsRewarded || 0}</p>
        ${report.adminComment ? `<p><strong>Admin Comment:</strong> ${report.adminComment}</p>` : ''}
      `;
      reportsList.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading reports:', error);
  }
}

async function loadEvents() {
  try {
    const response = await fetch('/api/events');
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
        <button class="btn btn-primary btn-sm" onclick="attendEvent('${event._id}')">Attend Event</button>
      `;
      eventsList.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading events:', error);
  }
}

async function attendEvent(eventId) {
  const token = getAuthToken();
  try {
    const response = await fetch(`/api/events/${eventId}/attend`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (response.ok) {
      alert('Successfully marked attendance!');
      loadEvents();
    }
  } catch (error) {
    console.error('Error attending event:', error);
  }
}

async function loadExams() {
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
        <p><strong>Passing Score:</strong> ${exam.passingScore}%</p>
        <p><strong>Coins Reward:</strong> ${exam.coinsReward}</p>
        <button class="btn btn-primary btn-sm" onclick="startExam('${exam._id}')">Take Exam</button>
      `;
      examsList.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading exams:', error);
  }
}

function startExam(examId) {
  // Redirect to exam page
  window.location.href = `exam.html?id=${examId}`;
}

async function loadCertificates() {
  const token = getAuthToken();
  try {
    const response = await fetch('/api/users/profile', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const user = await response.json();
    
    const certificatesList = document.getElementById('certificatesList');
    certificatesList.innerHTML = '';
    
    if (user.certificatesEarned.length === 0) {
      certificatesList.innerHTML = '<p>No certificates earned yet. Take exams to earn certificates!</p>';
      return;
    }

    user.certificatesEarned.forEach(cert => {
      const card = document.createElement('div');
      card.className = 'report-card';
      card.innerHTML = `
        <h3>✅ ${cert.certificateName}</h3>
        <p><strong>Certificate Number:</strong> ${cert.certificateNumber}</p>
        <p><strong>Score:</strong> ${cert.score.toFixed(2)}%</p>
        <p><strong>Issued:</strong> ${new Date(cert.issuedDate).toLocaleDateString()}</p>
        <button class="btn btn-primary btn-sm" onclick="downloadCertificate('${cert._id}')">Download</button>
      `;
      certificatesList.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading certificates:', error);
  }
}

function downloadCertificate(certId) {
  alert('Certificate download feature coming soon!');
}

// Load dashboard on page load
document.addEventListener('DOMContentLoaded', () => {
  loadTab('dashboard');
});

// Handle report form submission
const reportForm = document.getElementById('reportForm');
if (reportForm) {
  reportForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const token = getAuthToken();
    const report = {
      title: document.getElementById('reportTitle').value,
      description: document.getElementById('reportDesc').value,
      location: document.getElementById('reportLocation').value,
      category: document.getElementById('reportCategory').value,
      image: document.getElementById('reportImage').value
    };

    try {
      const response = await fetch('/api/reports', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(report)
      });

      if (response.ok) {
        alert('Report submitted successfully!');
        reportForm.reset();
        loadReports();
      }
    } catch (error) {
      console.error('Error submitting report:', error);
    }
  });
}
