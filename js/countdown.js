// Countdown Timer JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Set date picker language based on page language
    const htmlLang = document.documentElement.lang;
    if (htmlLang.startsWith('en')) {
        // For English, ensure the date picker uses English format
        const dateInput = document.getElementById('event-date');
        if (dateInput) {
            // Force English locale for the date picker
            dateInput.lang = 'en-US';
            
            // Override the default date picker with flatpickr if available
            if (typeof flatpickr !== 'undefined') {
                flatpickr(dateInput, {
                    enableTime: true,
                    dateFormat: "Y-m-d H:i",
                    locale: 'en'
                });
            } else {
                // If flatpickr is not available, use a workaround
                // Add a custom data-* attribute to indicate English format
                dateInput.setAttribute('data-locale', 'en-US');
            }
        }
    } else if (htmlLang.startsWith('zh')) {
        // For Chinese, ensure the date picker uses Chinese format
        const dateInput = document.getElementById('event-date');
        if (dateInput) {
            // Force Chinese locale for the date picker
            dateInput.lang = 'zh-CN';
            
            // Override the default date picker with flatpickr if available
            if (typeof flatpickr !== 'undefined') {
                flatpickr(dateInput, {
                    enableTime: true,
                    dateFormat: "Y-m-d H:i",
                    locale: 'zh'
                });
            } else {
                // If flatpickr is not available, use a workaround
                // Add a custom data-* attribute to indicate Chinese format
                dateInput.setAttribute('data-locale', 'zh-CN');
            }
        }
    }
    
    const countdownForm = document.getElementById('countdown-form');
    const resetButton = document.getElementById('reset-button');
    const countdownDisplay = document.getElementById('countdown-display');
    const countdownTitle = document.getElementById('countdown-title');
    const countdownMessage = document.getElementById('countdown-message');
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    
    let countdownInterval;
    let targetDate;
    
    // Set min date to current date and time
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    
    const currentDateTime = `${year}-${month}-${day}T${hours}:${minutes}`;
    document.getElementById('event-date').min = currentDateTime;
    
    // Check if there's a saved countdown in localStorage
    const savedCountdown = localStorage.getItem('countdown');
    if (savedCountdown) {
        const countdownData = JSON.parse(savedCountdown);
        document.getElementById('event-name').value = countdownData.eventName;
        document.getElementById('event-date').value = countdownData.eventDate;
        
        targetDate = new Date(countdownData.targetDate);
        countdownTitle.textContent = `Countdown to ${countdownData.eventName}`;
        countdownDisplay.style.display = 'block';
        startCountdown();
    }
    
    countdownForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const eventName = document.getElementById('event-name').value;
        const eventDate = document.getElementById('event-date').value;
        
        if (!eventName || !eventDate) {
            alert('Please fill in all fields');
            return;
        }
        
        targetDate = new Date(eventDate);
        const now = new Date();
        
        if (targetDate <= now) {
            alert('Please select a future date and time');
            return;
        }
        
        // Save countdown to localStorage
        const countdownData = {
            eventName: eventName,
            eventDate: eventDate,
            targetDate: targetDate.toISOString()
        };
        localStorage.setItem('countdown', JSON.stringify(countdownData));
        
        countdownTitle.textContent = `Countdown to ${eventName}`;
        countdownDisplay.style.display = 'block';
        
        startCountdown();
    });
    
    resetButton.addEventListener('click', function() {
        resetCountdown();
    });
    
    // Add event listener for reset button in countdown display
    const resetDisplayButton = document.getElementById('reset-display-button');
    resetDisplayButton.addEventListener('click', function() {
        resetCountdown();
    });
    
    function resetCountdown() {
        clearInterval(countdownInterval);
        countdownDisplay.style.display = 'none';
        countdownForm.reset();
        localStorage.removeItem('countdown');
        countdownForm.style.display = 'flex';
        
        // Reset min date
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        
        const currentDateTime = `${year}-${month}-${day}T${hours}:${minutes}`;
        document.getElementById('event-date').min = currentDateTime;
    }
    
    function startCountdown() {
        // Clear any existing interval
        if (countdownInterval) {
            clearInterval(countdownInterval);
        }
        
        // Hide form and show countdown display
        countdownForm.style.display = 'none';
        countdownDisplay.style.display = 'block';
        
        updateCountdown();
        
        countdownInterval = setInterval(updateCountdown, 1000);
    }
    
    function updateCountdown() {
        const now = new Date();
        const timeLeft = targetDate - now;
        
        if (timeLeft <= 0) {
            clearInterval(countdownInterval);
            daysElement.textContent = '00';
            hoursElement.textContent = '00';
            minutesElement.textContent = '00';
            secondsElement.textContent = '00';
            countdownMessage.textContent = 'The event has arrived!';
            return;
        }
        
        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
        
        daysElement.textContent = days.toString().padStart(2, '0');
        hoursElement.textContent = hours.toString().padStart(2, '0');
        minutesElement.textContent = minutes.toString().padStart(2, '0');
        secondsElement.textContent = seconds.toString().padStart(2, '0');
        
        countdownMessage.textContent = '';
    }
});