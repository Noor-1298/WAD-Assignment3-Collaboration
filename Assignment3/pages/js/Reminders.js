document.addEventListener("DOMContentLoaded", function () {
    // Reminder data
    let reminders = [
        {
            id: 1, //adding ids for part 3 of assignment for event delegation
            product: "Laptop",
            expiryDate: "21/10/2026",
            selected: false //selected property for part3
        },
        {
            id: 2,
            product: "Headphones",
            expiryDate: "15/12/2026",
            selected: false
        },
        {
            id: 3,
            product: "Smart Watch",
            expiryDate: "10/01/2027",
            selected: false
        }
    ];

    let reminderContainer = document.getElementById("reminder-container");

    //for event delegation in part3
    //for event delegation in part3
    reminderContainer.addEventListener("click", function (event) {

        if (event.target.dataset.action === "select") {

            let clickedId = Number(event.target.dataset.id);

            let clickedReminder = reminders.find(function (reminder) {
                return reminder.id === clickedId;
            });
            if (clickedReminder) {
                clickedReminder.selected = !clickedReminder.selected;
            }
            console.log(clickedReminder);
            updateSummary(); //part 3 for .reduce()
        }

    });

    //=========================Social Media Icons=========================

    var socialLinks = [
        {
            href: "https://www.facebook.com",
            image: "facebook.png",
            alt: "Facebook-Image",
        },
        {
            href: "https://www.twitter.com",
            image: "twitter.png",
            alt: "Twitter-Image",
        },
        {
            href: "https://www.instagram.com",
            image: "instagram.png",
            alt: "Instagram-Image",
        },
        {
            href: "https://www.youtube.com",
            image: "youtube.png",
            alt: "YouTube-Image",
        }
    ];

    var container = document.getElementById("socialIcons");

    socialLinks.forEach(function (social) {

        // Creating anchor
        var a = document.createElement("a");
        a.href = social.href;
        a.target = "_blank";

        // Creating image
        var img = document.createElement("img");
        img.src = "../../assets/images/" + social.image;
        img.alt = social.alt;

        // Adding image inside anchor
        a.appendChild(img);

        // Adding anchor inside main container
        container.appendChild(a);

    });

    //=============================================================
    //===================Search And Filter=========================

    //Search and sort
    let reminderSearch = document.getElementById("search");
    let searchForm = document.querySelector(".search-line");
    let sortReminders = document.getElementById("sortReminders");
    let selectedSummary = document.getElementById("selectedSummary");
    //for .reduce part 3 of assignment
    function updateSummary() {

        let totalSelected = reminders.reduce(function (total, reminder) {

            if (reminder.selected === true) {
                return total + 1;
            }

            return total;

        }, 0);

        selectedSummary.textContent = "Selected Reminders: " + totalSelected;

    }
    function convertDate(date) {
        let parts = date.split("/");
        return new Date(parts[2], parts[1] - 1, parts[0]).getTime()
    }

    function updateReminders() {

        // Get search input
        let searchValue = reminderSearch.value.toLowerCase();

        // FILTERING
        let filteredReminders = reminders.filter(
            reminder => reminder.product.toLowerCase().includes(searchValue)
        );

        // SORTING
        let sortedReminders = [...filteredReminders];

        let sortValue = sortReminders.value;

        if (sortValue === "default") {

            // Original order is maintained

        }

        else if (sortValue === "earliest") {

            sortedReminders.sort(function (a, b) {

                return convertDate(a.expiryDate) -
                    convertDate(b.expiryDate);

            });

        }

        else if (sortValue === "latest") {

            sortedReminders.sort(function (a, b) {

                return convertDate(b.expiryDate) -
                    convertDate(a.expiryDate);

            });

        }

        else if (sortValue === "alphabetical") {

            sortedReminders.sort(function (a, b) {

                return a.product.localeCompare(b.product);

            });

        }

        // DISPLAY REMINDERS

        reminderContainer.innerHTML = "";

        if (sortedReminders.length === 0) {

            reminderContainer.textContent = "No reminders found.";

        }

        else {

            sortedReminders.forEach(function (reminder) {

                let article = document.createElement("article");

                article.className = "card-for-reminder";

                let heading = document.createElement("h3");

                heading.textContent = reminder.product;

                let paragraph = document.createElement("p");

                paragraph.textContent =
                    "Expiration Date: " + reminder.expiryDate;

                // Creating button for part 3 of assignment
                let button = document.createElement("button");
                button.textContent = reminder.selected ? "Deselect Reminder" : "Select Reminder";
                button.dataset.id = reminder.id;
                button.dataset.action = "select";

                article.appendChild(heading);

                article.appendChild(paragraph);

                article.appendChild(button);

                reminderContainer.appendChild(article);

            });

        }

    }

    // Display products initially
    updateReminders();
    updateSummary();
    // Search event
    reminderSearch.addEventListener("input", function () {

        updateReminders();

    });

    // Sorting event
    sortReminders.addEventListener("change", function () {

        updateReminders();
        updateReminders();
    });

    // Prevent form submission
    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

    });

});