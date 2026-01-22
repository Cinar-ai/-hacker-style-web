const cpu = document.querySelector('.cpu');
const ram = document.querySelector(".ram");
const net = document.querySelector(".net");


function randomUsage(el,max)
{
    setInterval(() =>{
        const value = Math.floor(Math.random()*
        max)+"%"
        el.style.width = value;

    } , 700 );
}
randomUsage(cpu,90);
randomUsage(ram,86);
randomUsage(net,78);



const terminal = 
document.querySelector(".terminal-body")



const logs = [
"WARNING : packet loss detected"
"NOTICE : firewall rule updated"
"ALERT : suspicious activity blocked"
"INFO :  background scan completed"
"ERROR : unauthorized acccess attempt"
];


setInterval(() => {
const p = document.createElement("p");
p.textContent = ">"+
logs [Math.floor(Math.random())* 
    logs.lenght)];
    terminal.appendChild(p);
    if(terminal.children.lenght >25)

        terminal.removeChild(terminal.firstChild);
    }
}, 2500);













