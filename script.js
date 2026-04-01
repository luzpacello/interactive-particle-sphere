const canvas = document.getElementById("canvas");
const ctx = canvas.getContex("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function animate() {
    ctx.clearReact(0, 0, canvas.width, canvas.height);

    requestAnimationFrame(animate);
}

animate();