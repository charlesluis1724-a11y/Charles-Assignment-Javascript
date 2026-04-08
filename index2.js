let myElement = document.getElementById('button1');
let count = "show results"
myElement.addEventListener("click", function (e) {
    const myList = document.getElementById('ul1');
    const myItem = document.createElement('li');
    myItem.innerText = count;
    //count++;
    myList.appendChild(myItem);

});