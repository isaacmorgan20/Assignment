// 1. Number Analyzer

function ray(number){
   let sum = 0;
   let largest = number[0];
   let smallest = number[0];

   for(let f = 0; f < number.length; f++){
     current = number[f]
     sum = sum + current

     if(current > largest){
          largest = current
     }
   
   if(current < smallest){
         smallest = current
   }

   average = sum / number.length
}
return {"sum":  sum,
        "average" : average,
        "largest" : largest,
        "smallest": smallest,
}
}
let digits = [2, 3, 4, 5, 7, 8, 9];
console.log(ray(digits));
 



// // 2. Multiplication Table Generator

let number = prompt("Please enter a number");
for(let y = 1; y <= 12; y++){
     console.log(`${number} x ${y} = ${number * y}`);
}


// 3. Even and Odd Sorter

let t = [2, 3, 4, 3, 2, 5, 7, 8, 9];
let even = [];
let odd = [];
for(let v = 0; v < t.length; v++){
     if(t[v] % 2 === 0){
          even.push(t[v])
     }
     if(t[v] % 3 === 0){
           odd.push(t[v])
     }
     console.log(even, odd)
}

// 4. Shopping Cart System

function y(){
     let x = [43, 86, 55, 73];
  
    x.push(["milk", "pencil", "pen"]);
     return x;
    
}
console.log(y());//correct

function o(v){
       let x = 0;
       for(let r = 0; r < v.length; r++){
     x += v[r]
    }
    return x
}
console.log(o([43, 86, 55, 73]))


// 5. Reverse an Array (Manually)

function reverse(ray){
     for(let i = 0; i > ray.length; i--){
       console.log(ray[i])
     }
}
console.log(reverse([2,3,4,5,6,7,8,9]));
     
// // 6. FizzBuzz with Arrays

function rays(n){
     for(let g = 0; g <= n.length; g++){
          if(n[g] % 3 === 0 && n[g] % 5 !== 0){
               console.log(n[g] + " fizz");
          }else if(n[g] % 5 === 0 && n[g] % 3 !== 0){
                console.log(n[g] + " Buzz");
          }else if(n[g] % 3 === 0 && n[g] % 5 === 0){
               console.log(n[g] + " FizzBuzz");
          }else{
              console.log(g);
          }
     }

}
console.log(rays([4, 3, 5, 8, 7, 9, 10, 15, 30, 35]))



// 7. Basic Student Grade System

function student(studentScore){
    let sum = 0;
   let highest = number[0];
   let lowest = number[0];
     
   
for(let r = 0; r < studentScore.length; r++){
          current = score[r];
          sum = sum + current
    average = sum / score.length
    

      if(current < lowest){
            lowest = current
      }         
     if(current > highest){
          highest =  current
     }   
     
     if(score[r] >= 90 && score[r] <= 100){
          console.log ("A")
     }else if(score[r] >= 80 && score[r] <= 89){
           console.log ("B")
     }else if(score[r] >= 70 && score[r] <= 79){
          console.log("C")
     }else{ 
          console.log ("Fail")
     }
}
return {"sum": sum,
        "highest" : highest,
        "lowest" : lowest,
        "average" : average
}
}
let score = [1,90, 90, 70, 20 ,30, 40, 100, 10];
console.log(student(score))




// 8. Word Counter

function counts(m){
    let total = 0;
    console.log(m.length)  
    return total
}
counts("the new car is here")

// 9. ATM Machine Simulation

function balance(withdrawal){
     let amount = 900;
            if(withdrawal <= amount){
          console.log("balance updated");
          alert("successful")
     }else{
          console.log("Error");
          alert("error") 
     }     
   
     return amount - withdrawal;
}
console.log(balance(22));

// 10. Simple Password Generator

function password(g){
let c = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890@()[]{}/#";
let password = "";
for(y = 0; y < g; y++){
     password +=  c.charAt(Math.floor(Math.random() * c.length))
}
return password;
}
console.log(password([9]));

