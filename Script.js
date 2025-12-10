const inputSlider = document.querySelector("[data-lengthSlider]");
const lengthDisplay = document.querySelector("[data-lengthNumber]");
const passwordDisplay = document.querySelector("[data-passwordDisplay]");
const copyBtn = document.querySelector("[data-copy]");
const copyMsg = document.querySelector("[data-copyMsg]");
const uppercaseCheck = document.querySelector("#upparcase");
const lowercaseCheck = document.querySelector("#lowercase");
const numberCheck = document.querySelector("#numbers");
const symbolCheck = document.querySelector("#symbols");
const indicator = document.querySelector("[data-indicator]");
const generateBtn = document.querySelector(".generateButton");
const allCheckBox = document.querySelectorAll("input[type=checkbox]");
  const symbols = "!@#$%^&*()_+[]{};:<>?/|~";


let password = "";
let passwordLength = 10;
let checkCount = 1;

handleSlider();
setIndicator("#ccc");

function handleSlider(){
    inputSlider.value = passwordLength;
    lengthDisplay.innerText = passwordLength;

}
function setIndicator(color){
  indicator.style.backgroundColor=color;
  //shadwo
}

function getRndInteger(min,max){
  return Math.floor(Math.random()* (max-min))+min ;
}
function generateRandomNumber(){
  return getRndInteger(0,9);
}
function generateLowerCase(){
  return String.fromCharCode(getRndInteger(97,123))
}
function generateUpperCase(){
  return String.fromCharCode(getRndInteger(65,91))
}
function generateSymbol(){
  const randNum=getRndInteger(0,symbols.length);
  return symbols.charAt(randNum);

}
function calcStrength(){
  let hasUpper=false;
  let hasLower=false;
  let hasNum=false;
  let hasSym=false;
  if(uppercaseCheck.checked) hasUpper=true;
  if(lowercaseCheck.checked) hasLower=true;
  if(numberCheck.checked) hasNum=true;
  if(symbolCheck.checked) hasSym=true;
  if(hasUpper && hasLower &&(hasNum||hasSym)&& passwordLength >=8){
    setIndicator("#0f0");
  } else if(
    (hasLower||hasUpper) &&
    (hasNum || hasSym) &&
    passwordLength>=6

  ){
    setIndicator("#ff0");

  } else{
    setIndicator("#f00");
  }
}
async function copyContent(){
   try{
    await navigator.clipboard.writeText(passwordDisplay.value);
    copyMsg.innerText="copied"
   }
   catch(e){
    copyMsg.innerText="failed";

   }
  //  to make copy vala span visible
  copyMsg.classList.add("active");
  setTimeout( () =>{
    copyMsg.classList.remove("active")

  },2000);
}


  //fisher yates method
  function shufflePassword(array) {
  // Fisher Yates Method
  for (let i = array.length - 1; i > 0; i--) {
    // random j find out using random function
    const j = Math.floor(Math.random() * (i + 1));
// swap number ar i index and j index
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }

  let str = "";
  array.forEach((el) => (str += el));
  return str;
}


function handleCheckBoxChange(){
  checkCount=0;
  allCheckBox.forEach((checkbox)=>{
    if(checkbox.checked)
      checkCount++;
  });
  if(passwordLength<checkCount){
    passwordLength=checkCount;
    handleSlider();
  }
}
allCheckBox.forEach((checkbox)=>{
  checkbox.addEventListener('change',handleCheckBoxChange);
})
inputSlider.addEventListener('input',(e)=>{
  passwordLength=e.target.value;
  handleSlider();

})
copyBtn.addEventListener('click',()=>{
  if(passwordDisplay.value)
    copyContent();
})
generateBtn.addEventListener('click',()=>{
  if(checkCount<=0) return;
  if(passwordLength<checkCount){
    passwordLength=checkCount;
    handleSlider();
  }

  
  password="";
  
  let funArr=[];
  if(uppercaseCheck.checked)
    funArr.push(generateUpperCase);
  if(lowercaseCheck.checked)
    funArr.push(generateLowerCase);
  if(numberCheck.checked)
    funArr.push(generateRandomNumber);
  if(symbolCheck.checked)
    funArr.push(generateSymbol);
  //complusary addition
  for(let i=0;i<funArr.length;i++){
    password+=funArr[i]();
  }
  // remaining addition
  for(let i=0; i<passwordLength-funArr.length; i++){
    let randIndex=getRndInteger(0, funArr.length);
    password+=funArr[randIndex]();
  }
  // shuffle the password
  password=shufflePassword(Array.from(password));
  //show in ui
  passwordDisplay.value=password;
  //calculate strength
  calcStrength();

});




