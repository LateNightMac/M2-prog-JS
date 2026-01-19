const canvas = document.getElementById("myCanvas");
const g = canvas.getContext("2d");
function RandomHSL(){
    let h = Math.random()*360;
    let s = 50;
    let l = 50;
    let hsl = `hsl(${h}, ${s}%, ${l}%)`;
    return hsl;
}
function Ball(xpos, ypos, size, color){
    g.fillStyle = color;
    g.beginPath();
    g.arc(xpos, ypos, size, 0, 2*Math.PI);
    g.closePath();
    g.fill();
    g.stroke();
}
for (let i = 0; i < 1500; i++){
Ball(Math.random()*900, Math.random()*600, 20,RandomHSL());

}
