let birthdayData = null;


// Backup data in case JSON fetch fails on Vercel
const backupData = {
    birthday: "2007-04-29",
    anniversaryDate: "2024-05-20T00:00:00"
};

async function initApp() {
    try {
        // Fetching without './' is usually more stable on Vercel
        const response = await fetch('data.json');
        if (!response.ok) throw new Error("JSON not found");
        birthdayData = await response.json();
    } catch (error) {
        console.warn("Using backup data because JSON could not be loaded.");
        birthdayData = backupData;
    }
    
    // Start the timer if you have a #timer element in your HTML
    if (document.getElementById('timer')) {
        startTimer(birthdayData.anniversaryDate);
    }
}

// 1. Load wishes from localStorage when the page opens
window.onload = function() {
    loadSavedWishes();
};

function saveWish() {
    const input = document.getElementById("wish-input");
    const wishText = input.value.trim();

    if (wishText !== "") {
        // Save to localStorage first
        let wishes = JSON.parse(localStorage.getItem("badethWishes")) || [];
        wishes.push(wishText);
        localStorage.setItem("badethWishes", JSON.stringify(wishes));

        // Display on screen
        displayWish(wishText);

        // Clear the input
        input.value = "";
    } else {
        alert("Please write something first! ❤️");
    }
}

// Function to put a wish on the screen with a Delete button
function displayWish(text) {
    const list = document.getElementById("wishes-list");
    
    const li = document.createElement("li");
    li.className = "wish-item";
    
    // Create the text span
    const span = document.createElement("span");
    span.innerText = "✨ " + text;
    
    // Create the Delete button
    const delBtn = document.createElement("button");
    delBtn.innerHTML = "&times;"; // This makes an 'X' icon
    delBtn.className = "delete-wish-btn";
    delBtn.onclick = function() {
        removeWish(text, li);
    };

    li.appendChild(span);
    li.appendChild(delBtn);
    list.appendChild(li);
}

// Function to remove wish from screen AND localStorage
function removeWish(text, element) {
    // 1. Remove from screen
    element.remove();

    // 2. Remove from localStorage
    let wishes = JSON.parse(localStorage.getItem("badethWishes")) || [];
    wishes = wishes.filter(w => w !== text); // Keep everything EXCEPT the one we clicked
    localStorage.setItem("badethWishes", JSON.stringify(wishes));
}

// Function to reload all wishes after a refresh
function loadSavedWishes() {
    const wishes = JSON.parse(localStorage.getItem("badethWishes")) || [];
    wishes.forEach(wish => {
        displayWish(wish);
    });
}
function toggleFooterMessage() {
    const messageDiv = document.getElementById("footer-message");
    const btn = document.getElementById("message-toggle-btn");

    if (messageDiv.style.display === "block") {
        messageDiv.style.display = "none";
        btn.innerText = "Sel's Special Message for wawawiwa ❤️";
    } else {
        messageDiv.style.display = "block";
        btn.innerText = "Close Message";
        
        // Auto-scroll so she can see the message after clicking
        messageDiv.scrollIntoView({ behavior: 'smooth' });
    }
}

function checkDate() {
    const inputDate = document.getElementById('birthdate-input').value;
    
    if (!birthdayData) {
        alert("Loading... please try again in a second.");
        return;
    }

    // Exact string comparison for April 29, 2007
    if (inputDate === birthdayData.birthday) {
        unlockSurprise();
    } else {
        alert("Incorrect date! Hint: Badeth's Birthday ❤️");
    }
}

function unlockSurprise() {
    const unlockScreen = document.getElementById('unlock-screen');
    const mainContent = document.getElementById('main-content');

    if (unlockScreen && mainContent) {
        // We use both class and direct style to ensure it hides/shows
        unlockScreen.classList.add('hidden');
        unlockScreen.style.display = 'none';
        
        mainContent.classList.remove('hidden');
        mainContent.style.display = 'block';
        window.scrollTo(0, 0);
    }
}

function startTimer(dateString) {
    const target = new Date(dateString).getTime();
    const timerElement = document.getElementById('timer');

    setInterval(() => {
        const now = new Date().getTime();
        const diff = now - target;

        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        if (timerElement) {
            timerElement.innerText = `${d}d : ${h}h : ${m}m : ${s}s`;
        }
    }, 1000);
}

// Initialize on load
initApp();