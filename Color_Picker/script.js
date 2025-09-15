const button = document.getElementById("button");

button.addEventListener("click", () => {
    const rand_red = Math.floor(Math.random() * 256);
    const rand_green = Math.floor(Math.random() * 256);
    const rand_blue = Math.floor(Math.random() * 256);
    const rand_opacity = Math.random().toFixed(2);

    document.body.style.backgroundColor = `rgba(${rand_red}, ${rand_green}, ${rand_blue}, ${rand_opacity})`;
})