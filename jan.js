const age = 12;
const price = 500;

if (age <= 12 ){
    console.log('free')
}
else if (age >= 50){
    // 20% discount 
    const discound = price * 20 / 100;
    const payAmount = price - discound;
    console.log(payAmount)
}
else if (age >= 20){
    // 50% discound 
    const discound = price * 50 / 100;
    const payAmount = price - discound;
    console.log(payAmount)
}

else{
    console.log(price)
}