console.log("Running")

let textbox=document.getElementById("textbox");
let inputSlider=document.getElementById("inputSlider");
let passbox=document.getElementById("passbox");
let sliderValue=document.getElementById("sliderValue");
let lowercase=document.getElementById("lowercase");
let uppercase=document.getElementById("uppercase");
let number=document.getElementById("number");
let symbols=document.getElementById("symbols");
let btn=document.getElementById("btn");
let copyIcon=document.getElementById("copyIcon");

sliderValue.textContent= inputSlider.value
inputSlider.addEventListener(`input`,()=>{
    sliderValue.textContent= inputSlider.value
})

btn.addEventListener(`click`,()=>{
    passbox.value=generatePassword();
})

let lowerchars="abcdefghijklmnopqrstuvwxyz"
let upperchars="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let allnumber="0123456789"
let allsymbols="@#$%&"

function generatePassword (){
    let genpass="";
    let allchars="";

    allchars +=lowercase.checked? lowerchars:"";
    allchars +=uppercase.checked? upperchars:"";
    allchars +=number.checked? allnumber:"";
    allchars +=symbols.checked? allsymbols:"";

    if (allchars==""|| allchars.length==0){
        return genpass;
    }

    // let i=1
    // while(i<=inputSlider.value){
        
    //     genpass += allchars.charAt(Math.floor(Math.random()* allchars.length));
    //     i++;
    // }

    for (let i = 1; i <=inputSlider.value; i++) {
        
        genpass += allchars.charAt(Math.floor(Math.random()* allchars.length));
        
    }

    return genpass;
}

for (let index = 0; index < array.length; index++) {
    const element = array[index];
    
}



