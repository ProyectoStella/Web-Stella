(function() {
    // Botones flotantes de Twitch y YouTube: visibles en todo momento, en todas las páginas.
    if (document.querySelector('.enlaces-flotantes') || document.body.hasAttribute('data-sin-enlaces-flotantes')) return;
    var enlaces = [
        {
            nombre: 'Twitch',
            texto: 'Ver en Twitch',
            url: 'https://www.twitch.tv/stellast2026',
            clase: 'flotante-twitch',
            svg: '<path d="M4.5 3h16v11l-4.5 4.5h-4L9 21.5V18.5H4.5z"/><path d="M11 7.5v4.5M15.5 7.5v4.5"/>'
        },
        {
            nombre: 'YouTube',
            texto: 'Ver en YouTube',
            url: 'https://youtube.com/@juuusty',
            clase: 'flotante-youtube',
            svg: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" stroke="none"/>'
        }
    ];
    var nav = document.createElement('nav');
    nav.className = 'enlaces-flotantes';
    nav.setAttribute('aria-label', 'Transmisiones en vivo');
    enlaces.forEach(function(e) {
        var a = document.createElement('a');
        a.className = 'enlace-flotante ' + e.clase;
        a.href = e.url;
        a.target = '_blank';
        a.rel = 'noopener';
        a.title = e.texto;
        a.setAttribute('aria-label', e.texto + ' (se abre en una pestaña nueva)');
        a.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + e.svg + '</svg>';
        var span = document.createElement('span');
        span.textContent = e.nombre;
        a.appendChild(span);
        nav.appendChild(a);
    });
    document.body.appendChild(nav);
})();

(function() {
    var container = document.getElementById('footer');
    if (!container) return;

    App.cargarConfig().then(function(config) {
        if (!config) return;

        var footer = document.createElement('footer');
        footer.className = 'site-footer';

        var top = document.createElement('div');
        top.className = 'footer-top';

        var marcaCol = document.createElement('div');
        marcaCol.className = 'footer-col';
        var marca = document.createElement('div');
        marca.className = 'footer-marca';
        var logo = document.createElement('img');
        logo.className = 'footer-logo';
        logo.alt = '';
        logo.src = App.utils.dataUrl(config.logo || 'assets/logos/default-logo.svg');
        logo.loading = 'lazy';
        var nombre = document.createElement('span');
        nombre.textContent = config.nombre_proyecto || 'STELLA';
        marca.appendChild(logo);
        marca.appendChild(nombre);
        var lema = document.createElement('p');
        lema.className = 'footer-lema';
        lema.textContent = config.lema || '';
        marcaCol.appendChild(marca);
        marcaCol.appendChild(lema);

        var contactoCol = document.createElement('div');
        contactoCol.className = 'footer-col';
        var contTitulo = document.createElement('h4');
        contTitulo.textContent = 'Contacto';
        contactoCol.appendChild(contTitulo);
        if (config.correo) {
            var mail = document.createElement('a');
            mail.className = 'footer-mail';
            mail.href = 'mailto:' + config.correo;
            mail.textContent = config.correo;
            contactoCol.appendChild(mail);
        }
        var ver = document.createElement('div');
        ver.className = 'footer-version';
        ver.textContent = (config.version_actual || '') + ' · ' + config.anio_inicio;
        contactoCol.appendChild(ver);

        top.appendChild(marcaCol);
        top.appendChild(contactoCol);

        var redes = document.createElement('div');
        redes.className = 'redes';
        var sociales = config.redes_sociales || {};
        Object.keys(sociales).forEach(function(key) {
            var red = sociales[key];
            if (!red.url || !red.icono) return;
            var a = document.createElement('a');
            a.href = red.url;
            a.target = '_blank';
            a.rel = 'noopener';
            a.setAttribute('aria-label', key);
            var img = document.createElement('img');
            img.src = App.utils.dataUrl(red.icono);
            img.alt = key;
            img.loading = 'lazy';
            a.appendChild(img);
            redes.appendChild(a);
        });

        var copy = document.createElement('div');
        copy.className = 'footer-copy';
        var anio = new Date().getFullYear();
        var plantilla = config.copyright || '© {year} {nombre_proyecto} - {escuela}';
        copy.textContent = plantilla
            .replace('{year}', anio)
            .replace('{nombre_proyecto}', config.nombre_proyecto || '')
            .replace('{escuela}', config.escuela || '');

        footer.appendChild(top);
        footer.appendChild(redes);
        footer.appendChild(copy);
        container.appendChild(footer);
    }).catch(function() {
        var footer = document.createElement('footer');
        var p = document.createElement('p');
        p.textContent = '© ' + new Date().getFullYear() + ' STELLA';
        footer.appendChild(p);
        container.appendChild(footer);
    });
})();
