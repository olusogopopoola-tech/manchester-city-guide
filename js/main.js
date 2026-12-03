/*
  DISCOVER MANCHESTER - WEEK 4 JAVASCRIPT
  These examples deliberately use the methods taught in Week 4 Sessions 1 and 2:
  getElementById, querySelector, querySelectorAll, addEventListener,
  textContent, setAttribute, forEach, filter, arrays and setInterval.
  Save changes and use Live Preview in Chrome to observe the DOM changing.
*/

// One small additional technique: localStorage keeps favourites between pages.
let savedPlaces = [];
try {
    savedPlaces = JSON.parse(localStorage.getItem('manchesterSaved')) || [];
    if (!Array.isArray(savedPlaces)) { savedPlaces = []; }
} catch (error) {
    savedPlaces = [];
}

// Each attraction has an id such as "cathedral" or "museum".
function findPlace(id) {
    let results = ATTRACTIONS.filter(function (place) {
        return place.id === id;
    });
    return results[0];
}

function saveList() {
    try {
        localStorage.setItem('manchesterSaved', JSON.stringify(savedPlaces));
    } catch (error) {
        // If storage is unavailable, the page still works until reloaded.
    }
}

function isFavourite(id) {
    return savedPlaces.indexOf(id) !== -1;
}

function updateFavouriteCount() {
    let counters = document.querySelectorAll('[data-fav-count]');
    counters.forEach(function (counter) {
        counter.textContent = savedPlaces.length;
    });
}

function showMessage(message) {
    let area = document.getElementById('toast');
    if (area) {
        area.textContent = message;
        area.classList.add('visible');
        setTimeout(function () { area.classList.remove('visible'); }, 2600);
    }
}

// A picture tries your saved JPG first, then the real Wikimedia photo online.
function addPhoto(image, place) {
    image.src = place.image;
    image.alt = place.alt;
    image.loading = 'lazy';
    image.className = 'card-image';
    image.onerror = function () {
        image.onerror = function () {
            image.onerror = null;
            image.src = 'media/' + place.id + '.svg';
        };
        image.src = place.onlineImage;
    };
}

function changeFavourite(id) {
    if (isFavourite(id)) {
        savedPlaces = savedPlaces.filter(function (savedId) {
            return savedId !== id;
        });
        showMessage('Removed from My Places');
    } else {
        savedPlaces.push(id);          // push() was covered in W4S2 Slide 30.
        showMessage('Added to My Places');
    }
    saveList();
    updateFavouriteCount();
    refreshCards();
}

// Create one attraction card using standard DOM methods (W4S1 Slides 35-44).
function createCard(place) {
    let card = document.createElement('article');
    card.className = 'card';

    let photo = document.createElement('img');
    addPhoto(photo, place);
    card.appendChild(photo);

    let body = document.createElement('div');
    body.className = 'card-body';

    let category = document.createElement('span');
    category.className = 'tag';
    category.textContent = place.category;
    body.appendChild(category);

    let title = document.createElement('h3');
    title.textContent = place.name;
    body.appendChild(title);

    let area = document.createElement('p');
    area.className = 'place-area';
    area.textContent = place.area;
    body.appendChild(area);

    let summary = document.createElement('p');
    summary.textContent = place.intro;
    body.appendChild(summary);

    let actions = document.createElement('div');
    actions.className = 'card-actions';

    let detailsLink = document.createElement('a');
    detailsLink.className = 'btn btn-small btn-outline';
    detailsLink.href = 'details.html?place=' + place.id;
    detailsLink.textContent = 'View details';
    actions.appendChild(detailsLink);

    let saveButton = document.createElement('button');
    saveButton.type = 'button';
    saveButton.className = 'btn btn-small btn-outline';
    saveButton.textContent = isFavourite(place.id) ? '♥ Saved (remove)' : '♡ Save';
    saveButton.setAttribute('aria-pressed', String(isFavourite(place.id)));
    saveButton.addEventListener('click', function () { changeFavourite(place.id); });
    actions.appendChild(saveButton);

    let moreButton = document.createElement('button');
    moreButton.type = 'button';
    moreButton.className = 'btn btn-small btn-outline';
    moreButton.textContent = 'Show information';
    moreButton.setAttribute('aria-expanded', 'false');
    actions.appendChild(moreButton);

    let extra = document.createElement('p');
    extra.className = 'card-extra';
    extra.textContent = place.detail;
    extra.hidden = true;

    moreButton.addEventListener('click', function () {
        extra.hidden = !extra.hidden;
        moreButton.textContent = extra.hidden ? 'Show information' : 'Hide information';
        moreButton.setAttribute('aria-expanded', String(!extra.hidden));
    });

    body.appendChild(actions);
    body.appendChild(extra);
    card.appendChild(body);
    return card;
}

