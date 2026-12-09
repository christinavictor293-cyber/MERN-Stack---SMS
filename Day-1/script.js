/*const mypromise = new Promise((resolve, reject) => {
 let orderPlaced = false;
 }else{
    reject("Order Not Placed");
 }
});
mypromise.then((message) => {
    console.log(message);
}).catch((message) => {
    console.log(message);
}).finally(() => {
    console.log("no orders");
}); if(orderPlaced){
    resolve("Order Placed Successfully");   

*/

function getDatas(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("delayed time")
        },2000)
    })
}
function display(){
    console.log("start")
    let name=getDatas()
    console.log("end")
}
display()
function getDatas(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("delayed time")
            resolve("done")
        },2000)
    })
}
async function display(){
    console.log("start")
    let name=await getDatas()
    console.log(name)
    console.log("end")
}
display()