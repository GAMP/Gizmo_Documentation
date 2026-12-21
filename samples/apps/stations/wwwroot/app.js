const loginForm = document.querySelector('#login');
const stationsView = document.querySelector('#stations');
const errorText = document.querySelector('#error');

// The app and the API share one address, so "/api/..." needs no server name.
async function api(path) {
  const response = await fetch(`/api/v3/${path}`, {
    headers: { Authorization: `Bearer ${sessionStorage.getItem('token')}` },
  });

  if (response.status === 401) {
    signOut();
    throw new Error('Please sign in again.');
  }
  if (!response.ok) throw new Error(`Server error ${response.status}`);

  return (await response.json()).result;
}

async function signIn(username, password) {
  const query = new URLSearchParams({ Username: username, Password: password });
  const response = await fetch(`/api/v3/auth/accesstoken?${query}`);

  if (!response.ok) throw new Error('Wrong operator name or password.');

  const { result } = await response.json();
  sessionStorage.setItem('token', result.token);
}

function signOut() {
  sessionStorage.removeItem('token');
  stationsView.hidden = true;
  loginForm.hidden = false;
}

async function showStations() {
  const { data } = await api('hosts?IsDeleted=false&Pagination.Limit=100');

  const rows = data.map(({ Model: host }) => {
    const row = document.createElement('tr');
    const state = host.IsOutOfOrder ? 'Out of order' : host.IsLocked ? 'Locked' : 'OK';
    for (const value of [host.Number, host.Name, state]) row.insertCell().textContent = value;
    return row;
  });

  stationsView.querySelector('tbody').replaceChildren(...rows);
  loginForm.hidden = true;
  stationsView.hidden = false;
}

loginForm.addEventListener('submit', async event => {
  event.preventDefault();
  errorText.textContent = '';
  try {
    await signIn(loginForm.username.value, loginForm.password.value);
    loginForm.reset();
    await showStations();
  } catch (error) {
    errorText.textContent = error.message;
  }
});

document.querySelector('#logout').addEventListener('click', signOut);

if (sessionStorage.getItem('token')) {
  showStations().catch(error => {
    loginForm.hidden = false;
    errorText.textContent = error.message;
  });
} else {
  loginForm.hidden = false;
}
