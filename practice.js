let counter = 0;  
let option;        

do {
    option = parseInt(prompt(
        "Current Counter Value: " + counter + "\n\n" +
        "Choose an option:\n" +
        "1. Increment counter\n" +
        "2. Decrement counter\n" +
        "4. Exit"
    ));

    switch (option) {
        case 1:
            counter++;
            console.log("Counter incremented to: " + counter);
            break;

        case 2:
            counter--;
            console.log("Counter decremented to: " + counter);
            break;

        case 4:
            console.log("Exiting program...");
            break;

        default:
            console.log("Invalid option. Please try again.");
    }

} while (option !== 4);