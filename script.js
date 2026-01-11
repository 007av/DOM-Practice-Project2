var heart = document.querySelector("#big");

var smallheart = document.querySelector("#heart");

var contain = document.querySelector(".container");

contain.addEventListener("dblclick", function () {
  console.log("dblclick hora hai");

  heart.style.color = "red";
  heart.style.transform = "translate(-50%, -50% ) scale(1)";
  heart.style.opacity = "1";

  setTimeout(() => {
    heart.style.transform = "translate(-50%, -50% ) scale(0)";
    heart.style.opacity = "0";
  }, 1000);
});

smallheart.addEventListener("click" , function(){
    console.log("click hua");
    smallheart.style.color ="red";

    setTimeout(()=>{
        smallheart.style.color =" black"
    },1000)
    
})
