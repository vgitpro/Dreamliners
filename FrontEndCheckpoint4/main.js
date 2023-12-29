const packages = [
    {
        image: "images/Album/newyork2.jpeg",
        title: "USA",
        subTitle: "Embark on an unforgettable journey to USA, a place where dreams come true and adventure awaits at every corner. From the moment you step foot in USA, you'll be swept away by the breathtaking landscapes and vibrant culture.",
        price: 1800,
        rating: 4.2
    },
    {
        image: "images/Album/amazonForest1.jpeg",
        title: "India",
        subTitle: "Embark on an unforgettable journey to India, a place where dreams come true and adventure awaits at every corner. From the moment you step foot in India, you'll be swept away by the breathtaking landscapes and vibrant culture.",
        price: 1500,
        rating: 4.6
    },
    {
        image: "images/Album/colosseum.jpeg",
        title: "France",
        subTitle: "Embark on an unforgettable journey to France, a place where dreams come true and adventure awaits at every corner. From the moment you step foot in France, you'll be swept away by the breathtaking landscapes and vibrant culture.",
        price: 1200,
        rating: 4.1
    },
    {
        image: "images/Album/zurich2.jpeg",
        title: "Germany",
        subTitle: "Embark on an unforgettable journey to Germany, a place where dreams come true and adventure awaits at every corner. From the moment you step foot in Germany, you'll be swept away by the breathtaking landscapes and vibrant culture.",
        price: 2200,
        rating: 4.7
    },
    {
        image: "images/Album/Amsterdam.jpeg",
        title: "Amsterdam",
        subTitle: "Embark on an unforgettable journey to Amsterdam, a place where dreams come true and adventure awaits at every corner. From the moment you step foot in Amsterdam, you'll be swept away by the breathtaking landscapes and vibrant culture.",
        price: 1200,
        rating: 4.3
    },
    {
        image: "images/Album/wallofchina.jpeg",
        title: "China",
        subTitle: "Embark on an unforgettable journey to China, a place where dreams come true and adventure awaits at every corner. From the moment you step foot in China, you'll be swept away by the breathtaking landscapes and vibrant culture.",
        price: 1200,
        rating: 4.3
    }
]

const services = [
    {
        name: "International Travel Insurance",
        description: "We offer International travel insurance to ensure travelers' safety throughtout the journey. Making you travel worry free at all times"
    },
    {
        name: "Local Travel Assistance",
        description: "Arrangement of airport transfers, car rentals, and transportation."
    },
    {
        name: "Accommodation",
        description: "Booking services for hotels, resorts, lodges, and vacation rentals."
    },
    {
        name: "Dining",
        description: "Arrange Dining services in collaboration with local Restaurants and Food hubs"
    },
    {
        name: "Safety Guide",
        description: "Safey Guidelines during travel, assistance on security measures to be taken"
    },
    {
        name: "Health & Fitness",
        description: "Cater to your Health & Fitness requirements during the stay. Wellness retreats and spa for relaxation and rejuvenation"
    }
]

const galleryImages = [
    {
        imageUrl: "images/Album/amazonForest1.jpeg"
    },
    {
        imageUrl: "images/activity/globe.jpeg"
    },
    {
        imageUrl: "images/activity/candy.jpeg"
    },
    {
        imageUrl: "images/activity/fox.jpeg"
    },
    {
        imageUrl: "images/Loc/Zurich1.jpeg"
    },
    {
        imageUrl: "images/Loc/sydney.jpeg"
    },
    {
        imageUrl: "images/Album/colosseum.jpeg"
    },
    {
        imageUrl: "images/Loc/Amsterdam.jpeg"
    },
    
]

// Packages and services.
const packageSection = document.getElementById('package-section');
const serviceSection = document.getElementById('services-section');
const gallerySection = document.getElementById('gallery-section');

const packageBookingBtn = document.getElementById('packageBookingBtn');

