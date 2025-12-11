window.addEventListener("load", function(){
   
    var n1 = Math.random()*6;
    n1 = Math.floor(n1)+1;
    // if(n1 == 1){
    //     document.querySelector(".player1_img").src="images/dice1.png";
    // }
    // else if(n1 == 2){
    //     document.querySelector(".player1_img").src="images/dice2.png";
    // }  
    // else if(n1 == 3){
    //     document.querySelector(".player1_img").src="images/dice3.png";
    // }
    // else if(n1 == 4){
    //     document.querySelector(".player1_img").src="images/dice4.png";
    // }
    // else if(n1 == 5){
    //     document.querySelector(".player1_img").src="images/dice5.png";
    // }

    var randomDiceImage = "dice" + n1 + ".png";
    var randomImageSource = "images/" + randomDiceImage;
    var image1 = this.document.querySelector(".player1_img");

    image1.setAttribute("src", randomImageSource);

    var n2 = Math.random()*6;
    n2 = Math.floor(n2)+1;
    
    var randomImageSource2 = "images/dice" + n2 + ".png";
    
    this.document.querySelector(".player2_img").src = randomImageSource2;



    if(n1>n2)
    {
        this.document.querySelector("h1").innerHTML = "🚩  Player  1  Wins ! ";
    }
    else if(n2>n1)
    {
        this.document.querySelector("h1").innerHTML = "Player  2  Wins ! 🚩 ";
    }
    else{
        this.document.querySelector("h1").innerHTML = "It's a draw!";
    }
});
