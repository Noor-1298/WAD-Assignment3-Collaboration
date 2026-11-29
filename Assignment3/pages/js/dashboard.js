document.addEventListener("DOMContentLoaded", function () {
    //summary cards
    let summaryCards = [
        {
            title: "Total Products",
            value: 24
        },
        {
            title: "Active Warranties",
            value: 13
        },
        {
            title: "Expiring Soon",
            value: 2
        },
        {
            title: "Expired Warranties",
            value: 4
        }
    ];


    let summaryContainer = document.getElementById("summary-card");

    summaryCards.forEach(function (card) {

        let article = document.createElement("article");
        article.className = "summary-card";

        let heading = document.createElement("h3");
        heading.textContent = card.title;

        let paragraph = document.createElement("p");
        paragraph.textContent = card.value;

        article.appendChild(heading);
        article.appendChild(paragraph);

        summaryContainer.appendChild(article);

    });

    //summary cards
    let recentDocuments = [
        {
            name: "Leptop",
            type: "Reciept"
        },
        {
            name: "Headphones",
            type: "Invoice"
        },
        {
            name: "Smart Watch",
            type: "Warranty Card"
        }
    ];
    let documentContainer = document.getElementById("recent-documents");

    // ================= Recently Uploaded Documents =================
    function displayDocuments(documentsList) {

        documentContainer.innerHTML = "";

        documentsList.forEach(function (doc) {

            let row = document.createElement("tr");

            let nameCell = document.createElement("td");
            nameCell.textContent = doc.name;

            let typeCell = document.createElement("td");
            typeCell.textContent = doc.type;

            let actionCell = document.createElement("td");

            let viewLink = document.createElement("a");
            viewLink.textContent = "View";
            viewLink.href = "My products.html";

            actionCell.appendChild(viewLink);

            row.appendChild(nameCell);
            row.appendChild(typeCell);
            row.appendChild(actionCell);

            documentContainer.appendChild(row);

        });

    }
    let documentSearch = document.getElementById("documentSearch");
    let documentType = document.getElementById("documentType");
    let documentSort = document.getElementById("documentSort");
    // filter and sort documents
    function filterAndSortDocuments() {

        let searchText = documentSearch.value.toLowerCase();
        let selectedType = documentType.value;


        // Filter documents
        let filteredDocuments = recentDocuments.filter(function (doc) {

            let matchesSearch =
                doc.name.toLowerCase().includes(searchText) ||
                doc.type.toLowerCase().includes(searchText);

            let matchesType =
                selectedType === "All" ||
                doc.type === selectedType;

            return matchesSearch && matchesType;

        });


        // Sort documents
        if (documentSort.value === "name-asc") {

            filteredDocuments.sort(function (a, b) {
                return a.name.localeCompare(b.name);
            });

        }

        else if (documentSort.value === "name-desc") {

            filteredDocuments.sort(function (a, b) {
                return b.name.localeCompare(a.name);
            });

        }


        // Display documents
        displayDocuments(filteredDocuments);

    }


    // Initially show all documents
    displayDocuments(recentDocuments);


    // Event listeners
    documentSearch.addEventListener("input", filterAndSortDocuments);

    documentType.addEventListener("change", filterAndSortDocuments);

    documentSort.addEventListener("change", filterAndSortDocuments);

    recentDocuments.forEach(function (doc) {

        let row = document.createElement("tr");
        let nameCell = document.createElement("td");
        nameCell.textContent = doc.name;

        let typeCell = document.createElement("td");
        typeCell.textContent = doc.type;

        let actionCell = document.createElement("td");
        let viewLink = document.createElement("a");
        viewLink.textContent = "View";
        viewLink.href = "My products.html";
        actionCell.appendChild(viewLink);

        row.appendChild(nameCell);
        row.appendChild(typeCell);
        row.appendChild(actionCell);

        documentContainer.appendChild(row);
    });

    let upcomingWarranties = [
        {
            product: "Laptop",
            purchaseDate: "15-Oct 2025",
            expiryDate: "13-Sep 2026",
            status: "Expiring Soon"
        },
        {
            product: "Headphones",
            purchaseDate: "15-Oct 2025",
            expiryDate: "13-Sep 2026",
            status: "Active"
        },
        {
            product: "Smart Watch",
            purchaseDate: "18-Oct 2025",
            expiryDate: "14-Sep 2026",
            status: "Expired"
        }
    ];
    // ================= Warranty Table =================

    let warrantyContainer = document.getElementById("upcoming-warranties");

    let warrantySearch = document.getElementById("warrantySearch");
    let warrantyStatus = document.getElementById("warrantyStatus");
    let warrantySort = document.getElementById("warrantySort");


    // Function to display warranties
    function displayWarranties(warrantyList) {

        warrantyContainer.innerHTML = "";

        warrantyList.forEach(function (warranty) {

            let row = document.createElement("tr");

            let productCell = document.createElement("td");
            productCell.textContent = warranty.product;

            let purchaseCell = document.createElement("td");
            purchaseCell.textContent = warranty.purchaseDate;

            let expiryCell = document.createElement("td");
            expiryCell.textContent = warranty.expiryDate;

            let statusCell = document.createElement("td");
            statusCell.textContent = warranty.status;

            row.appendChild(productCell);
            row.appendChild(purchaseCell);
            row.appendChild(expiryCell);
            row.appendChild(statusCell);

            warrantyContainer.appendChild(row);

        });

    }


    // Function to filter and sort warranties
    function filterAndSortWarranties() {

        let searchText = warrantySearch.value.toLowerCase();//.toLowerCase() so the search is case-insensitive
        let selectedStatus = warrantyStatus.value; //reading selected status

        // Step 1: Filter warranties
        let filteredWarranties = upcomingWarranties.filter(function (warranty) {

            let matchesName = warranty.product.toLowerCase().includes(searchText);

            let matchesStatus = selectedStatus === "All" ||
                warranty.status === selectedStatus;

            return matchesName && matchesStatus;

        });


        // Sort warranties
        if (warrantySort.value === "name-asc") {

            filteredWarranties.sort(function (a, b) {
                return a.product.localeCompare(b.product);
            });

        }

        else if (warrantySort.value === "expiry-asc") {

            filteredWarranties.sort(function (a, b) {
                return new Date(a.expiryDate) - new Date(b.expiryDate);
            });

        }

        else if (warrantySort.value === "expiry-desc") {

            filteredWarranties.sort(function (a, b) {
                return new Date(b.expiryDate) - new Date(a.expiryDate);
            });

        }


        // Display the final result
        displayWarranties(filteredWarranties);

    }


    // Display all warranties when page loads
    displayWarranties(upcomingWarranties);


    // Event listeners for filtering and sorting
    warrantySearch.addEventListener("input", filterAndSortWarranties);

    warrantyStatus.addEventListener("change", filterAndSortWarranties);

    warrantySort.addEventListener("change", filterAndSortWarranties);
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