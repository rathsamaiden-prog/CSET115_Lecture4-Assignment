let arr = [65,66,3,4,5,10,6,3]
//console.log(removeEven(arr))
//console.log(removeDublicates(arr))
//console.log(check(arr, 8))
console.log(numObj(arr))

function removeEven(arr){
    let newArr = arr.filter(i => i % 2 !== 0);
    return newArr;
}
function removeDublicates(arr){
    let set = new Set()
    arr.forEach(i => {
        set.add(i)
    });
    let newArr = Array.from(set)
    return newArr
}
function check(arr, checkNum){
    if(arr.indexOf(checkNum) > -1) return true;
    return false;
}
function numObj(arr){
    let map = new Map();
    arr.forEach(i => {
        map.set(i.toString(), String.fromCharCode(i))
    })
    return map
}