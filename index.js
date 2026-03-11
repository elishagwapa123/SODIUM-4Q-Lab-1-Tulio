function validateForm() {

    let costumerName = document.forms["checkout-grocery"]["costumer"].value;

    if (costumerName.trim() === "") {
        alert("Enter name!");
        return false;
    }

    return true;
}