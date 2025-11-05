
let title_content = document.getElementById("title-content");

let start_but = document.getElementsByClassName("start")[0];
let reset_but = document.getElementsByClassName("reset")[0];
let stop_but = document.getElementsByClassName("stop")[0];


const convertinformat = (time) => {
    const hour = Math.floor(time/3600000);
    const minute = Math.floor((time - 3600000*hour)/60000);
    let second = Math.floor((time - 3600000*hour - 60000 * minute)/1000);
    const mili_second = Math.floor(time - hour*3600000 - minute * 60000 - second *1000)/10;

    const result =`${hour<10 ? '0'+ hour:hour} : ${minute<10 ? '0' + minute:minute} : ${second<10 ? '0' + second:second} : ${mili_second<10? '0' + mili_second:mili_second}`;
    return result;
        
}




let timer ;
let time = 0;

start_but.addEventListener("click",() => {
    timer = setInterval(()=>{
        time += 10;
        title_content.innerHTML = convertinformat(time);
    },10);
});


stop_but.addEventListener("click" , () => {
    clearInterval(timer);
});


reset_but.addEventListener("click" , () => {
    clearInterval(timer);
    time = 0;
    title_content.innerHTML = convertinformat(time);
});