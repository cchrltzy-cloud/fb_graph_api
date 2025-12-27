const FACEBOOK_BASE_URL = 'https://graph.facebook.com/v24.0';

function showLoading() {
    const loadingEl = document.getElementById('facebook-loading');
    const errorEl = document.getElementById('facebook-error');
    const resultsEl = document.getElementById('facebook-results');
    if (loadingEl) loadingEl.style.display = 'block';
    if (errorEl) errorEl.style.display = 'none';
    if (resultsEl) resultsEl.innerHTML = '';
}

function hideLoading() {
    const loadingEl = document.getElementById('facebook-loading');
    if (loadingEl) loadingEl.style.display = 'none';
}

function showError(message) {
    const errorEl = document.getElementById('facebook-error');
    const errorMsgEl = document.getElementById('facebook-error-message');
    if (errorEl) errorEl.style.display = 'flex';
    if (errorMsgEl) errorMsgEl.textContent = message;
    hideLoading();
}

function hideError() {
    const errorEl = document.getElementById('facebook-error');
    if (errorEl) errorEl.style.display = 'none';
}

function disableButtons() {
    const buttons = document.querySelectorAll('.facebook-btn');
    buttons.forEach(btn => {
        btn.disabled = true;
    });
}

function enableButtons() {
    const buttons = document.querySelectorAll('.facebook-btn');
    buttons.forEach(btn => {
        btn.disabled = false;
    });
}

function validateInput(input) {
    if (!input || typeof input !== 'string') {
        return false;
    }
    const trimmed = input.trim();
    return trimmed.length > 0;
}

// dito yung pag fetch actual sa facebook na api
function fetchFacebookProfile(accessToken) {
    if (!accessToken || accessToken === 'YOUR_ACCESS_TOKEN_HERE') {
        return Promise.reject(new Error('Please enter a valid Facebook access token'));
    }
    
    const fields = 'id,name,email,picture,first_name,last_name,middle_name,birthday,gender,location,hometown,link';
    const url = FACEBOOK_BASE_URL + '/me?fields=' + fields + '&access_token=' + accessToken;
    
    return fetch(url)
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => {
                    if (err.error) {
                        throw new Error(err.error.message || 'Failed to fetch profile');
                    }
                    throw new Error('HTTP error! status: ' + response.status);
                }).catch(() => {
                    throw new Error('HTTP error! status: ' + response.status);
                });
            }
            return response.json();
        });
}


function formatFieldValue(value) {
    if (!value) return 'Not available';
    if (typeof value === 'object') {
        if (value.name) return value.name;
        if (value.data && value.data.url) return value.data.url;
        return JSON.stringify(value);
    }
    return value;
}

