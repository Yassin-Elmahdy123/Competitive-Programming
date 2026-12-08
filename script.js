let progressbar=document.getElementById("progress_bar");
    
window.addEventListener("scroll", () => {
    let heightgone = window.scrollY;
    let heightleft = document.documentElement.scrollHeight-document.documentElement.clientHeight;
    let progress = 0;
    
    if(heightleft>0){
        progress = (heightgone/heightleft)*100;
    }

    progressbar.style.width=`${progress}%`;
});

let image = document.getElementById("cats");

image.addEventListener("click", () => {
    let currentsource = image.src.split('?')[0]; 
    image.src = currentsource+'?t='+Date.now();
});

let colors = ["#eb0000", "#03cd68", "#0465f7", "#eb8d00", "#8525e4"];
let i = 0;

function changecolor() {
    let currentcolor = colors[i];

    let svg=`
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24">
        <path fill="${currentcolor}" stroke="#000000" stroke-width="1.5" d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87c.45 0 .67-.54.35-.85L6.35 2.86a.5.5 0 0 0-.85.35Z"/>
    </svg>
    `;

    let encodedsvg = encodeURIComponent(svg.trim());
    document.body.style.cursor = `url("data:image/svg+xml,${encodedsvg}") 5 3, auto`;

    i=(i+1)%5;
}

changecolor();

setInterval(changecolor, 1000);