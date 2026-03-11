const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

const dubaicookiePrice = 150;
const matchapowderPrice = 250;

function processData(){

    let costumerName = PARAMS.get("costumer");

    let dubaicookieItems = PARAMS.get("dubaicookieItems");
    let matchaItems = PARAMS.get("matchaItems");
    let costumerMoney = PARAMS.get("moneyAmount");

    document.getElementById("greetings").innerText = `Hello, ${costumerName} gwapa/gwapo!`;

    document.getElementById("dubaicookieItems").innerText =`You bought ${dubaicookieItems} Dubai Chewy Cookies`;

    document.getElementById("matchaItems").innerText =`You bought ${matchaItems} Matcha Powder packs`;

    let total =(dubaicookiePrice * dubaicookieItems) + (matchapowderPrice * matchaItems);

    document.getElementById("total").innerText = `Your total is ${total} pesos`;

    document.getElementById("money").innerText =`Money given: ${costumerMoney} pesos`;

    let result;
    if (costumerMoney < total){
        result = "You don't have enough money";
    }
    else{
        result = costumerMoney - total;
    }

    document.getElementById("result").innerText = `Your change is ${result}`;
}