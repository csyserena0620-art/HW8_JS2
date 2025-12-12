window.onload = function() {
    const btn = document.getElementById("calcBtn");
    const resultDiv = document.getElementById("result");
    const operatorSelect = document.getElementById("operator");

    // 選擇運算符時，更新按鈕文字
    operatorSelect.addEventListener("change", function() {
        const op = operatorSelect.value;
        switch(op){
            case '+': btn.textContent = "Add"; break;
            case '-': btn.textContent = "Subtract"; break;
            case '*': btn.textContent = "Multiply"; break;
            case '/': btn.textContent = "Divide"; break;
        }
    });

    // 點擊按鈕計算
    btn.addEventListener("click", function() {
        const num1 = parseFloat(document.getElementById("num1").value);
        const num2 = parseFloat(document.getElementById("num2").value);
        const operator = operatorSelect.value;

        if(isNaN(num1) || isNaN(num2)){
            alert("請輸入有效數字");
            return;
        }

        let result;
        switch(operator){
            case '+': result = num1 + num2; break;
            case '-': result = num1 - num2; break;
            case '*': result = num1 * num2; break;
            case '/': 
                if(num2===0){ alert("錯誤：除數不能為 0"); return; }
                result = num1 / num2; break;
        }

        resultDiv.textContent = `Result = ${result.toFixed(2)}`;
    });
}
