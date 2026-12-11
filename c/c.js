document.body.replaceChildren();

Object.assign(document.body.style,{
  margin:"0",
  width:"100vw",
  height:"100vh",
  overflow:"hidden"
});

const img=document.createElement("img");
img.src="https://cdn.jsdelivr.net/gh/oekcdn/oekcdn.github.io/public/media/images/c.jpg";

Object.assign(img.style,{
  width:"100%",
  height:"100%",
  objectFit:"contain",
  display:"block"
});

document.body.appendChild(img);
