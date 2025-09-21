
    window.onscroll = function () {
      if (document.documentElement.scrollTop > 100) {
        document.querySelector(".miBoton").classList.add("show");
      } else {
        document.querySelector(".miBoton").classList.remove("show");
      }
    };

    // Subir arriba cuando se hace click
    document.querySelector(".miBoton").addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
