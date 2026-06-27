//4. Execution Context

console.log("start");
console.log(one());

function three(){
    return "hellonfrom fn 3"
}

function one(){
    console.log(name)
    var name ="chintu";
    three()
    console.log(name);
}
console.log("mid");
two();


function two(){
    console.log(age)
    var age = 10;
    console.log(age);
    console.log(three())
}

console.log("End");