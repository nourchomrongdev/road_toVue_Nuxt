
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const input = (question) => {
    return new Promise(resolve => {
        rl.question(question, resolve);
    });
};

async function main() {

    while (true) {

        const a = Number(await input("Enter a: "));
        const b = Number(await input("Enter b: "));
        const operator = await input("Enter operator (+, -, *, /): ");

        let result;

        switch (operator) {
            case "+":
                result = a + b;
                break;

            case "-":
                result = a - b;
                break;

            case "*":
                result = a * b;
                break;

            case "/":
                if (b === 0) {
                    console.log("Cannot divide by zero!");
                    continue;
                }
                result = a / b;
                break;

            default:
                console.log("Invalid operator!");
                continue;
        }

        console.log("Result:", result);

        const again = await input("Continue? (y/n): ");

        if (again.toLowerCase() !== "y") {
            break;
        }

        console.log("--------------------");
    }

    console.log("Calculator closed.");
    rl.close();
}

main();
