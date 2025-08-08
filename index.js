// Elements references
const toggleThemeBtn = document.getElementById('toggleTheme');
const loginSection = document.getElementById('loginSection');
const playgroundSection = document.getElementById('playgroundSection');
const loginForm = document.getElementById('loginForm');

const skillSelect = document.getElementById('skillSelect');
const inputForm = document.getElementById('inputForm');
const submitBtn = document.getElementById('submitBtn');
const result = document.getElementById('result');

// Dark/light theme toggle with persistence
function setTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  localStorage.setItem('theme', theme);
}

toggleThemeBtn.addEventListener('click', () => {
  const currentTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  setTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) setTheme(savedTheme);
  else {
    // default to system
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(prefersDark ? 'dark' : 'light');
  }
});

// Mock authentication (no backend)
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  // Simple validation done by HTML
  loginSection.classList.add('hidden');
  playgroundSection.classList.remove('hidden');
  // Optional: welcome message or user state management can be added here
});

// Skill selection changes input form dynamically
skillSelect.addEventListener('change', () => {
  result.innerHTML = '<em>Results will appear here</em>';
  submitBtn.disabled = !skillSelect.value;
  inputForm.innerHTML = '';

  if (skillSelect.value === 'conversation' || skillSelect.value === 'image') {
    const input = document.createElement('input');
    input.type = 'file';
    input.name = 'file';
    input.required = true;
    input.accept = skillSelect.value === 'conversation' ? 'audio/*' : 'image/*';
    input.className = 'p-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-gray-100';
    inputForm.appendChild(input);
  } else if (skillSelect.value === 'summarize') {
    const input = document.createElement('input');
    input.type = 'url';
    input.name = 'url';
    input.required = true;
    input.placeholder = 'Enter PDF, DOC URL or webpage URL';
    input.className = 'p-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-gray-100';
    inputForm.appendChild(input);
  }
});

// Mock AI Processing - simulate API calls and process results
submitBtn.addEventListener('click', async (e) => {
  e.preventDefault();
  submitBtn.disabled = true;
  result.textContent = 'Processing, please wait...';

  // Simulate delay for user experience
  await new Promise((res) => setTimeout(res, 1200));

  // Depending on skill, produce mocked results
  let outputHTML = '';

  if (skillSelect.value === 'conversation') {
    outputHTML += '<h3 class="font-semibold text-lg mb-2">Transcript</h3>';
    outputHTML += `<p class="whitespace-pre-wrap mb-4 rounded bg-gray-100 dark:bg-gray-700 p-4">${mockConversationTranscript()}</p>`;
    outputHTML += '<h3 class="font-semibold text-lg mb-2">Diarization</h3>';
    outputHTML += `<p class="whitespace-pre-wrap mb-4 rounded bg-gray-100 dark:bg-gray-700 p-4">${mockConversationDiarization()}</p>`;
    outputHTML += '<h3 class="font-semibold text-lg mb-2">Summary</h3>';
    outputHTML += `<p class="whitespace-pre-wrap rounded bg-gray-100 dark:bg-gray-700 p-4">${mockConversationSummary()}</p>`;
  } else if (skillSelect.value === 'image') {
    outputHTML += '<h3 class="font-semibold text-lg mb-2">Image Caption</h3>';
    outputHTML += `<p class="rounded bg-gray-100 dark:bg-gray-700 p-4">${mockImageCaption()}</p>`;
  } else if (skillSelect.value === 'summarize') {
    outputHTML += '<h3 class="font-semibold text-lg mb-2">Summary</h3>';
    outputHTML += `<p class="rounded bg-gray-100 dark:bg-gray-700 p-4">${mockDocumentSummary()}</p>`;
  } else {
    outputHTML = '<p class="text-red-600 dark:text-red-400">Error: Unknown skill selected.</p>';
  }

  result.innerHTML = outputHTML;
  submitBtn.disabled = false;
});

// Mock data for conversation analysis
function mockConversationTranscript() {
  return `Hello there! This is a sample transcription of the audio you uploaded.
It converts the speech to text for you to read.`;
}

function mockConversationDiarization() {
  return `Speaker 1: Hey, are you attending the meeting today?\nSpeaker 2: Yes, I'll be there at 3 PM.`;
}

function mockConversationSummary() {
  return `The conversation is regarding attendance and schedule for the meeting.`;
}

// Mock data for image caption
function mockImageCaption() {
  return `A photo showing a scenic sunset behind mountain peaks, with vibrant sky colors.`;
}

// Mock summary for document/URL
function mockDocumentSummary() {
  return `This document discusses the recent advances in AI technology and its applications across industries, highlighting challenges and future trends.`;
}

