import '@testing-library/jest-dom';

// The original UI fixtures assert English labels. Locale-specific tests reset this setting.
window.localStorage.setItem('argo-workflows.ui.language', 'en');
