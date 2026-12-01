
function getMonthName(month) {
    const months = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];

    if (Number.isInteger(month) && month >= 1 && month <= 12) {
        return months[month - 1];
    } else {
        return "Invalid Month";
    }
}

// Input
let month = prompt("Enter a month number (1-12):");

// Display result
console.log(getMonthName(Number(month)));

module.exports = getMonthName;