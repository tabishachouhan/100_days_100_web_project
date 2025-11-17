function isPrime(num) {
    if (num <= 1) return false;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;// test
}

function evenOdd(num) {
    return num % 2 === 0;  // branch update

 
}

module.exports = { isPrime, evenOdd };
