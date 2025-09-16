function getTimeString(time){
    let hour = parseInt(time / 3600);
    let remainingSecond = parseInt(time%3600);
    let min =parseInt(remainingSecond/60);
    remainingSecond = parseInt(remainingSecond%60);
    return `${hour}hr ${min}m ${remainingSecond}s ago;`
}
console.log(getTimeString(6789));
