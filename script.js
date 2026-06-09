const display = document.getElementById("display");
let currentExpression = "";

// Добавление цифры на экран
function appendNumber(number) {
    if (display.innerText === "0" || display.innerText === "Ошибка") {
        display.innerText = number;
    } else {
        display.innerText += number;
    }
    currentExpression += number;
}

// Добавление оператора (+, -, *, /)
function appendOperator(operator) {
    let displayOp = operator;
    if (operator === '*') displayOp = '×';
    if (operator === '/') displayOp = '÷';
    
    display.innerText += ` ${displayOp} `;
    currentExpression += operator;
}

// Очистка экрана
function clearDisplay() {
    display.innerText = "0";
    currentExpression = "";
}

// Выполнение вычислений
function calculate() {
    try {
        // Функция eval считает строку с математическим выражением
        let result = eval(currentExpression);
        
        // Округляем длинные числа, чтобы они красиво влезали в экран
        if (!Number.isInteger(result)) {
            result = result.toFixed(2);
        }
        
        display.innerText = result;
        currentExpression = result.toString();
    } catch (error) {
        display.innerText = "Ошибка";
        currentExpression = "";
    }
}