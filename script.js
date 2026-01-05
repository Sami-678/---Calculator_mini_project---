//1.  this would be our  blank string as no item is place in it , string is the elements written in the input box 
let string = " ";

// 2. we have to apply the event listner on all buttons ,insted of writtind document.getelementbyid , we use queryselectorall to select all buttons
let buttons = document.querySelectorAll(".btn");

// 3. make an array from these buttons and make a foreach (function) on it and put the buttons in the bracket of that function

Array.from(buttons).forEach((buttons) => {
    // 4 add an event listner on buttons for click
    // .) this will help the buttons when we type any number , it automatically shows the button class in console box
    buttons.addEventListener('click', (e) => {
    
    // 6. for equal to button we have to makee a separate event listner

    if(e.target.innerHTML == '='){
        // 7. this will help to evaluate the string when equal to button is clicked
        string = eval(string);
        document.querySelector('input').value = string;

    }
    // 8 for clear the input box
    else if(e.target.innerHTML == 'C'){
        string = " ";
        document.querySelector('input').value = string;
    }
// 9 as equal to also show in the input box , so we have to put our related code in else statement
    else{

        console.log(e.target);
        // 5.e.target helps to target the particular button which is clicked
        string = string + e.target.innerHTML;
        document.querySelector('input').value = string;
        }
    });


})