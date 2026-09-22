const arr = [
    [0,1,2,3,4,5,6,7,8,9],
    [10,11,12,13,14,15,16,17,18,19],
    [20,21,22,23,24,25,26,27,28,29]
  ]

arr[1].splice(10,0,20);
console.log(arr);
console.log();

arr.splice(3,0,[30,31,32,33,34,35,36,37,38,39]);
console.log(arr);
console.log();

arr[2].splice(5,1);
console.log(arr);
console.log();

arr[0].reverse();
console.log(arr);
  
  // ¡Escribe tu código encima de esta línea!