// Form input elements.
const whereTo = document.getElementById('whereTo');
const persons = document.getElementById('persons');
const startDate = document.getElementById('startDate');
const endDate = document.getElementById('endDate');
const description = document.getElementById('description');

// Errors for input fields.
const whereToError = document.getElementById('whereToError');
const personsError = document.getElementById('personsError');
const startDateError = document.getElementById('startDateError');
const endDateError = document.getElementById('endDateError');
const descriptionError = document.getElementById('descriptionError');

// Booking form
const bookingForm = document.getElementById('bookingForm');

// Functions to validate the form input fields.
function validateNotEmpty(value, errorElement, errorMessage) {
    if (!value) {
        errorElement.textContent = errorMessage;
        return false;
    } else {
        errorElement.textContent = "";
        return true;
    }
}

function validatePositiveInteger(value, errorElement, errorMessage) {
    if (value < 1) {
        errorElement.textContent = errorMessage;
        return false;
    } else {
        errorElement.textContent = "";
        return true;
    }
}

function validateDateNotInPast(value, currentDateValue, errorElement, errorMessage) {
    if (value < currentDateValue) {
        errorElement.textContent = errorMessage;
        return false;
    } else {
        errorElement.textContent = "";
        return true;
    }
}

function validateEndDateAfterStartDate(endDateValue, startDateValue, errorElement, errorMessage) {
    if (endDateValue < startDateValue) {
        errorElement.textContent = errorMessage;
        return false;
    } else {
        errorElement.textContent = "";
        return true;
    }
}

function validateDescriptionLength(value, errorElement, errorMessage, minLength) {
    if (value.length < minLength) {
        errorElement.textContent = errorMessage;
        return false;
    } else {
        errorElement.textContent = "";
        return true;
    }
}

// function to handle booking form.
function handleFormSubmit(e) {
    var currentDate = new Date().toISOString().split('T')[0];

    var isValid = true;

    if (!whereTo.value || !persons.value || !startDate.value || !endDate.value || !description.value) {
        isValid &= validateNotEmpty(whereTo.value, whereToError, "Error: Destination Must be selected.");
        isValid &= validateNotEmpty(persons.value, personsError, "Error: Must be atleast 1.");
        isValid &= validateNotEmpty(startDate.value, startDateError, "Error: Must be valid.");
        isValid &= validateNotEmpty(endDate.value, endDateError, "Error: Must be valid.");
        isValid &= validateNotEmpty(description.value, descriptionError, "Error: Must be valid.");
    } else {
        isValid &= validatePositiveInteger(persons.value, personsError, "Error: Please add at least one adult.");
        isValid &= validateDateNotInPast(startDate.value, currentDate, startDateError, "Error: From Date cannot be a previous date.");
        isValid &= validateDateNotInPast(endDate.value, currentDate, endDateError, "Error: To Date cannot be a previous date.");
        isValid &= validateEndDateAfterStartDate(endDate.value, startDate.value, endDateError, "Error: End Date cannot be prior to From Date.");
        isValid &= validateDescriptionLength(description.value, descriptionError, "Error: Min 50chars.", 50);
    }

    if (isValid) {
        alert(`Your request has been received.`);
        bookingForm.reset();
    }
    e.preventDefault();
}

// Function to display alert
function submitme() {
    alert(`Your request has been received. Please login`);
}

