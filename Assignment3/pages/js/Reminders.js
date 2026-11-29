document.addEventListener("DOMContentLoaded", function () {
// Reminder data
let reminders = [
    {
        product: "Laptop",
        expiryDate: "21/10/2026"
    },
    {
        product: "Headphones",
        expiryDate: "15/12/2026"
    },
    {
        product: "Smart Watch",
        expiryDate: "10/01/2027"
    }
];
let reminderContainer = document.getElementById("reminder-container")
reminders.forEach(function(reminder) {

    let article = document.createElement("article");
    article.className = "card-for-reminder";

    let heading = document.createElement("h3");
    heading.textContent = reminder.product;

    let paragraph = document.createElement("p");
    paragraph.textContent = "Expiration Date: " + reminder.expiryDate;

    article.appendChild(heading);
    article.appendChild(paragraph);

    reminderContainer.appendChild(article);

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
});
