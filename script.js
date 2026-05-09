
// DISCOUNT CALCULATOR
function calculateDiscount () {
    let Amount = document.getElementById("enterAmount").value;
    let Discount = document.getElementById("enterDiscount").value;
    let discount_Amount = (Amount * Discount) / 100;
    let Original_Amount = Amount - discount_Amount;
    document.getElementById("originalPrice").innerHTML = "Original Amount: ₦" + Original_Amount;
    document.getElementById("discountAmount").innerHTML = "Discount Amount: ₦" + discount_Amount;
}