// Function to create package cards.
function createPackage() {
    packages.map((package) => {
        let packageCard = document.createElement('div');
        let packageCardContent = document.createElement('div');
        let image = document.createElement('img');
        let title = document.createElement('h3');
        let subTitle = document.createElement('p');
        let price = document.createElement('p');
        let rating = document.createElement('div');
        let button = document.createElement('button');

        image.src = package.image;
        image.alt = package.title;
        title.textContent = package.title;
        subTitle.textContent = package.subTitle;
        price.innerHTML = `$${package.price}`;
														  
        button.textContent = 'Book';
        rating.style.marginBlock = '5px';
        price.classList.add('price');

        packageCard.classList.add('package-card');
        packageCardContent.classList.add('card-content');
        packageCardContent.appendChild(title);
        packageCardContent.appendChild(subTitle);
        packageCardContent.appendChild(price);
        packageCardContent.appendChild(rating);

        let stars = 5;
        for(let i=1; i<=Math.round(package.rating); i++) {
            let starIcon = document.createElement('i');
            starIcon.style.color = '#E5BD46';
            starIcon.style.paddingInline = '1px';
            starIcon.classList.add('bi');
            starIcon.classList.add('bi-star-fill');
            rating.appendChild(starIcon);
            stars -=1;
        }
        for(let i=1; i<=stars; i++) {
            let starIcon = document.createElement('i');
            starIcon.style.color = '#BFBFBF'
            starIcon.style.paddingInline = '1px';
            starIcon.classList.add('bi');
            starIcon.classList.add('bi-star-fill');
            rating.appendChild(starIcon);
        }

        packageCardContent.appendChild(button);
        button.classList.add('btn');
        button.classList.add('btn-warning');
        packageCard.appendChild(image);
        packageCard.appendChild(packageCardContent);
        packageSection.appendChild(packageCard)
    })
};

// Function to create service cards.
function createService() {
    services.map((service) => {
        let serviceCard = document.createElement('div');
        serviceCard.classList.add('service-item');

        let serviceName = document.createElement('h5');
        serviceName.textContent = service.name;
        let serviceDescription = document.createElement('p');
        serviceDescription.textContent = service.description;
        serviceCard.appendChild(serviceName);
        serviceCard.appendChild(serviceDescription);
        serviceSection.appendChild(serviceCard);
    })
};

// Function to create gallery cards.
function createGallery() {
    galleryImages.map((image) => {
        let galleryCard = document.createElement('div');
        galleryCard.classList.add('box');

        let galleryImage = document.createElement('img');
        galleryImage.src = image.imageUrl;
        galleryImage.alt = image.imageUrl;
        galleryCard.appendChild(galleryImage);
        gallerySection.appendChild(galleryCard);
    })
};

createPackage();
createService();
createGallery();

//Login dummy

function simLogin() {
    // Simulate login process on the server side
    const username = document.getElementById('user').value;
    const password = document.getElementById('passwd').value;

    // Simulate login process on the server side
    if (username === 'test@user.com' && password === 'test123') {
        // Display welcome message and hide the login form
        //document.getElementById('loginForm').style.display = 'none';
        alert('Welcome:'+username+' Login successful');
        document.getElementById('welcomeMessage').style.display = 'block';
        document.getElementById('loggedInUser').innerText = username;
    } else {
        alert('Invalid username or password. Try again.');
    }
}


// Event listener to submit the form on button click.
packageBookingBtn.addEventListener('click', (e) => {
    e.preventDefault();
    handleFormSubmit();
});


// Event listener to submit the form.
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleFormSubmit();
    bookingForm.reset();
});

// Event listeners to remove error messages from fields when it is updated.
document.getElementById('whereTo').addEventListener('input', function () {
    whereToError.textContent = "";
});

document.getElementById('persons').addEventListener('input', function () {
    personsError.textContent = "";
});

document.getElementById('startDate').addEventListener('input', function () {
    startDateError.textContent = "";
});

document.getElementById('endDate').addEventListener('input', function () {
    endDateError.textContent = "";
});

document.getElementById('description').addEventListener('input', function () {
    descriptionError.textContent = "";
});

// Back to top button
document.addEventListener("DOMContentLoaded", function() {
    var backToTopBtn = document.getElementById("back-to-top-btn");

    window.addEventListener("scroll", function() {
        if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
            backToTopBtn.style.display = "block";
        } else {
            backToTopBtn.style.display = "none";
        }
    });

    backToTopBtn.addEventListener("click", function() {
        
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;  
    });
});