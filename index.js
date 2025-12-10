let add = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let phonenumber = document.getElementById("phonenumber");
let price = document.getElementById("price");
let nameclint = document.getElementById("nameclint");
let end = document.getElementById("end");
let save  = document.getElementById("save");
let cancal = document.getElementById("delete");
let tbody = document.getElementById("tbody");
let inputs = document.getElementById("inputs")
let h2 = document.getElementById("h2")
let p1 = document.getElementById("p1")
let p2 = document.getElementById("p2")
let h = document.getElementById("h")
let pop = document.getElementById("pop")
let zoz = document.getElementById("zoz")



add.onclick=function()
{
    inputs.style.display = "inline-block"
    h2.style.marginLeft="130px"
    phonenumber.style.marginLeft="70px"
    price.style.marginLeft="70px"
    nameclint.style.marginLeft="70px"
    end.style.marginLeft="120px"
}

cancal.onclick=function()
{
    inputs.style.display="none"
}


function pricetotal()
{
    let x = 450 ;
        if(price.value != '')
            {
                let result = (+x * +price.value)
                p2.innerHTML=result
                p1.innerHTML= arrdata.length+1
            }    
            else
            {
                p2.innerHTML='';
                p1.innerHTML='';
            }
}

let arrdata ;
if(localStorage.product != null)
{
    arrdata=JSON.parse(localStorage.product)
}
else
{
    arrdata = [];
}

save.onclick=function()
{
    let savedata = 
    {
        nameclint:nameclint.value,
        phonenumber:phonenumber.value,
        price:price.value,
        end:end.value,
        p2:p2.innerHTML,
    }

    inputs.style.display="none"
    arrdata.push(savedata);
    localStorage.setItem("product" , JSON.stringify(arrdata)); 
    cleandata()
    showdata();
    pricetotal();
        
}

function cleandata()
{
    nameclint.value = '';
    phonenumber.value = '';
    price.value = '';
    end.value = '';
}
cleandata()


function showdata() {
    let table = "";
    for (let i = 0  ; i < arrdata.length ; i++) {
        table += `
            <tr>
              <td><button id="btn2" style="background-color="red" " class="btn2" onclick="deletedata(${i})">X</button></td>
              <td>${arrdata[i].p2}</td>
              <td>${arrdata[i].end}</td>
              <td>${arrdata[i].phonenumber}</td>
              <td>${arrdata[i].nameclint}</td>
              <td>${arrdata[i].price}</td>
              <td>${i + 1 }</td>
            </tr>
        `
    }
    tbody.innerHTML = table;
}
showdata();





function deletedata(i)
{
    arrdata.splice(i , 1);
    localStorage.product=JSON.stringify(arrdata);
    showdata();

}


