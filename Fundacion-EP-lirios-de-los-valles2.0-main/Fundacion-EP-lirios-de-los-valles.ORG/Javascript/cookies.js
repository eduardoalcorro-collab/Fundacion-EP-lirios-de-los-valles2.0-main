 // Función para aceptar las cookies
        function acceptCookies() {
            document.getElementById('cookie-banner').style.display = 'none';  // Ocultar el banner
            localStorage.setItem('cookies_accepted', 'true');  // Guardar la preferencia de aceptación
            // Aquí puedes cargar las cookies necesarias, por ejemplo: Google Analytics
            loadCookies();
        }

        // Función para rechazar las cookies
        function declineCookies() {
            document.getElementById('cookie-banner').style.display = 'none';  // Ocultar el banner
            localStorage.setItem('cookies_accepted', 'false');  // Guardar la preferencia de rechazo
            // Aquí puedes desactivar las cookies no necesarias
        }

        // Función para verificar si ya se aceptaron las cookies
        if(localStorage.getItem('cookies_accepted') === 'true') {
            document.getElementById('cookie-banner').style.display = 'none';  // Ocultar el banner
            loadCookies();  // Cargar las cookies necesarias si fueron aceptadas
        }

        // Función para cargar las cookies necesarias (Ejemplo: Google Analytics)
        function loadCookies() {
            // Ejemplo de código para cargar Google Analytics o cualquier otra cookie necesaria
            (function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
            (i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
            m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
            })(window,document,'script','https://www.google-analytics.com/analytics.js','ga');

            ga('create', 'UA-XXXXXX-X', 'auto');
            ga('send', 'pageview');
        }