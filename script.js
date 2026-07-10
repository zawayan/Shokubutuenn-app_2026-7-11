let count = 0;


//最初の画面をタップ
document.getElementById("startScreen")
.addEventListener("click", function(){

    document.getElementById("startScreen")
    .classList.add("hidden");

    document.getElementById("methodScreen")
    .classList.remove("hidden");
    
});


//入園方法を選択
function selectMethod(method){
    document.getElementById("methodScreen")
    .classList.add("hidden");
    
        document.getElementById("countScreen")
        .classList.remove("hidden");

        document.getElementById("methodTitle")
        .innerText = method + "来場者数";

        count = 0;
        document.getElementById("count").innerText = count;
} 

// + - 
function changeCount(value){

    count += value;

    if(count < 0){
        count = 0;
    }

    document.getElementById("count").innerText = count;
}

function backTomethod(){

    document.getElementById("countScreen").classList.add("hidden");
    document.getElementById("methodScreen").classList.remove("hidden");
}
