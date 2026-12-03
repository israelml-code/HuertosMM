# Huertos M&M · Tienda Orgánica, Soluciones y Comunidad Raíz

Plataforma de comercio electrónico editorial, academia multimedia y programa de recompensas **Semillas Raíz** para **Huertos M&M**.

🌐 **Sitio en producción:** [https://huertosmm-production.up.railway.app](https://huertosmm-production.up.railway.app)

---

## Características Principales

- **Diseño Editorial Minimalista (*Mobile-First*):** Interfaz limpia sobre lienzo blanco, fotografía botánica de gran formato, rieles táctiles deslizables para dispositivos móviles, menú fijo superior + cajón lateral deslizable y **cero pop-ups**.
- **Navegación por Necesidad de la Planta (Ruta 1 · 2 · 3):**
  1. **El Paquete Solución:** Sistemas ahorrativos para *Control de Plagas*, *Nutrición y Hojas Verdes*, *Cuidado de Orquídeas*, *Trasplante Sin Estrés* y *Huerto en Casa*.
  2. **Curso en Video (Español) + Materiales:** Video-módulos embebidos, infografías de diagnóstico y cuadernos escritos descargables en PDF (4 páginas verificadas).
  3. **Blog Multimedia + Mini Ebooks Gratuitos:** Tutoriales en video, artículos fotográficos y 5 Mini Ebooks completos (8 a 12 páginas reales en PDF) con lector paginado en línea.
- **Pruebas Reales de Uso:** Casos documentados semana a semana con reseñas verificadas.
- **Compra Libre o con Recompensas (*Semillas 🌱*):** Checkout directo como invitado sin registro obligatorio, o inicio de sesión gratuito para acumular Semillas, canjear descuentos y consultar historial de pedidos.
- **Panel de Administración Integrado:** Gestión de órdenes (clientes registrados e invitados) y directorio de usuarios.

---

## Estructura del Proyecto

```text
HuertosMM/
├── index.html          # Entrada principal y tipografías editoriales
├── index.css           # Sistema de diseño mobile-first estilo Flow
├── app.js              # Tienda, soluciones 1·2·3, cursos, lector y panel
├── logo.png            # Identidad gráfica oficial Huertos M&M
├── ebooks/             # 5 Mini Ebooks PDF (8–12 págs.) + 5 Cuadernos PDF (4 págs.)
└── Dockerfile          # Contenedor Nginx ligero listo para despliegue en Railway
```

## Despliegue con Docker / Railway

```bash
docker build -t huertosmm .
docker run -p 8080:8080 huertosmm
```
