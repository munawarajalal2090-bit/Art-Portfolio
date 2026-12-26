const navLinks = 
document.querySelectorAll('.nav-links a');

navLinks.forEach(function (link) {
    
    link.addEventListener('click', function(event) {

        const targetId =
        this.getAttribute('herf')
        const targetSection =
        document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

console.log("Gallery JavaScript is working")

document.addEventListener('DOMContentLoaded', function() {

    console.log("Gallery section started");

    console.log(document.querySelectorAll('.gallery-item img').lenght)

    const galleryImages =
    document.querySelectorAll('.gallery-item img');

    const lightbox =
    document.createElement('div');
    lightbox.className = 'lightbox';

    const enlargedImage =
    document.createElement('img');

    lightbox.appendChild(enlargedImage);
    document.body.appendChild(lightbox);

    console.log("Number of images:", galleryImages.lenght);

    galleryImages.forEach(function(image) {
        image.addEventListener('click', function() {
            console.log("Image clicked!");

            lightbox.classList.add('active');
            enlargedImage.src = this.src;
        });
    });

lightbox.addEventListener('click', function() {

    lightbox.classList.remove('active');
    });
});

const skillLevels =
document.querySelectorAll('.skill-level');

window.addEventListener('load', function() {

    skillLevels.forEach(function(skill) {

        const finalWidth = getComputedStyle(skill).width;

        skill.style.width = '0';

        setTimeout(function() {
            skill.style.width = finalWidth;
        }, 300);
    });
});

const contactForm =
document.querySelector('#contactForm');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const name =
    document.querySelector('#name').value.trim();
    const email =
    document.querySelector('#email').value.trim();
    const subject =
    document.querySelector('#subject').value.trim();
    const message =
    document.querySelector('#message').value.trim();

    let isValid = true;

    document.querySelector('#nameError').textContent = '';
    document.querySelector('#emailError').textContent = '';
    document.querySelector('#subjectError').textContent = '';
    document.querySelector('#messageError').textContent = '';
    document.querySelector('#formSuccess').textContent = '';

    if (name === '') {
        document.querySelector('#nameError').textContent = 'Please enter your name.';
        isValid = false;
    }

    if (email === '') {
        document.querySelector('#emailError').textContent = 'Please enter a valid email.';
        isValid = false;
    }

    if (subject === '') {
        document.querySelector('#subjectError').textContent = 'please enter a subject.';
        isValid = false;
    }

    if (message === '') {
        document.querySelector('#messageError').textContent = 'Please write your message.';
        isValid = false;
    }

    if (isValid) {
        document.querySelector('#formSuccess').textContent = 'Thank you! Your messege has been chacked successfuly.';
        contactForm.reset();
    }
});
