// let user={
//     fullname:"tanishka",
//     address:{
//         city:"faridabad",
//         state:"haryana"
//     },
//     mobileno:"7011508909",
//     favcolor:["black","pink","blue"],
//     demo:function(){
//         return "demo function";
//     }
// }
// console.log(user.fullname,user.mobileno,user.favcolor[1], user.demo(),user.address.city);

//OBJECT METHOD
//object.keys(variable name)
// console.log(Object.values(user))

// console.log(Object.keys(user))

// console.log(Object.entries(user));



const car={
    make:"Mahindra",
    model:"Thar"
};
//we can't add a new key and value pair but we can change or update existing values

object.seal(car);

//we can't add a new key and value pair also can't change or update existing values

object.freeze(car);

car.model="XUV700";
car.color="black";
console.log(car);