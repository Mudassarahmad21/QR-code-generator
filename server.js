let input = document.getElementById("input");
let genBtn = document.getElementById('qr-gen-btn')
let img = document.getElementById('generated-img');

function generateCode(){
    if(input.value === ""){
        alert("Empty field cannot be added")
        return
    }
    img.setAttribute(`src`,`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${input.value}`)
}

genBtn.addEventListener("click", generateCode)