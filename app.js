var display = document.getElementById('display')

function inputNumber(a){
    if (display.innerText === "0" && display !== ".") {
        display.innerText = a
    } else {
        display.innerText += a
    }
}

function clearDisplay(){
    display.innerText = 0
}

function operator(b){
    var length = display.innerText
    var op = length.slice(-1)

    var sign = ["+", "-", "*", "/", "."]
    for (var i = 0; i < sign.length; i++) {
        if (op === sign[i]) {
            return;
        }
    }

    if (display.innerText === "0" && display !== ".") {
        display.innerText = 0
    } else {
        display.innerText += b
    }

}

function percent(){
    var result = display.innerText
    var num = Number(result)

    display.innerText = num / 100
}

function plusMinus() {
    var result = display.innerText

    if(result.slice(0,1) === "-"){
        display.innerText = result.slice(1)
    } else{
        display.innerText = "-" + display.innerText
    }
}

function equal(){
    var equal = eval(display.innerText)
    display.innerText = equal
}