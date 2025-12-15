
// let options={
//     "methods":"GET"
// }
// fetch("http://localhost:3000/products",options)
// .then(res => res.json())
// .then(data => {
//     for(i = 0;i<data.length;i++){
//         console.log(data[i]);
//     }
// })


// fetch("http://localhost:3000/products",{
//     "method":"POST",
//     "headers":{
//         "Content-Type":"application/json"
//     },
//     "body":JSON.stringify({
//         "id":"7",
//         "name":"anu"
//     })
// })
// .then(res =>{
//     if(res.ok){
//         console.log(res.status, res.statusText);
//     }
// })
// .catch(data => console.log(data));

// fetch("http://localhost:3000/products/3",{
//     "method":"PUT",
//     "headers":{
//         "Content-Type":"application/json"
//     },
//     "body":JSON.stringify({
//         "name":"Yateeksha"
//     })
// })
// .then(res => {
//     if(res.ok){
//         console.log(res.status, res.statusText)
//     }
// })
// .catch(data => console.log(data));

// fetch("http://localhost:3000/products/4",{
//     "method":"PATCH",
//     "headers":{
//         "Content-Type":"application/json"
//     },
//     "body":JSON.stringify({
//         "name":"Dhanvi"
//     })
// })
// .then(res => {
//     if(res.ok){
//         console.log(res.status, res.statusText)
//     }
// })
// .catch(data => console.log(data));

// fetch("http://localhost:3000/products/7",{
//     "method":"DELETE",

// })
// .then(res =>{
//     if(res.ok){
//         console.log(res.status,res.statusText)
//     }
// })
// .catch(data => console.log(data))

// delete All

// fetch("http://localhost:3000/products")
// .then(res => res.json())
// .then(data =>{
//     for(i=0;i<data.length;i++){
//         fetch(`http://localhost:3000/products/${data[i].id}`, {
//             "method":"DELETE"
//         })
//         .then(res => {
//             if(res.ok){
//                 console.log(res.status, res.statusText)
//             }
//         })
//     }
// })

// Post all


let data =[
    
    {
    "id": "1",
    "name": "deepu"
  },
  {
    "id": "2",
    "name": "chinnu"
  },
  {
    "id": "3",
    "name": "minnu"
  },
  {
    "id": "4",
    "name": "dhanu"
  },
  {
    "id": "5",
    "name": "poshi"
  },
  {
    "id": "6",
    "name": "nivas"
  }
    
]

let URL ="http://localhost:3000/products";
let options = {
    "method":"POST",
    "headers":{
        "Content-Type":"application/json"
    }
}

for(i = 0 ;i<data.length;i++){
    // console.log(data[i]);
    let obj = data[i];
    options.body = JSON.stringify(obj);
    fetch(URL,options)
    .then(res => {
        if(res.ok){
            console.log(res.status, res.statusText)
        }
    })
}