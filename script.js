const inputText= document.getElementById("inputtext");
const outputText = document.querySelector(".output")
const showBtn = document.querySelector(".show");

function show(){
    const userInput = inputText.value;

    outputText.innerHTML = userInput;

    inputText.value = "";

}

showBtn.addEventListener("click", show);
/*inputText.addEventListener("input", ()=>{
    outputText.innerText = inputText.value;
}); updating while typing*/