function showCards(elementId, places) {
    let grid = document.getElementById(elementId);
    if (!grid) { return; }   // Other pages do not contain this grid.
    grid.textContent = '';    // Clear the previous cards.
    places.forEach(function (place) {
        grid.appendChild(createCard(place));
    });
}

let currentCategory = 'All';

function showAttractions() {
    let searchBox = document.getElementById('search');
    if (!searchBox) { return; }
    let searchText = searchBox.value.toLowerCase().trim();

    // filter() is taught in W4S2 Slide 34.
    let matchingPlaces = ATTRACTIONS.filter(function (place) {
        let matchesCategory = currentCategory === 'All' || place.category === currentCategory;
        let words = (place.name + ' ' + place.category + ' ' + place.area + ' ' + place.intro).toLowerCase();
        let matchesSearch = words.indexOf(searchText) !== -1;
        return matchesCategory && matchesSearch;
    });
    showCards('attraction-grid', matchingPlaces);
    document.getElementById('results-count').textContent = matchingPlaces.length + ' places';
    document.getElementById('no-results').hidden = matchingPlaces.length > 0;
}

function showFavourites() {
    if (!document.getElementById('favourites-grid')) { return; }
    let list = ATTRACTIONS.filter(function (place) { return isFavourite(place.id); });
    showCards('favourites-grid', list);
    document.getElementById('favourites-empty').hidden = list.length > 0;
}

function showDetails() {
    let target = document.getElementById('detail-content');
    if (!target) { return; }
    let id = window.location.search.replace('?place=', '');
    let place = findPlace(id);
    target.textContent = '';
    if (!place) {
        target.textContent = 'Attraction not found. Return to the attractions page.';
        return;
    }
    let wrapper = document.createElement('div');
    wrapper.className = 'detail-layout';
    let image = document.createElement('img');
    addPhoto(image, place);
    wrapper.appendChild(image);
    let content = document.createElement('div');
    let title = document.createElement('h2');
    title.textContent = place.name;
    content.appendChild(title);
    let description = document.createElement('p');
    description.textContent = place.detail;
    content.appendChild(description);
    let tip = document.createElement('p');
    tip.textContent = 'Visitor tip: ' + place.tip;
    content.appendChild(tip);
    let saveButton = document.createElement('button');
    saveButton.className = 'btn btn-accent';
    saveButton.type = 'button';
    saveButton.textContent = isFavourite(place.id) ? 'Remove from My Places' : 'Save to My Places';
    saveButton.addEventListener('click', function () { changeFavourite(place.id); });
    content.appendChild(saveButton);
    wrapper.appendChild(content);
    target.appendChild(wrapper);
}

function refreshCards() {
    showAttractions();
    showFavourites();
    showDetails();
    showCards('featured-grid', ATTRACTIONS.slice(0, 3));
}

