// LOAD EVENT
window.addEventListener("load", () => {
    const loading = document.getElementById("loadingScreen");
    loading.style.opacity = "0";
    setTimeout(() => loading.style.display = "none", 800);
  });
  
  // HUD UPDATE
  const widthSpan = document.getElementById("width");
  const heightSpan = document.getElementById("height");
  const deviceSpan = document.getElementById("device");
  
  function updateHUD(){
    const w = window.innerWidth;
    const h = window.innerHeight;
  
    widthSpan.textContent = w;
    heightSpan.textContent = h;
  
    if(w < 600){
      deviceSpan.textContent = "Mobile";
    } else if(w < 992){
      deviceSpan.textContent = "Tablet";
    } else {
      deviceSpan.textContent = "Desktop";
    }
  }
  
  // THROTTLE FUNCTION
  function throttle(func, delay){
    let lastCall = 0;
    return function(){
      const now = new Date().getTime();
      if(now - lastCall < delay) return;
      lastCall = now;
      func();
    }
  }
  
  window.addEventListener("resize", throttle(updateHUD, 200));
  updateHUD();
  
  // SCROLL EVENT
  const progressBar = document.getElementById("progressBar");
  const sections = document.querySelectorAll("section");
  const bossWarning = document.getElementById("bossWarning");
  
  function handleScroll(){
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = (scrollTop / docHeight) * 100;
  
    progressBar.style.width = percent + "%";
  
    sections.forEach(section => {
      if(scrollTop + window.innerHeight > section.offsetTop + 100){
        section.classList.add("unlocked");
      }
    });
  
    bossWarning.style.display = percent >= 70 ? "block" : "none";
  }
  
  window.addEventListener("scroll", throttle(handleScroll, 50));