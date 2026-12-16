let btnStart = document.querySelector('#start');
let btnStop = document.querySelector('#stop');
function action(){
    console.log('function',Date.now())
}
let setAction;

btnStart.addEventListener('click',()=>{
    console.log('clicked')
    setAction = setTimeout(action,2000);
});
btnStop.addEventListener('click',()=>{
    clearTimeout(setAction)
    console.log('function is cleared')
})