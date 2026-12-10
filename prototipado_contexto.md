# CONTEXTO DEL PROYECTO: PROTOTIPO WEB PORTAFOLIO (NIVEL AWWWARDS)
**Cliente:** Fiorella Giannotto — Community Manager & Estratega de Contenido
**Objetivo actual:** Construir un **prototipo funcional e interactivo** (arquitectura completa, coreografía de scroll, transiciones y micro-interacciones a 60 FPS) para validar la distribución de secciones, tiempos de animación y comportamiento responsive antes de integrar el material audiovisual definitivo.

---

## 0. GESTIÓN DE ARCHIVOS Y REGLA DE RECURSOS TEMPORALES (CRÍTICO)
El proyecto aún no tiene la estructura estándar de Next.js (`public/`, `src/`, etc.). Al inicializarlo, respeta la ubicación actual de los archivos y aplica estas tres reglas estrictas:

1. **Activos de Marca Reales (Ubicados en la carpeta raíz):**
   * `image_34c62b.jpg`: Paleta oficial de colores.
   * `Fiorella Giannotto (1).jpg` a `(5).jpg`: Variantes del logotipo tipográfico y del isotipo/monograma **FG**. Muévelos a una carpeta interna de activos de marca y recrea el monograma **FG** en código SVG limpio con trazos animables.
2. **Referencias de Diseño / Layout (Ubicadas en la carpeta `referencias/` — PROHIBIDO incrustar en la web):**
   * Dentro de la carpeta `referencias/` se encuentran las **4 imágenes de inspiración** del proyecto (de donde se toma únicamente la idea estructural: combinación de tipografía cursiva con no cursiva en el Hero, degradado rosa detrás de la figura principal, sección de nichos, sección de métricas/analítica y estructura base de precios).
   * **Regla estricta:** Estas 4 imágenes de la carpeta `referencias/` son **solo guía visual de diseño**. **Nunca** las renderices, importes ni enlaces dentro de los componentes del portafolio.
3. **Activos Audiovisuales Faltantes (Usar Placeholders Neutros No Representativos):**
   * Ningún video real (clip del Hero con dispositivo, Reels 9:16) ni fotografía real de Fiorella está adjunto todavía.
   * Para cualquier foto, retrato recortado o video requerido en el prototipo, utiliza **recursos temporales neutros** (contenedores estilizados con gradientes de la marca, marcos interactivos con etiquetas claras como `"ESPACIO PARA VIDEO PORTAL"` / `"REEL DEMO 01"`, o recursos genéricos de stock libre).
   * Estos recursos cumplen **únicamente una función estructural mientras tanto**: no deben simular identidad falsa ni hacerse pasar por trabajos finales reales, y deben quedar centralizados en `src/data/placeholders.ts` para reemplazarlos fácilmente en la fase final.

---

## 1. STACK TECNOLÓGICO Y REGLAS DE AUDITORÍA
1. **Framework:** Next.js (App Router) + TypeScript + Tailwind CSS.
2. **Smooth Scroll:** **Lenis** configurado globalmente. Debe iniciar bloqueado (`lenis.stop()`) hasta que finalice la animación de entrada del Preloader.
3. **Motor de Animaciones:** **GSAP + ScrollTrigger + `@gsap/react`**. Toda animación GSAP debe ejecutarse dentro de `useGSAP()` con su `scope` definido para evitar fugas de memoria o duplicados en StrictMode.
4. **Cursor Personalizado (`<CustomCursor />`):** Prohibido usar `useState` para coordenadas. Implementar exclusivamente con `gsap.quickTo()` sobre `x` e `y`, desactivado en dispositivos táctiles (`pointer: coarse`). Reacciona globalmente mediante atributos `data-cursor` y `data-cursor-text` (ej. `"VER REEL"`, `"EXPLORAR"`, `"HABLEMOS"`).
5. **Blindaje de Video:** Todo elemento `<video>` de prueba debe incluir `autoPlay`, `muted`, `loop` y `playsInline`.

---

## 2. IDENTIDAD VISUAL Y SISTEMA DE COLOR
* **Color Principal (Titulares Display y elementos sólidos en claro):** `#57094C` (Morado berenjena profundo)
* **Fondo Editorial Principal:** `#FFFFFF` (Blanco puro) y `#FAF7FA` (Superficie sutil para tarjetas)
* **Fondo Inmersivo (Preloader y Footer):** `#160213` (Morado-negro cinematográfico derivado)
* **Color de Acento (Destellos, trazos sobre oscuro, badges y líneas):** `#F0CA63` (Dorado cálido). *Regla: Prohibido usar `#F0CA63` como texto sobre fondo blanco; usarlo únicamente como relleno de etiquetas con texto `#57094C` encima o sobre fondo `#160213`.*
* **Aura del Hero:** Gradiente radial suave detrás del elemento central desde rosa pastel luminoso (`#F7D1E6`) difuminado hacia `#FFFFFF` (tomando como referencia el resplandor de las imágenes en `referencias/`).
* **Sistema Tipográfico:**
  * *Display Principal:* Fuente condensada de alto impacto (ej. *Anton* o *Oswald* en bold) para titulares gigantes.
  * *Acento Caligráfico:* Fuente cursiva elegante (ej. *Great Vibes* o *Alex Brush*) superpuesta sobre el titular Display, replicando el contraste tipográfico visto en `referencias/`.
  * *Cuerpo / UI:* Sans-serif geométrica limpia (ej. *Plus Jakarta Sans*).