function prepareSearchAndFilters() {
    let searchBox = document.getElementById('search');
    if (searchBox) {
        searchBox.addEventListener('input', showAttractions);
    }
    let buttons = document.querySelectorAll('[data-category]');
    buttons.forEach(function (button) {
        button.addEventListener('click', function (ev) {
            currentCategory = ev.target.getAttribute('data-category');
            buttons.forEach(function (other) {
                other.classList.remove('active');
                other.setAttribute('aria-pressed', 'false');
            });
            button.classList.add('active');
            button.setAttribute('aria-pressed', 'true');
            showAttractions();
        });
    });
}

function prepareMobileMenu() {
    let button = document.getElementById('nav-toggle');
    let navigation = document.getElementById('site-nav');
    if (!button || !navigation) { return; }
    button.addEventListener('click', function () {
        let open = button.getAttribute('aria-expanded') === 'true';
        navigation.classList.toggle('open');
        button.setAttribute('aria-expanded', String(!open));
        button.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
    });
}

function prepareContactForm() {
    let form = document.getElementById('contact-form');
    if (!form) { return; }
    form.addEventListener('submit', function (ev) {
        ev.preventDefault();  // W4S2 Slides 24-25: prevent the default refresh.
        let name = document.getElementById('full-name');
        let email = document.getElementById('email');
        let message = document.getElementById('message');
        let nameError = document.getElementById('name-error');
        let emailError = document.getElementById('email-error');
        let messageError = document.getElementById('message-error');
        let status = document.getElementById('form-status');
        nameError.textContent = '';
        emailError.textContent = '';
        messageError.textContent = '';

        let valid = true;
        if (name.value.trim().length < 2) {
            nameError.textContent = 'Please enter your full name.';
            valid = false;
        }
        if (email.value.indexOf('@') < 1 || email.value.indexOf('.') === -1) {
            emailError.textContent = 'Please enter a valid email address.';
            valid = false;
        }
        if (message.value.trim().length < 10) {
            messageError.textContent = 'Please enter at least 10 characters.';
            valid = false;
        }
        if (valid) {
            status.textContent = 'Your enquiry has passed validation. Please use the venue links for direct enquiries.';
            status.style.color = '#17614d';
            form.reset();
        } else {
            status.textContent = 'Please correct the highlighted fields.';
            status.style.color = '#9d2525';
        }
    });
}

// The image rotator follows the exact currentIndex++ / if pattern from W4S2 Slide 40.
let imageAr = [
    {src: 'media/manchester-skyline.jpeg', online: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Manchester_Skyline_2025.jpg/1280px-Manchester_Skyline_2025.jpg', alt: 'Manchester skyline at dusk'},
    {src: 'media/cathedral.jpeg', online: ATTRACTIONS[0].onlineImage, alt: ATTRACTIONS[0].alt},
    {src: 'media/museum.jpeg', online: ATTRACTIONS[1].onlineImage, alt: ATTRACTIONS[1].alt},
    {src: 'media/park.jpeg', online: ATTRACTIONS[2].onlineImage, alt: ATTRACTIONS[2].alt}
];
let currentIndex = 0;

function setHeroPhoto() {
    let photo = document.getElementById('hero-image');
    if (!photo) { return; }
    photo.src = imageAr[currentIndex].src;
    photo.alt = imageAr[currentIndex].alt;
    photo.onerror = function () {
        photo.onerror = function () {
            photo.onerror = null;
            photo.src = 'media/manchester-skyline.svg';
        };
        photo.src = imageAr[currentIndex].online;
    };
}

function chgImage() {
    currentIndex++;
    if (currentIndex >= imageAr.length) {
        currentIndex = 0;
    }
    setHeroPhoto();
}

// All HTML elements are ready because the scripts load with defer (W4S1 Slide 23).
prepareMobileMenu();
prepareSearchAndFilters();
prepareContactForm();
updateFavouriteCount();
refreshCards();
let nextButton = document.getElementById('hero-next');
if (nextButton) {
    nextButton.addEventListener('click', chgImage);
    setHeroPhoto();
    setInterval(chgImage, 6000); // Run the same function every 6 seconds.
}
