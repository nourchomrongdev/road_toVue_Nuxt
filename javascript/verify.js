const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("You must be at least 18 years old. Continue? (yes/no): ", (confirm) => {

    if (confirm.toLowerCase() !== "yes") {
        console.log("Access denied!");
        rl.close();
        return;
    }

    rl.question("What's your name? ", (name) => {

        rl.question("What's your age? ", (age) => {

            age = Number(age);

            if (age >= 18) {
                console.log(`Welcome ${name}!`);
            } else {
                console.log(`Sorry ${name}, you must be at least 18 years old.`);
            }

            rl.close();
        });
    });
});