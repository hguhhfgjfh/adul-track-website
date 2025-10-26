// Food data with adulterants
const foodData = {
    milk: {
        name: "Milk",
        adulterants: ["Detergent", "Urea", "Starch", "Water"],
        safeMessage: "Your milk sample is pure and safe for consumption.",
        adulteratedMessage: "Adulterants detected: Detergent and Urea. This milk is not safe for consumption."
    },
    turmeric: {
        name: "Turmeric",
        adulterants: ["Lead Chromate", "Metanil Yellow", "Starch", "Chalk Powder"],
        safeMessage: "Your turmeric sample is pure and free from harmful adulterants.",
        adulteratedMessage: "Adulterants detected: Lead Chromate and Metanil Yellow. This turmeric is hazardous to health."
    },
    salt: {
        name: "Salt",
        adulterants: ["Chalk Powder", "White Sand", "Sodium Sulfate"],
        safeMessage: "Your salt sample is pure and safe for consumption.",
        adulteratedMessage: "Adulterants detected: Chalk Powder and White Sand. This salt is not safe for consumption."
    },
    sugar: {
        name: "Sugar",
        adulterants: ["Washing Soda", "Chalk Powder", "Urea"],
        safeMessage: "Your sugar sample is pure and safe for consumption.",
        adulteratedMessage: "Adulterants detected: Washing Soda and Chalk Powder. This sugar is not safe for consumption."
    }
};

// DOM Elements
const foodOptions = document.querySelectorAll('.food-option');
const runTestBtn = document.getElementById('runTest');
const resultIndicator = document.getElementById('resultIndicator');
const resultText = document.getElementById('resultText');
const adulterantsList = document.getElementById('adulterantsList');
const resultsContainer = document.getElementById('resultsContainer');

// Current selected food
let selectedFood = null;

// Initialize with sample results
const sampleResults = [
    { food: "Milk", status: "safe", date: "2023-10-15", details: "No adulterants detected" },
    { food: "Turmeric", status: "adulterated", date: "2023-10-14", details: "Lead Chromate detected" },
    { food: "Salt", status: "safe", date: "2023-10-12", details: "Pure sample" },
    { food: "Sugar", status: "safe", date: "2023-10-10", details: "No adulterants detected" }
];

// Initialize the app
function initApp() {
    // Set up event listeners for food selection
    foodOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Remove active class from all options
            foodOptions.forEach(opt => opt.classList.remove('active'));
            // Add active class to clicked option
            option.classList.add('active');
            // Set selected food
            selectedFood = option.getAttribute('data-food');
            // Update adulterants list
            updateAdulterantsList(selectedFood);
            // Reset test display
            resetTestDisplay();
        });
    });

    // Set up event listener for test button
    runTestBtn.addEventListener('click', runTest);

    // Display sample results
    displayResults(sampleResults);
}

// Update the adulterants list based on selected food
function updateAdulterantsList(food) {
    if (food && foodData[food]) {
        const adulterants = foodData[food].adulterants;
        adulterantsList.innerHTML = '';
        adulterants.forEach(adulterant => {
            const li = document.createElement('li');
            li.textContent = adulterant;
            adulterantsList.appendChild(li);
        });
    }
}

// Reset the test display
function resetTestDisplay() {
    resultIndicator.className = 'result-indicator testing';
    resultIndicator.innerHTML = '<i class="fas fa-question"></i>';
    resultText.textContent = 'Select a food item and click "Run Test"';
}

// Run the test simulation
function runTest() {
    if (!selectedFood) {
        alert('Please select a food item first!');
        return;
    }

    // Show testing state
    resultIndicator.className = 'result-indicator testing';
    resultIndicator.innerHTML = '<i class="fas fa-flask"></i>';
    resultText.textContent = 'Testing in progress...';

    // Simulate testing delay
    setTimeout(() => {
        // Random result (70% safe, 30% adulterated for simulation)
        const isSafe = Math.random() > 0.3;
        const food = foodData[selectedFood];
        
        if (isSafe) {
            resultIndicator.className = 'result-indicator safe';
            resultIndicator.innerHTML = '<i class="fas fa-check"></i>';
            resultText.textContent = food.safeMessage;
            
            // Add to results
            addResult({
                food: food.name,
                status: 'safe',
                date: new Date().toISOString().split('T')[0],
                details: 'No adulterants detected'
            });
        } else {
            resultIndicator.className = 'result-indicator adulterated';
            resultIndicator.innerHTML = '<i class="fas fa-times"></i>';
            resultText.textContent = food.adulteratedMessage;
            
            // Add to results
            addResult({
                food: food.name,
                status: 'adulterated',
                date: new Date().toISOString().split('T')[0],
                details: 'Adulterants detected'
            });
        }
    }, 2000);
}

// Add a new result to the results list
function addResult(result) {
    // Add to beginning of sample results
    sampleResults.unshift(result);
    
    // Update display
    displayResults(sampleResults);
}

// Display results in the results section
function displayResults(results) {
    resultsContainer.innerHTML = '';
    
    results.forEach(result => {
        const resultCard = document.createElement('div');
        resultCard.className = 'result-card';
        
        resultCard.innerHTML = `
            <div class="result-header">
                <div class="result-food">${result.food}</div>
                <div class="result-status ${result.status === 'safe' ? 'status-safe' : 'status-adulterated'}">
                    ${result.status === 'safe' ? 'Safe' : 'Adulterated'}
                </div>
            </div>
            <div class="result-details">
                <p><strong>Date:</strong> ${result.date}</p>
                <p><strong>Details:</strong> ${result.details}</p>
            </div>
        `;
        
        resultsContainer.appendChild(resultCard);
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);