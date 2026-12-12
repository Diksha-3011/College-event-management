
let search = document.getElementById("search");

if (search) {
    search.addEventListener("keyup", function () {
        let value = search.value.toLowerCase();
        let events = document.getElementsByClassName("event");

        for (let i = 0; i < events.length; i++) {
            let name = events[i].getElementsByTagName("h3")[0].innerText.toLowerCase();

            if (name.includes(value)) {
                events[i].style.display = "block";
            } else {
                events[i].style.display = "none";
            }
        }
    });
}

function validEmail(email) {
    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

let registration = document.getElementById("registration");

if (registration) {

    let params = new URLSearchParams(window.location.search);
    let selectedEvent = params.get("event");

    if (selectedEvent) {
        document.getElementById("event").value = selectedEvent;
    }

    registration.addEventListener("submit", function (e) {
        e.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let event = document.getElementById("event").value;

        if (!/^[A-Za-z ]{5,}$/.test(name)) {
            alert("Name must contain at least 5 letters.");
        }
        else if (!validEmail(email)) {
            alert("Please enter a valid email address.");
        }
        else if (!/^\d{10}$/.test(phone)) {
            alert("Phone number must contain exactly 10 digits.");
        }
        else if (event === "") {
            alert("Please select an event.");
        }
        else {
            alert("Registration successful!");
            registration.reset();
        }
    });
}

let contactform = document.getElementById("contactform");

if (contactform) {

    contactform.addEventListener("submit", function (e) {
        e.preventDefault();

        let name = document.getElementById("contactname").value.trim();
        let email = document.getElementById("contactemail").value.trim();
        let msg = document.getElementById("contactmsg").value.trim();

        if (!/^[A-Za-z ]{5,}$/.test(name)) {
            alert("Name must contain at least 5 letters.");
        }
        else if (!validEmail(email)) {
            alert("Please enter a valid email address.");
        }
        else if (msg === "") {
            alert("Please enter your message.");
        }
        else {
            alert("Message submitted successfully!");
            contactform.reset();
        }
    });
}
