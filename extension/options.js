const browserAPI = typeof chrome !== 'undefined' ? chrome : browser;

document.addEventListener('DOMContentLoaded', async () => {
  const form = document.getElementById('settingsForm');
  const webhookUrlInput = document.getElementById('webhookUrl');
  const autoSyncWebhookCheckbox = document.getElementById('autoSyncWebhook');
  const githubRepoInput = document.getElementById('githubRepo');
  const githubTokenInput = document.getElementById('githubToken');
  const autoSyncGitHubCheckbox = document.getElementById('autoSyncGitHub');
  const testWebhookBtn = document.getElementById('testWebhookBtn');
  const statusAlert = document.getElementById('statusAlert');

  // Load existing settings
  const data = await browserAPI.storage.local.get(['settings']);
  const settings = data.settings || {};

  webhookUrlInput.value = settings.webhookUrl || 'https://code-recall-one.vercel.app/api/problems';
  autoSyncWebhookCheckbox.checked = settings.autoSyncWebhook !== false;
  githubRepoInput.value = settings.githubRepo || 'Mahantesh2006/CodeRecall';
  githubTokenInput.value = settings.githubToken || '';
  autoSyncGitHubCheckbox.checked = !!settings.autoSyncGitHub;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const newSettings = {
      webhookUrl: webhookUrlInput.value.trim(),
      autoSyncWebhook: autoSyncWebhookCheckbox.checked,
      githubRepo: githubRepoInput.value.trim(),
      githubToken: githubTokenInput.value.trim(),
      autoSyncGitHub: autoSyncGitHubCheckbox.checked
    };

    await browserAPI.storage.local.set({ settings: newSettings });
    showStatus('Settings saved successfully!', 'success');
  });

  testWebhookBtn.addEventListener('click', async () => {
    const url = webhookUrlInput.value.trim() || 'https://code-recall-one.vercel.app/api/problems';
    showStatus('Testing connection...', 'success');

    try {
      const res = await fetch(url, { method: 'GET' });
      if (res.ok) {
        showStatus('Webhook connection successful! Server responded with HTTP 200.', 'success');
      } else {
        showStatus(`Server responded with status HTTP ${res.status}`, 'error');
      }
    } catch (err) {
      showStatus(`Webhook connection failed: ${err.message}`, 'error');
    }
  });

  function showStatus(msg, type) {
    statusAlert.textContent = msg;
    statusAlert.className = `status status-${type}`;
    statusAlert.style.display = 'block';
    if (type === 'success') {
      setTimeout(() => { statusAlert.style.display = 'none'; }, 4000);
    }
  }
});