---

## 3. COMPONENTE DE MARCA VECTORIAL (`<AnimatedBrandLogo />`)
Construye un componente SVG limpio con trazos (`<path>` y `<line>`) animables mediante `strokeDashoffset` en GSAP que recree su isotipo oficial:
* Letras **"FG"** entrelazadas en estilo caligráfico cursivo.
* Atravesadas horizontalmente por dos líneas paralelas delgadas que enmarcan el texto **"COMMUNITY MANAGER"** en sans-serif espaciada.
* Dos destellos dorados (`#F0CA63`) de 4 puntas ubicados en los extremos.
* Debe soportar `mode="preloader"` (ejecución automática al cargar) y `mode="footer"` (activación única mediante `ScrollTrigger` al llegar al pie de página).

---

## 4. ARQUITECTURA DE SECCIONES DEL PROTOTIPO

### A. Preloader de Entrada
* Fondo `#160213`. El monograma **FG** se dibuja progresivamente por trazos en dorado `#F0CA63` mientras los destellos hacen una animación sutil de escala.
* Al completarse, se ejecuta una salida tipo cortina (`clipPath`) revelando el Hero y habilitando el scroll de Lenis (`lenis.start()`).

### B. Hero Inmersivo ("Efecto Portal")
* **Composición inicial:** Navbar minimalista + titular gigante en `#57094C` (*"FIORELLA GIANNOTTO"* o *"SOCIAL MEDIA"*) con palabra cursiva superpuesta. En el centro, sobre el aura radial rosa `#F7D1E6`, un contenedor vertical en primer plano que actúa como placeholder estructural del video donde ella sostiene un smartphone/laptop frente a cámara.
* **Coreografía de Scroll (Sección fijada con `pin: true` y `scrub: 0.7`):**
  * Al bajar el scroll, las letras gigantes del fondo se desplazan lateralmente con parallax.
  * Simultáneamente, el contenedor central del dispositivo realiza un zoom progresivo hacia la lente y expande una máscara `clip-path: inset(... round 28px)` hasta ocupar el 100% del viewport, dando paso fluido a la siguiente sección.

### C. Sección 2: Quién Soy Yo (Identidad y Especialidades)
* **Layout:** Composición editorial centrada (inspirada en la estructura de nichos de `referencias/`) con placeholder para retrato recortado en el centro, rodeado simétricamente por dos columnas de cápsulas (*pills*) interactivas en `#57094C` con iconos en `#F0CA63` (ej. *Estrategia de Contenido*, *Reels & TikTok*, *Branding Visual*, *Gestión de Comunidad*, *Copywriting*, *Analítica*).
* **Animación:** Entrada enmascarada del titular, despliegue radial de las cápsulas desde el centro vinculado al scroll y atracción magnética sutil al pasar el cursor.

### D. Sección 3: Trabajos Destacados & Impacto (Showcase Dinámico)
* **Muro de Reels / Proyectos (Formato 9:16):** Grid o carrusel asimétrico con cards verticales de prueba (placeholders visuales con etiquetas neutras como `"PROYECTO DEMO 01"`) que reaccionan al hover/scroll y activan el cursor personalizado con el texto `"VER REEL"`.
* **Bloque de Métricas y Resultados:** Distribución en 3 columnas (inspirada en el bloque de analítica de `referencias/`) con insignias numéricas apiladas de prueba con animación *count-up* al entrar en pantalla, acompañadas de tarjetas de impacto estratégico.

### E. Sección 4: Habilidades, Trayectoria y Vista Previa de Planes
* **Trayectoria y Herramientas:** Bento Grid o línea de tiempo editorial con efecto *stagger* al hacer scroll mostrando pilares de trabajo y herramientas del ecosistema social media.
* **Módulo Interactivo de Planes (Estructura de prueba):** Evolución animada de la sección de precios de `referencias/`: selector tipo cápsula con animación *morphing* entre 2 categorías de servicio (*Gestión Integral* vs. *Creación de Contenido*) que alterna dinámicamente entre cards de niveles de precio con inclinación 3D sutil (*tilt*) al hover.

### F. Footer Animado
* Fondo `#160213`, tipografía de cierre de gran escala con botón CTA magnético (`"HABLEMOS"`) y el monograma **FG** dibujándose nuevamente por trazos mediante `ScrollTrigger` al llegar al final de la página, quedando fijo como sello de cierre.