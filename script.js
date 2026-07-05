function navigateToSection(section) {
    document.getElementById(section) ? 
        document.getElementById(section).scrollIntoView({ behavior: 'smooth' }) :
        window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showLoginModal() {
    document.getElementById('loginModal').classList.remove('hidden');
    document.getElementById('loginModal').classList.add('flex');
}

function showSignupModal() {
    alert("Sign up flow would open here in a real app!");
}

function hideModals() {
    const modal = document.getElementById('loginModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function fakeLogin() {
    hideModals();
    alert("✅ Logged in successfully! (This is a demo)");
}

function analyzeNews() {
    const input = document.getElementById('newsInput').value.trim();
    const btn = document.getElementById('analyzeBtn');
    
    if (!input) {
        alert("Please paste some article text or URL");
        return;
    }
    
    btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Analyzing...`;
    btn.disabled = true;
    
    setTimeout(() => {
        showResults(input);
        btn.innerHTML = `<i class="fas fa-brain"></i> Analyze with AI`;
        btn.disabled = false;
    }, 1600);
}

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function showResults(text) {
    const results = document.getElementById('results');
    results.classList.remove('hidden');
    results.scrollIntoView({ behavior: 'smooth' });
    
    const isFake = Math.random() > 0.55;
    const confidence = getRandomInt(68, 97);
    
    const verdictEl = document.getElementById('verdict');
    const confEl = document.getElementById('confidence');
    
    if (isFake) {
        verdictEl.innerHTML = `Likely <span class="text-red-600">FAKE</span>`;
        confEl.className = "text-7xl font-semibold text-red-600 mt-1";
    } else {
        verdictEl.innerHTML = `Likely <span class="text-emerald-600">REAL</span>`;
        confEl.className = "text-7xl font-semibold text-emerald-600 mt-1";
    }
    confEl.textContent = confidence + "%";
    
    document.getElementById('biasScore').innerHTML = `${getRandomInt(12, 48)}% <span class="text-xs text-zinc-500">Low</span>`;
    document.getElementById('sensationalism').innerHTML = `${getRandomInt(25, 85)}%`;
    document.getElementById('sourceTrust').innerHTML = `${getRandomInt(65, 96)}% <span class="text-emerald-500">High</span>`;
    
    document.getElementById('insights').innerHTML = `
        <div class="flex gap-4">
            <div class="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center font-bold">✓</div>
            <div><div class="font-medium">Claims verified across multiple reputable sources</div></div>
        </div>
        <div class="flex gap-4">
            <div class="w-6 h-6 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center font-bold">!</div>
            <div><div class="font-medium">Headline shows moderate sensationalism</div></div>
        </div>
    `;
}

function resetAnalyzer() {
    document.getElementById('newsInput').value = '';
    document.getElementById('results').classList.add('hidden');
}

function shareResult() {
    alert("🔗 Analysis link copied to clipboard! (Demo)");
}

document.addEventListener('keydown', (e) => {
    if (e.key === "Enter" && document.getElementById('newsInput') === document.activeElement) {
        analyzeNews();
    }
});

console.log("%cFactGuard AI Demo Loaded Successfully", "color:#3b82f6;font-weight:bold");