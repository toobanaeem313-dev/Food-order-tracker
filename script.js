let btn=document.getElementById("btn")
let status = document.getElementById("status");
btn.addEventListener("click",function(){
    status.innerHTML="";
    btn.disabled=true
   

     preparefood()
 .then(cookfood)
 .then(packing)
 .then(delivery)
 .then(deliverFood)
 .then(()=>{
   status.innerHTML += "Delivered <br>"
   btn.disabled=false
 })
 .catch((error)=>{
    status.textContent=error 
    btn.disabled=false
 })
})


function preparefood(){
    let p1=new Promise((resolve,reject)=>{
        status.innerHTML += "Preparing food.....<br>";
        
        setTimeout(() => {
            resolve()
        }, 2000);
        
    })
    return p1;
}
 function cookfood(){
    let p2= new Promise((resolve,reject)=>{
       status.innerHTML += "Cooking....<br>";
        setTimeout(() => {
            resolve()
        }, 2000);
    });
    return p2;
 }
   
 function packing(){
    let p3= new Promise((resolve,reject)=>{
        status.innerHTML += "Packing....<br>";
        setTimeout(() => {
            resolve()
        }, 2000);
    })
    return p3;
 }

  function delivery(){
    let p4= new Promise((resolve,reject)=>{
        status.innerHTML += "On the Way..... <br>";
        setTimeout(() => {
            resolve()
        }, 2000);
    })
    return p4;
 }

 function deliverFood(){
    let p5=new Promise((resolve,reject)=>{
       status.innerHTML += "Out for Delivery....<br>";
        setTimeout(() => {
            let success=Math.random()>0.5;
            if (success){
                resolve()
            }
            else{
                reject("Order Cancelled....")
            }
        }, 2000);
    })
    return p5;
 }