// dito yung pag display ng profile info galing sa api
function displayProfile(profile) {
    const resultsEl = document.getElementById('facebook-results');
    if (!resultsEl) return;
    
    const pictureUrl = profile.picture && profile.picture.data ? profile.picture.data.url : '';
    const name = profile.name || 'Unknown';
    const email = profile.email || 'Not available';
    const firstName = profile.first_name || 'Not available';
    const lastName = profile.last_name || 'Not available';
    const middleName = profile.middle_name || 'Not available';
    const birthday = profile.birthday || 'Not available';
    const gender = profile.gender || 'Not available';
    const location = formatFieldValue(profile.location);
    const hometown = formatFieldValue(profile.hometown);
    const link = profile.link || 'Not available';
    const id = profile.id || 'Not available';
    
    let avatarHtml = '';
    if (pictureUrl) {
        avatarHtml = '<img src="' + pictureUrl + '" alt="Profile Picture" class="facebook-profile-avatar">';
    } else {
        avatarHtml = '<div class="facebook-profile-avatar" style="background-color: #1877f2; display: flex; align-items: center; justify-content: center; color: white; font-size: 3rem;"><i class="bi bi-person"></i></div>';
    }
    
    const cardHtml = '<div class="facebook-profile-card">' +
        '<div class="facebook-profile-header">' +
        avatarHtml +
        '<h2 class="facebook-profile-name">' + name + '</h2>' +
        '</div>' +
        '<div class="facebook-profile-details">' +
        '<div class="facebook-detail-item">' +
        '<div class="facebook-detail-label">Facebook ID</div>' +
        '<div class="facebook-detail-value">' + id + '</div>' +
        '</div>' +
        '<div class="facebook-detail-item">' +
        '<div class="facebook-detail-label">Email</div>' +
        '<div class="facebook-detail-value">' + email + '</div>' +
        '</div>' +
        '<div class="facebook-detail-item">' +
        '<div class="facebook-detail-label">First Name</div>' +
        '<div class="facebook-detail-value">' + firstName + '</div>' +
        '</div>' +
        '<div class="facebook-detail-item">' +
        '<div class="facebook-detail-label">Last Name</div>' +
        '<div class="facebook-detail-value">' + lastName + '</div>' +
        '</div>' +
        '<div class="facebook-detail-item">' +
        '<div class="facebook-detail-label">Middle Name</div>' +
        '<div class="facebook-detail-value">' + middleName + '</div>' +
        '</div>' +
        '<div class="facebook-detail-item">' +
        '<div class="facebook-detail-label">Birthday</div>' +
        '<div class="facebook-detail-value">' + birthday + '</div>' +
        '</div>' +
        '<div class="facebook-detail-item">' +
        '<div class="facebook-detail-label">Gender</div>' +
        '<div class="facebook-detail-value">' + gender + '</div>' +
        '</div>' +
        '<div class="facebook-detail-item">' +
        '<div class="facebook-detail-label">Location</div>' +
        '<div class="facebook-detail-value">' + location + '</div>' +
        '</div>' +
        '<div class="facebook-detail-item">' +
        '<div class="facebook-detail-label">Hometown</div>' +
        '<div class="facebook-detail-value">' + hometown + '</div>' +
        '</div>' +
        '<div class="facebook-detail-item">' +
        '<div class="facebook-detail-label">Profile Link</div>' +
        '<div class="facebook-detail-value"><a href="' + link + '" target="_blank">' + link + '</a></div>' +
        '</div>' +
        '</div>' +
        '</div>';
    
    resultsEl.innerHTML = cardHtml;
}

// dito yung fetching ng data sa api based sa accestoken
function handleFetchProfile() {
    const input = document.getElementById('facebook-token-input');
    if (!input) return;
    
    const accessToken = input.value.trim();
    
    if (!validateInput(accessToken)) {
        showError('Please enter a Facebook access token');
        return;
    }
    
    showLoading();
    hideError();
    disableButtons();
    
    fetchFacebookProfile(accessToken)
        .then(data => {
            displayProfile(data);
            hideLoading();
            enableButtons();
        })
        .catch(error => {
            if (error.message.includes('401') || error.message.includes('Invalid')) {
                showError('Invalid access token. Please check your token and try again.');
            } else if (error.message.includes('403')) {
                showError('Permission denied. Make sure your access token has the required permissions.');
            } else if (error.message.includes('400')) {
                showError('Bad request. Please check your access token format.');
            } else {
                showError(error.message || 'Failed to fetch profile. Please check your access token and try again.');
            }
            enableButtons();
        });
}

// pag clinick clear button naaalislahat due sa function nato
function handleClear() {
    const input = document.getElementById('facebook-token-input');
    const resultsEl = document.getElementById('facebook-results');
    const errorEl = document.getElementById('facebook-error');
    
    if (input) input.value = '';
    if (resultsEl) resultsEl.innerHTML = '';
    if (errorEl) errorEl.style.display = 'none';
    hideLoading();
}

const fetchBtn = document.getElementById('facebook-fetch-btn');
if (fetchBtn) {
    fetchBtn.addEventListener('click', handleFetchProfile);
}

const clearBtn = document.getElementById('facebook-clear-btn');
if (clearBtn) {
    clearBtn.addEventListener('click', handleClear);
}

const tokenInput = document.getElementById('facebook-token-input');
if (tokenInput) {
    tokenInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleFetchProfile();
        }
    });
}

