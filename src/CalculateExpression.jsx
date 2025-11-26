export default function CalculateExpression(expr){

    try{
        const outputQueue = [];
        const operatorStack = [];

        const operators = {
            "+" : {precedence: 1, assoc: "L"},
            "-" : {precedence: 1, assoc: "L"},
            "*" : {precedence: 2, assco: "L"},
            "/" : {precedence: 2, assoc: "L"}
        };

        const numberBuffer= "";

        const flushNumber = () =>{

            if(numberBuffer>0){
              outputQueue.push(parseFloat(numberBuffer))
              numberBuffer= "";

            }
        };


        for(let char of expr){
            if("0987654321.".includes(char)){
                numberBuffer += char;
            }else if(operators[char]){
                flushNumber();
                while(operatorStack.length > 0 && 
                    operators[operatorStack[operatorStack.length - 1]] &&    
                (
                    (operators[char].assoc === "L" && )
                ))
            }
        }

    }catch{

        return "ERROR"
    }

}


