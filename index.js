var user=prompt("Enter your name:")
if (user === null || user.trim() === ""){
    alert("Please enter your name")
}
else{

alert("Welcome "+user+" to Subbus gaming world 🎮")
var randomplayer1=Math.floor(Math.random()*6)+1;
var randomdice="dice"+randomplayer1+".png";
var randomdiceimage1="images/"+randomdice;
var image1=document.querySelectorAll("img")[0];
image1.setAttribute("src",randomdiceimage1)
var randomplayer2=Math.floor(Math.random()*6)+1;
var randomdice2="dice"+randomplayer2+".png";
var randomdiceimage2="images/"+randomdice2;
var image2=document.querySelectorAll("img")[1];
image2.setAttribute("src",randomdiceimage2)
var text=document.querySelectorAll(".result")[0];
if(randomplayer1>randomplayer2){
    text.innerText="🚩 Player1 wins!"
}
else if(randomplayer1<randomplayer2){
    text.innerText="🚩 Player2 wins!"
}
else{
    text.innerText="Draw!"
}
}