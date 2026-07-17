// function fibonacci(n, tab = []) {
//   if (tab[n] !== undefined) return tab[n];
//   if (n === 0) return 0;
//   if (n === 1) return 1;
//   tab[n] = fibonacci(n - 1, tab) + fibonacci(n - 2, tab);
//   return tab[n];
// }
// for (i = 0; i < 2000; i++) {
//   if( fibonacci(i) <=  Number.MAX_VALUE) {
//     console.log( fibonacci(i))
//     console.log(i);
//   }
// }
// console.log(Number.MAX_VALUE)
function fibonacciBigInt(n, tab = []) {
  if (tab[n] !== undefined) return tab[n];
  if (n === 0) return BigInt(0);
  if (n === 1) return BigInt(1);
  tab[n] = fibonacciBigInt(n - 1, tab) + fibonacciBigInt(n - 2, tab);
  return tab[n];
}
for (let i = 0; i < 2000; i++) {
  if (fibonacciBigInt(i) <= Number.MAX_VALUE) {
    console.log(fibonacciBigInt(i));
    console.log(i);
  }
}
