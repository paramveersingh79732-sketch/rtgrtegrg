// ==========================================
// Hobby Gallery & Text Sync
// ==========================================

// 1. [Week 13 JavaScript Upgrade] Dual-Array Synchronization
// - In Week 12, we only managed a single image array.
// - In Week 13, we introduce a matching 'hobbies' text array to ensure the description 
//   and the image are synchronized 1:1 using the same 'currentIndex'.
let hobbies = [
    "Photography", 
    "Photography",
    "photography"
];

let images = [
    "imgs/photo1.jpg",                       // Photography (1)
    "imgs/photo2.jpg",                       // Photography (2)
    "imgs/photo3.jpg",                          // photography (3)
];

// 2. Current index variable
let currentIndex = 0;

// 3. Select DOM elements
const hobbyTextContainer = document.querySelector("#hobby-text p");
const galleryImage = document.querySelector("#gallery-img");
const nextButton = document.querySelector("#next-btn");

// 4. Initialize first item (optional, to ensure match with HTML)
// - [Week 13 Upgrade] Apply initial 1:1 synchronization on page load
hobbyTextContainer.textContent = "I enjoy " + hobbies[currentIndex] + ".";
galleryImage.src = images[currentIndex];

// 5. Add Event Listener to button
nextButton.addEventListener("click", function() {
    currentIndex = currentIndex + 1;
    
    // Reset index to 0 if it exceeds the array bounds
    if (currentIndex === hobbies.length) {
        currentIndex = 0;
    }
    
    // [Week 13 Upgrade] Parallel update: dynamically sync both text and image source 1:1 on click
    hobbyTextContainer.textContent = "I enjoy " + hobbies[currentIndex] + ".";
    galleryImage.src = images[currentIndex];
});