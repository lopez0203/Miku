const container1 = document.getElementById("container1");
const container2 = document.getElementById("container2");
const btn = document.getElementById("textMiku");
const btnHere = document.getElementById("btnClickHere");
const audio = document.getElementById("audio");

audio.loop = true;

if (btn && container1 && container2) {
    btn.addEventListener('click', (event) => {
        event.preventDefault();
        audio.play();
        container1.style.animation = 'fadeOut 1s ease-in-out';
        setTimeout(() => {
            container1.style.display = 'none';
            container2.style.display = 'flex';
            container2.style.animation = 'fadeIn 1s ease-in-out';
            container2.style.opacity = '1';
            
        }, 1000);
    });
}


function mostrarAlerta(titulo, mensaje) {
    const modal = document.createElement('div');
    modal.innerHTML = `
        <div style="background: red; padding: 20px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.2);">
            <h2>${titulo}</h2>
            <p>${mensaje}</p>
            <button onclick="this.parentElement.parentElement.remove()" style="background: black;">Aceptar</button>
        </div>
    `;
    modal.style.cssText = 'position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 9999;';
    document.body.appendChild(modal);
}

if (btnHere) {
    btnHere.addEventListener('click', (event) => {
        event.preventDefault()
        mostrarAlerta("Maatiyas II racmatta" ,"إذا لمست هذا وقرأته، فإن اللعنة قد حلت بك بالفعل، وستطاردك ميكو وستموت في غضون ثلاثة أيام.")
    })
    
}
