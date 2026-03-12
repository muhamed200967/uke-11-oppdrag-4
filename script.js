const slides = document.querySelectorAll(".carousel .slide");
let activeSlide = 0; // Start with the first slide (index 0)

function goToNextSlide() {
    // Remove the "active" class from the current slide
    slides[activeSlide].classList.remove("active");

    // Increment the active slide index
    activeSlide++;
    

    // If we reach the end of the slides, loop back to the first one (index 0)
    if (activeSlide >= slides.length) {
        activeSlide = 0;
    }
    console.log(activeSlide)
    // Add the "active" class to the new current slide to display it
    slides[activeSlide].classList.add("active");
}

function gotolastslide() {
    // Remove the "active" class from the current slide
    slides[activeSlide].classList.remove("active");

    // Increment the active slide index
    activeSlide--;

    // If we reach the end of the slides, loop back to the first one (index 0)
    if (activeSlide < 0) {
        activeSlide = 2;
    }
    console.log(activeSlide)
    // Add the "active" class to the new current slide to display it
    slides[activeSlide].classList.add("active");
}
