login = document.getElementById('login')
prdstable = document.getElementById('productstable')
cnt = document.getElementById('count')
list =document.getElementById('list')
error = document.getElementById('loginError')
msg = document.getElementById('msg')
user = "admin"
pass = "admin@123"


btn = document.getElementById('submit')
btn.addEventListener('click',()=>{
    n1 = document.getElementById("name")
    username = n1.value
    password = document.getElementById("password")
    pw=password.value
    if(username === user && pw === pass){
        alert("Login Sucessfully✅")
        productspage = document.getElementById('prds')
        productspage.style.display = 'flex'
        list.style.display = 'flex'
        login.style.display = 'none'
        showproducts()
        n1.value ="" 
        password.value = ""
        error.textContent = ""
    }
    else{
        error.textContent = "❌ Invalid username or password"
    }    
})


add = document.getElementById("add")
add.addEventListener('click',()=>{
    pname = document.getElementById('pname')
    pprice = document.getElementById('pprice')
    pqty = document.getElementById('pqty')
    desc = document.getElementById('desc')

    if(pname.value.trim() === "" || pprice.value <= 0 || pqty.value <= 0 || desc.value.trim() === ""){
      msg.textContent = "⚠ Please fill all fields correctly";
      return;
    }
    msg.textContent=""
    var prds = JSON.parse(localStorage.getItem('prds')) || []
    prds.push({
        name:pname.value,
        price:pprice.value,
        qty:pqty.value,
        description:desc.value
    })
    localStorage.setItem("prds", JSON.stringify(prds))
    showproducts()
    pname.value = ""
    pprice.value = ""
    pqty.value = ""
    desc.value = ''
})

function showproducts(){
    var prds = JSON.parse(localStorage.getItem('prds')) || []
    
    prdstable.innerHTML =''
    prds.forEach(p => {
        prdstable.innerHTML+=`<tr>
                    <td>${p.name}</td>
                    <td>${p.price}</td>
                    <td>${p.qty}</td>
                    <td>${p.description}</td>
                </tr>`
    })
    cnt.innerHTML = prds.length
}
localStorage.clear()