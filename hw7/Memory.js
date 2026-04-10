function sumOfDigits(n) {
    if (n === 0) {
        return 0;
    }

    const lastDigit = n % 10;
    const remaining = Math.floor(n / 10);

    return lastDigit + sumOfDigits(remaining);
}

const sum1 = sumOfDigits(555555);
console.log(sum1)

function memoizedSumOfDigits() {
    const cache = {};

    return function sumOfDigits(n) {
        if (cache.hasOwnProperty(n)) {
            return cache[n];
        }

        if (n === 0) {
            cache[n] = 0;
            return 0;
        }

        const lastDigit = n % 10;
        const remaining = Math.floor(n / 10);

        const result = lastDigit + sumOfDigits(remaining);
        cache[n] = result;

        return result;
    };
}

const sum = memoizedSumOfDigits();

console.log(sum(98765));
console.log(sum(98765));