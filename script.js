let btnStart = document.querySelector('#start');
let btnStop = document.querySelector('#stop');
function action(){
    console.log('function',Date.now())
}
let setAction;

btnStart.addEventListener('click',()=>{
    console.log('clicked')
    setAction = setInterval(action,2000);
});
btnStop.addEventListener('click',()=>{
    clearInterval(setAction)
    console.log('function is cleared')
})