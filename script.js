 // Lost item form
document.getElementById("lostForm").onsubmit = function(e) {
    e.preventDefault();

    let report = {
        type: "Lost",
        studentName: this.querySelector('input[placeholder="Student Name"]').value,
        studentId: this.querySelector('input[placeholder="Student ID"]').value,
        itemName: this.querySelector('input[placeholder="Item Name"]').value,
        category: this.querySelector("select").value,
        location: this.querySelector('input[placeholder="Location Lost"]').value,
        date: this.querySelector('input[type="date"]').value,
        description: this.querySelector("textarea").value
    };

    saveReport(report);

    alert("✅ Lost item report submitted successfully!");

    this.reset();

    showReports();

    // Open Status section
    document.getElementById("status").scrollIntoView({
        behavior: "smooth"
    });
};


// Found item form
document.getElementById("foundForm").onsubmit = function(e) {
    e.preventDefault();

    let report = {
        type: "Found",
        studentName: this.querySelector('input[placeholder="Your Name"]').value,
        studentId: this.querySelector('input[placeholder="Student ID"]').value,
        itemName: this.querySelector('input[placeholder="Item Name"]').value,
        category: this.querySelector("select").value,
        location: this.querySelector('input[placeholder="Location Found"]').value,
        date: this.querySelector('input[type="date"]').value,
        description: this.querySelector("textarea").value
    };

    saveReport(report);

    alert("✅ Found item report submitted successfully!");

    this.reset();

    showReports();

    // Open Status section
    document.getElementById("status").scrollIntoView({
        behavior: "smooth"
    });
};


// Save report in browser
function saveReport(report) {

    let reports = JSON.parse(localStorage.getItem("campusReports")) || [];

    report.id = Date.now();
    report.status = "Submitted";

    reports.push(report);

    localStorage.setItem("campusReports", JSON.stringify(reports));
}


// Show submitted reports
function showReports() {

    let reports = JSON.parse(localStorage.getItem("campusReports")) || [];

    let statusBox = document.getElementById("statusReports");

    if (!statusBox) {
        return;
    }

    statusBox.innerHTML = "";

    if (reports.length === 0) {

        statusBox.innerHTML = `
            <div class="card">
                <h3>📋 No Reports</h3>
                <p>No reports have been submitted yet.</p>
            </div>
        `;

        return;
    }


    reports.forEach(function(report) {

        let card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <h3>
                ${report.type === "Lost" ? "🔴 Lost Item" : "🟢 Found Item"}
            </h3>

            <p><strong>Item:</strong> ${report.itemName}</p>

            <p><strong>Category:</strong> ${report.category}</p>

            <p><strong>Location:</strong> ${report.location}</p>

            <p><strong>Date:</strong> ${report.date}</p>

            <p><strong>Student:</strong> ${report.studentName}</p>

            <p><strong>Student ID:</strong> ${report.studentId}</p>

            <p><strong>Description:</strong> ${report.description}</p>

            <p>
                <strong>Status:</strong>
                <span style="color:green;">
                    🟢 ${report.status}
                </span>
            </p>
        `;

        statusBox.appendChild(card);

    });
}


// Claim form
document.getElementById("claimForm").onsubmit = function(e) {

    e.preventDefault();

    alert("✅ Claim request submitted successfully!");

    this.reset();
};


// Search items
document.getElementById("search").onkeyup = function() {

    let text = this.value.toLowerCase();

    document.querySelectorAll(".item").forEach(function(item) {

        if (item.innerText.toLowerCase().includes(text)) {

            item.style.display = "block";

        } else {

            item.style.display = "none";

        }

    });

};


// Show saved reports when page loads
showReports();