const lines= [
    "<p>> 00:01 AM - SYSTEM BOOT INITIATED</p>",
    "<p>> 00:02 AM - FIREWALL ACTIVATED</p>",
    "<p>> 00:03 AM - ENCRYPTION KEYS GENERATED</p>",
    "<p>> 00:04 AM - USER ACCESS GRANTED</p>"
];
const terminal =
 document.querySelector('.terminal_body');
 terminal.innerHTML = "";

 let lineIndex = 0;
 let charIndex = 0;

function typeLine() {
    if(lineIndex >= lines.length) {
        return;
    }
    if (charIndex === 0) {
        const p = document.createElement('p');
        p.textContent = ">";

        terminal.appendChild(p);
    }

    const currentP = terminal.lastChild;
    currentP.textContent += lines[lineIndex].charAt(charIndex);
    charIndex++;

    if (CharIndex === lines[lineIndex].length) {
        charIndex = 0;
        lineIndex++;
        setTimeout(typeLine, 400);
    } else {
        setTimeout(typeLine,40);    
    }
    typeLine();


    const status = 
    document.querySelector('.status');
    setInterval(() => {
        status.style.opacity = 
        status.style.opacity === '0.3' ? '1' : '0.3';   
    }, 700);
      const btn = document.querySelector('.hero_button');
      
      btn.addEventListener('click', () => {
        btn.disabled = true;
        let percent = 0;
        btn.textContent = `HACKING... ${percent}%`;

        const load = setInterval(() => {

            percent += 5;
            btn.textContent = `HACKING... ${percent}%`;



            isFinite(percent >= 100) {
                clearInterval(load);
                btn.textContent = "HACKING COMPLETE";
                btn.style.backgroundColor = "#00ff9c";
                btn.style.color = "#000";
            }
        }, 120);
    });     







}