// Crear el HTML y CSS dinámicamente
function initializeApp() {
    // Inyectar estilos
    const style = document.createElement('style');
    style.textContent = `
        :root {
            --primary-color: #4CAF50;
            --secondary-color: #2196F3;
            --bg-color: #f0f8ff;
            --text-color: #333;
            --card-bg: white;
        }
        body {
            font-family: 'Poppins', sans-serif;
            margin: 0;
            padding: 0;
            background-color: var(--bg-color);
            color: var(--text-color);
            transition: background-color 0.3s, color 0.3s;
        }
        body.dark {
            --bg-color: #121212;
            --text-color: #e0e0e0;
            --card-bg: #1e1e1e;
            --primary-color: #66BB6A;
            --secondary-color: #42A5F5;
        }
        body.vibrant {
            --primary-color: #FF4081;
            --secondary-color: #00E676;
        }
        header {
            background: linear-gradient(to right, var(--primary-color), var(--secondary-color));
            color: white;
            text-align: center;
            padding: 30px;
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }
        nav {
            display: flex;
            justify-content: center;
            gap: 15px;
            margin: 15px 0;
            flex-wrap: wrap;
        }
        nav button {
            padding: 12px 25px;
            background-color: var(--secondary-color);
            color: white;
            border: none;
            cursor: pointer;
            border-radius: 8px;
            transition: background 0.3s, transform 0.2s;
        }
        nav button:hover {
            background-color: #1976D2;
            transform: scale(1.05);
        }
        section {
            display: none;
            max-width: 1000px;
            margin: 20px auto;
            padding: 25px;
            background-color: var(--card-bg);
            border-radius: 12px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        section.active {
            display: block;
        }
        .recipe-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 20px;
            margin-top: 20px;
        }
        .recipe-grid.list {
            grid-template-columns: 1fr;
        }
        .recipe {
            border: 1px solid #ddd;
            padding: 15px;
            border-radius: 12px;
            background-color: var(--card-bg);
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            transition: transform 0.2s;
        }
        .recipe:hover {
            transform: translateY(-5px);
        }
        .recipe img {
            width: 100%;
            height: 200px;
            object-fit: cover;
            border-radius: 8px;
            margin-bottom: 10px;
        }
        .recipe button {
            padding: 8px 12px;
            margin: 5px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            transition: background 0.3s;
        }
        .recipe .delete-btn {
            background-color: #f44336;
            color: white;
        }
        .recipe .delete-btn:hover {
            background-color: #d32f2f;
        }
        .recipe .fav-btn {
            background-color: #ffeb3b;
            color: #333;
        }
        .recipe .fav-btn.favorite {
            background-color: #e91e63;
            color: white;
        }
        .recipe .download-btn {
            background-color: var(--primary-color);
            color: white;
        }
        .recipe .download-btn:hover {
            background-color: #45a049;
        }
        .setting-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 15px;
        }
        select, input {
            padding: 12px;
            border: 1px solid #ccc;
            border-radius: 8px;
            font-size: 16px;
        }
        @media (max-width: 768px) {
            nav {
                flex-direction: column;
                gap: 10px;
            }
            section {
                padding: 15px;
                margin: 10px;
            }
            .recipe-grid {
                grid-template-columns: 1fr;
            }
        }
        @media (max-width: 480px) {
            header {
                padding: 20px;
            }
            h1 {
                font-size: 24px;
            }
            h2 {
                font-size: 20px;
            }
        }
    `;
    document.head.appendChild(style);

    // Inyectar HTML
    document.body.innerHTML = `
        <header>
            <h1>GlowFit</h1>
            <p>Recetas caseras naturales para el cuidado de la piel, cuerpo, cabello y nutrición.</p>
        </header>
        <nav>
            <button onclick="showSection('home')">Inicio</button>
            <button onclick="showSection('recipes')">Ver Recetas</button>
            <button onclick="showSection('favorites')">Favoritos</button>
            <button onclick="showSection('settings')">Configuraciones</button>
        </nav>
        <section id="home" class="active">
            <h2>Bienvenido a GlowFit</h2>
            <p>Explora recetas naturales para:</p>
            <ul>
                <li>Cuidado de la Piel</li>
                <li>Cuidado del Cuerpo</li>
                <li>Cuidado del Cabello</li>
                <li>Nutrición (Comidas para mejorar el cuerpo)</li>
            </ul>
        </section>
        <section id="recipes">
            <h2>Lista de Recetas</h2>
            <select id="categoryFilter" onchange="displayRecipes()">
                <option value="all">Todas las Categorías</option>
                <option value="Piel">Cuidado de la Piel</option>
                <option value="Cuerpo">Cuidado del Cuerpo</option>
                <option value="Cabello">Cuidado del Cabello</option>
                <option value="Nutrición">Nutrición</option>
            </select>
            <div id="recipeList" class="recipe-grid"></div>
        </section>
        <section id="favorites">
            <h2>Recetas Favoritas</h2>
            <div id="favoritesList" class="recipe-grid"></div>
        </section>
        <section id="settings">
            <h2>Configuraciones</h2>
            <div class="setting-item">
                <label>Modo Oscuro:</label>
                <input type="checkbox" id="darkModeToggle" onchange="toggleDarkMode()">
            </div>
            <div class="setting-item">
                <label>Vista de Recetas:</label>
                <select id="viewToggle" onchange="toggleView()">
                    <option value="grid">Grid (Tarjetas)</option>
                    <option value="list">Lista</option>
                </select>
            </div>
            <div class="setting-item">
                <label>Tema Color:</label>
                <select id="colorTheme" onchange="changeColorTheme()">
                    <option value="default">Predeterminado</option>
                    <option value="vibrant">Vibrante (Colores Llamativos)</option>
                </select>
            </div>
        </section>
    `;

    // Cargar fuente de Google Fonts
    const fontLink = document.createElement('link');
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap';
    fontLink.rel = 'stylesheet';
    document.head.appendChild(fontLink);
}

// Obtener recetas
function getRecipes() {
    try {
        let recipes = JSON.parse(localStorage.getItem('recipes')) || [];
        if (recipes.length === 0) {
            recipes = [
                // Cuidado de la Piel
                { title: 'Máscara de Clara de Huevo para Acné', ingredients: '2-3 claras de huevo', instructions: 'Separa las claras, aplica con un algodón en la cara, deja 10-15 min, enjuaga con paño húmedo y aplica humectante.', usage: '1-2 veces por semana, como parte de rutina diaria.', precautions: 'No usar si hay irritación o alergia a huevos. Ideal para piel acneica, pero prueba en área pequeña.', benefits: 'Reduce inflamación, cierra poros, controla aceite.', prep_time: '5 min', tips: 'Para piel grasa: usar semanal; para sensible: diluir con agua; aplica por la noche para mejores resultados.', category: 'Piel', favorite: false, image: 'https://pixabay.com/photos/face-mask-skin-care-woman-5209998/' },
                { title: 'Máscara de Cúrcuma y Miel para Hiperpigmentación', ingredients: '1/2 cdta. cúrcuma en polvo, 1-2 cdas. miel cruda', instructions: 'Mezcla en pasta, masajea en la cara, deja 10 min, enjuaga con agua tibia.', usage: '1-2 veces por semana.', precautions: 'Prueba en área pequeña si sensible a cúrcuma o miel. No usar si irrita.', benefits: 'Antioxidante, reduce manchas, hidrata.', prep_time: '3 min', tips: 'Para piel seca: agregar yogurt; para grasa: menos miel; usa guantes para evitar manchas en manos.', category: 'Piel', favorite: false, image: 'https://pixabay.com/photos/turmeric-powder-spice-ingredient-3251240/' },
                { title: 'Máscara de Avena y Bicarbonato para Exfoliación', ingredients: '2 cdta. avena, 1 cdta. bicarbonato', instructions: 'Mezcla con agua en pasta, masajea, deja secar, enjuaga con agua tibia y humecta.', usage: '1-2 veces por semana.', precautions: 'Evitar en piel sensible, ya que bicarbonato puede ser áspero. Prueba primero.', benefits: 'Exfolia suavemente, calma irritación.', prep_time: '2 min', tips: 'Para mixta: usar en zona T; para seca: agregar aceite; masajea suavemente para evitar irritación.', category: 'Piel', favorite: false, image: 'https://pixabay.com/photos/oats-oatmeal-grain-food-822425/' },
                { title: 'Máscara de Plátano, Limón y Aceite de Oliva para Piel Grasa', ingredients: '1 plátano, 10 gotas jugo de limón, 1 cdta. aceite de oliva extra virgen', instructions: 'Machaca plátano, agrega limón y aceite, aplica 15 min, enjuaga con agua tibia.', usage: '1-2 veces por semana.', precautions: 'Evitar si alérgico a ingredientes; limón puede irritar piel sensible.', benefits: 'Controla brillo, nutre, aclara.', prep_time: '5 min', tips: 'Para sensible: omitir limón; aplica después de limpiar la piel.', category: 'Piel', favorite: false, image: 'https://pixabay.com/photos/banana-fruit-yellow-food-ripe-1963644/' },
                { title: 'Máscara de Aloe Vera para Hinchazón', ingredients: 'Gel de aloe vera fresco', instructions: 'Aplica directamente en la piel, deja 15 min, enjuaga.', usage: 'Diario si hay inflamación.', precautions: 'Prueba parche si piel sensible.', benefits: 'Calma, hidrata, reduce ojeras.', prep_time: '1 min', tips: 'Para seca: ideal; para grasa: usar puro; refrigera para efecto refrescante.', category: 'Piel', favorite: false, image: 'https://pixabay.com/photos/aloe-vera-aloe-plant-succulent-2369159/' },
                { title: 'Máscara de Cacao y Miel', ingredients: '1 cda. cacao en polvo, 1 cda. crema agria, 1 cda. miel, 1 clara de huevo', instructions: 'Mezcla todo, aplica en cara, deja secar, enjuaga.', usage: '1 vez por semana.', precautions: 'Evitar si alérgico a lácteos o huevos.', benefits: 'Antioxidante, hidrata.', prep_time: '5 min', tips: 'Para seca: más miel; usa en rutina nocturna.', category: 'Piel', favorite: false, image: 'https://pixabay.com/photos/cocoa-powder-chocolate-cacao-2399721/' },
                { title: 'Exfoliante de Azúcar Morena y Aceite de Avocado', ingredients: 'Azúcar morena, aceite de avocado', instructions: 'Mezcla y exfolia.', usage: 'Semanal.', precautions: 'No en piel irritada.', benefits: 'Exfolia e hidrata.', prep_time: '2 min', tips: 'Para grasa: menos aceite.', category: 'Piel', favorite: false, image: 'https://pixabay.com/photos/avocado-fruit-food-healthy-2115920/' },
                { title: 'Tónico de Vinagre de Manzana para Sensible', ingredients: 'Vinagre de manzana diluido', instructions: 'Aplica con algodón.', usage: 'Diario.', precautions: 'Diluir bien.', benefits: 'Equilibra pH.', prep_time: '1 min', tips: 'Para sensible: más agua.', category: 'Piel', favorite: false, image: 'https://pixabay.com/photos/apple-cider-vinegar-bottle-juice-1704521/' },
                { title: 'Máscara de Avena y Miel', ingredients: 'Avena, miel', instructions: 'Mezcla y aplica.', usage: 'Semanal.', precautions: 'Evitar alergias.', benefits: 'Calma irritación.', prep_time: '3 min', tips: 'Para mixta: ideal.', category: 'Piel', favorite: false, image: 'https://pixabay.com/photos/honey-avena-oatmeal-822425/' },
                { title: 'Máscara de Espirulina y Miel', ingredients: 'Espirulina, miel manuka', instructions: 'Mezcla, aplica 10 min.', usage: '1-2 veces/semana.', precautions: 'Prueba parche.', benefits: 'Hidrata profundamente.', prep_time: '4 min', tips: 'Para seca: agregar banana.', category: 'Piel', favorite: false, image: 'https://pixabay.com/photos/spirulina-powder-green-health-3050930/' },
                
                // Cuidado del Cuerpo
                { title: 'Exfoliante de Café', ingredients: '1/2 taza granos de café, 2 cdas. agua caliente, 1 cda. aceite de coco tibio', instructions: 'Mezcla granos con agua, agrega aceite, ajusta consistencia, guarda en contenedor.', usage: '2-3 veces por semana en ducha, masajea circular, enjuaga.', precautions: 'No usar en cara o piel dañada/irritada. Limita a 1 vez si piel seca/sensible. Prueba parche si agregas esencias.', benefits: 'Reduce celulitis, exfolia, energiza.', prep_time: '5 min', tips: 'Para seca: más aceite; para sensible: granos finos; masajea en piernas para mejor circulación.', category: 'Cuerpo', favorite: false, image: 'https://pixabay.com/photos/coffee-beans-caffeine-coffee-1291656/' },
                { title: 'Exfoliante de Azúcar Morena', ingredients: '1/2 taza azúcar morena, 1/2 taza aceite portador (coco, jojoba, etc.), esencias opcional', instructions: 'Mezcla azúcar y aceite, agrega esencias, ajusta, guarda.', usage: '2-3 veces por semana en ducha.', precautions: 'No en piel dañada. Enjuaga bien para evitar pegajosidad. Prueba parche para esencias.', benefits: 'Suaviza piel, hidrata.', prep_time: '3 min', tips: 'Para grasa: menos aceite; aplica en codos y rodillas para extra suavidad.', category: 'Cuerpo', favorite: false, image: 'https://pixabay.com/photos/brown-sugar-sugar-food-sweet-1832911/' },
                { title: 'Exfoliante de Sal Marina', ingredients: '1/2 taza sal marina, 1/2 taza aceite portador, esencias opcional', instructions: 'Mezcla sal y aceite, agrega esencias, ajusta, guarda.', usage: '2-3 veces por semana.', precautions: 'Usa sal molida fina; evita en cortes (pica). Demasiado abrasivo para piel sensible.', benefits: 'Detoxifica, mineraliza.', prep_time: '3 min', tips: 'Para seca: agregar miel; usa en pies para relajar.', category: 'Cuerpo', favorite: false, image: 'https://pixabay.com/photos/salt-sea-salt-spice-condiment-932641/' },
                { title: 'Exfoliante de Té Verde', ingredients: '2 bolsas té verde, 1/2 taza agua caliente, 1 taza azúcar morena, 1/4 taza aceite de coco derretido', instructions: 'Infusiona té, enfría; mezcla azúcar y aceite, agrega té, ajusta.', usage: '2-3 veces por semana.', precautions: 'No en piel dañada. Limita si sensible.', benefits: 'Antioxidante, anti-envejecimiento.', prep_time: '10 min', tips: 'Para mixta: ideal; combina con ducha caliente.', category: 'Cuerpo', favorite: false, image: 'https://pixabay.com/photos/green-tea-tea-leaves-tea-1716940/' },
                { title: 'Puré de Papa para Manos', ingredients: '1 papa, 1 cda. miel, 2 cdas. leche', instructions: 'Cocina papa, haz puré, mezcla con miel y leche, aplica 20 min.', usage: 'Semanal.', precautions: 'Evitar si alérgico a lácteos.', benefits: 'Suaviza manos secas.', prep_time: '15 min', tips: 'Para seca: agregar más leche; usa guantes después para retener humedad.', category: 'Cuerpo', favorite: false, image: 'https://pixabay.com/photos/potato-vegetable-food-organic-544073/' },
                { title: 'Loción de Shea y Cocoa', ingredients: 'Manteca de shea, manteca de cacao, cera de abeja', instructions: 'Derrite y mezcla, enfría.', usage: 'Diario.', precautions: 'Prueba parche.', benefits: 'Hidrata intensamente.', prep_time: '10 min', tips: 'Para seca: aplica en cuerpo entero.', category: 'Cuerpo', favorite: false, image: 'https://pixabay.com/photos/shea-butter-natural-skin-care-2841555/' },
                { title: 'Exfoliante de Avena', ingredients: 'Avena, miel, aceite', instructions: 'Mezcla y exfolia.', usage: 'Semanal.', precautions: 'Evitar alergias.', benefits: 'Calma piel.', prep_time: '5 min', tips: 'Para sensible: ideal.', category: 'Cuerpo', favorite: false, image: 'https://pixabay.com/photos/oats-oatmeal-grain-food-822425/' },
                { title: 'Loción Herbal', ingredients: 'Aceite de coco, grapeseed, almendra', instructions: 'Mezcla y aplica.', usage: 'Diario.', precautions: 'No si alérgico.', benefits: 'Nutre piel.', prep_time: '5 min', tips: 'Para normal: usa como base.', category: 'Cuerpo', favorite: false, image: 'https://pixabay.com/photos/almonds-nuts-food-healthy-1768792/' },
                { title: 'Exfoliante de Canela', ingredients: 'Canela, azúcar, aceite', instructions: 'Mezcla, exfolia.', usage: '1-2 veces/semana.', precautions: 'Prueba parche.', benefits: 'Estimula circulación.', prep_time: '3 min', tips: 'Para celulitis: masajea bien.', category: 'Cuerpo', favorite: false, image: 'https://pixabay.com/photos/cinnamon-sticks-spice-aromatic-690243/' },
                { title: 'Bálsamo de Coco', ingredients: 'Aceite de coco, esencias', instructions: 'Derrite, agrega, enfría.', usage: 'Diario.', precautions: 'Evitar sensible.', benefits: 'Hidrata.', prep_time: '10 min', tips: 'Para seca: aplica en talones.', category: 'Cuerpo', favorite: false, image: 'https://pixabay.com/photos/coconut-oil-jar-spoon-white-1730620/' },
                
                // Cuidado del Cabello
                { title: 'Batido de Plátano con Proteína para Cabello Fino', ingredients: '2 yemas huevo, 2 plátanos maduros, 2-3 cdas. miel, 1/2 taza acondicionador, 2 cdas. aceite oliva', instructions: 'Licúa todo, aplica en cabello, deja 20-30 min, enjuaga con agua fría.', usage: 'Según necesidad, dura hasta próximo lavado.', precautions: 'Evitar si alérgico a huevos.', benefits: 'Fortalece, hidrata.', prep_time: '10 min', tips: 'Para fino: usar semanal; masajea en raíces para volumen.', category: 'Cabello', favorite: false, image: 'https://pixabay.com/photos/banana-fruit-yellow-food-ripe-1963644/' },
                { title: 'Tratamiento de Yema de Huevo para Cabello Quebradizo', ingredients: 'Yemas de huevo, limón (poco)', instructions: 'Mezcla yemas con limón, aplica de raíces a puntas, deja 30-60 min, enjuaga.', usage: 'Según necesidad para fortalecer.', precautions: 'Evitar si alérgico a huevos o limón.', benefits: 'Repara daño, añade brillo.', prep_time: '5 min', tips: 'Para seco: agregar aceite; usa toalla caliente para penetrar mejor.', category: 'Cabello', favorite: false, image: 'https://pixabay.com/photos/eggs-food-protein-yolk-egg-yolk-944495/' },
                { title: 'Potenciador de Rizos con Melaza y Miel', ingredients: '1/2 taza melaza o jarabe maple, 1/4 taza aceite oliva, 4 cdas. miel, 2 plátanos, 1/2 taza agua, 4 cdas. jugo limón, 2 cdas. harina', instructions: 'Mezcla todo, calienta, aplica en secciones, cubre 45 min, enjuaga.', usage: 'Según necesidad para definir rizos.', precautions: 'Evitar si alérgico a miel, limón u otros.', benefits: 'Define rizos, humecta.', prep_time: '15 min', tips: 'Para rizado: ideal; deja actuar más para definición duradera.', category: 'Cabello', favorite: false, image: 'https://pixabay.com/photos/honey-jar-sweet-organic-natural-1006972/' },
                { title: 'Tratamiento Nocturno de Aceite de Coco para Cabello Seco/Dañado', ingredients: '1 cda. aceite de coco', instructions: 'Calienta, masajea en cabello húmedo (mitad a puntas), cubre, duerme, lava por mañana.', usage: 'Cuando acondicionador no basta, nocturno.', precautions: 'Usa aceite ligero si cabello fino (puede apelmazar).', benefits: 'Hidrata profundamente, repara.', prep_time: '2 min', tips: 'Para seco: usar frecuente; protege con gorro.', category: 'Cabello', favorite: false, image: 'https://pixabay.com/photos/coconut-oil-jar-spoon-white-1730620/' },
                { title: 'Aceite de Coco para Cuero Cabelludo Seco', ingredients: 'Aceite de coco derretido', instructions: 'Aplica en cuero cabelludo, masajea, deja 10 min, enjuaga.', usage: '2-3 veces por semana.', precautions: 'Evitar si graso.', benefits: 'Hidrata, reduce caspa.', prep_time: '5 min', tips: 'Para seco: masajear bien; combina con lavado suave.', category: 'Cabello', favorite: false, image: 'https://pixabay.com/photos/coconut-oil-jar-spoon-white-1730620/' },
                { title: 'Máscara de Avocado y Miel', ingredients: 'Avocado, miel, aceite oliva', instructions: 'Machaca y aplica.', usage: 'Semanal.', precautions: 'Evitar alergias.', benefits: 'Hidrata.', prep_time: '5 min', tips: 'Para seco: más aceite.', category: 'Cabello', favorite: false, image: 'https://pixabay.com/photos/avocado-fruit-food-healthy-2115920/' },
                { title: 'Máscara de Yogurt y Aloe', ingredients: 'Yogurt, aloe vera', instructions: 'Mezcla, aplica.', usage: '1-2 veces/semana.', precautions: 'Prueba parche.', benefits: 'Calma cuero cabelludo.', prep_time: '3 min', tips: 'Para sensible: ideal.', category: 'Cabello', favorite: false, image: 'https://pixabay.com/photos/yogurt-dairy-product-milk-1442034/' },
                { title: 'Máscara de Banana y Coco', ingredients: 'Banana, aceite coco', instructions: 'Licúa, aplica.', usage: 'Semanal.', precautions: 'Enjuaga bien.', benefits: 'Suaviza frizz.', prep_time: '5 min', tips: 'Para rizado: define ondas.', category: 'Cabello', favorite: false, image: 'https://pixabay.com/photos/banana-fruit-yellow-food-ripe-1963644/' },
                { title: 'Tratamiento de Huevo y Limón', ingredients: 'Huevo, limón', instructions: 'Mezcla, aplica.', usage: 'Mensual.', precautions: 'Evitar sensible.', benefits: 'Fortalece.', prep_time: '4 min', tips: 'Para graso: más limón.', category: 'Cabello', favorite: false, image: 'https://pixabay.com/photos/egg-lemon-food-healthy-944495/' },
                { title: 'Máscara de Fresa y Yema', ingredients: 'Fresas, yema huevo, aceite oliva', instructions: 'Machaca, aplica.', usage: 'Semanal.', precautions: 'Alérgicos evitar.', benefits: 'Brillo natural.', prep_time: '6 min', tips: 'Para normal: ideal.', category: 'Cabello', favorite: false, image: 'https://pixabay.com/photos/strawberries-fruit-red-juicy-1330459/' },
                
                // Nutrición
                { title: 'Smoothie de Coco y Piña para Piel Radiante', ingredients: '1/2 taza agua de coco, 2 bananas congeladas, 1 taza piña', instructions: 'Licúa todo.', usage: 'Diario como desayuno.', precautions: 'Evitar si alérgico a frutas.', benefits: 'Hidrata piel, antioxidantes.', prep_time: '5 min', tips: 'Para piel seca: agregar yogurt; bebe fresco para max nutrientes.', category: 'Nutrición', favorite: false, image: 'https://pixabay.com/photos/smoothie-pineapple-coconut-1578240/' },
                { title: 'Smoothie de Espinaca y Avocado para Cabello Fuerte', ingredients: 'Espinaca, cucumber, banana, avocado, leche coco, semillas hemp', instructions: 'Licúa.', usage: '3 veces/semana.', precautions: 'No si intolerante.', benefits: 'Vitaminas para cabello.', prep_time: '5 min', tips: 'Para cabello seco: más avocado; agrega proteína en polvo.', category: 'Nutrición', favorite: false, image: 'https://pixabay.com/photos/smoothie-green-healthy-drink-1578240/' },
                { title: 'Jugo de Zanahoria y Jengibre para Piel Clara', ingredients: '2 zanahorias, 1 limón, jengibre, miel, agua coco', instructions: 'Jugo todo.', usage: 'Diario.', precautions: 'Limita si sensible a cítricos.', benefits: 'Beta-caroteno para glow.', prep_time: '10 min', tips: 'Para acne: ideal; bebe en ayunas.', category: 'Nutrición', favorite: false, image: 'https://pixabay.com/photos/carrot-juice-carrots-juice-1569447/' },
                { title: 'Smoothie de Kale y Papaya para Salud General', ingredients: 'Kale, papaya, piña, semillas chia', instructions: 'Licúa.', usage: 'Semanal.', precautions: 'Empieza poco kale.', benefits: 'Antioxidantes para piel/cabello.', prep_time: '5 min', tips: 'Para mixta: agrega limón.', category: 'Nutrición', favorite: false, image: 'https://pixabay.com/photos/kale-smoothie-green-healthy-1578240/' },
                { title: 'Batido de Proteína con Semillas para Uñas Fuertes', ingredients: 'Proteína en polvo, semillas hemp', instructions: 'Mezcla con leche.', usage: 'Post-entreno.', precautions: 'Consulta si alergias.', benefits: 'Fortalece uñas/pelo.', prep_time: '3 min', tips: 'Para veganos: usa planta-based.', category: 'Nutrición', favorite: false, image: 'https://pixabay.com/photos/protein-shake-milk-drink-1578240/' },
                { title: 'Smoothie de Bayas para Antioxidantes', ingredients: 'Bayas mixtas, yogurt, miel', instructions: 'Licúa.', usage: 'Diario.', precautions: 'Evitar azúcar extra.', benefits: 'Mejora colágeno.', prep_time: '4 min', tips: 'Para piel grasa: menos yogurt.', category: 'Nutrición', favorite: false, image: 'https://pixabay.com/photos/berries-smoothie-fruit-healthy-1578240/' },
                { title: 'Té de Hierbas para Desintoxicación', ingredients: 'Té verde, limón, miel', instructions: 'Infusiona.', usage: '2 tazas/día.', precautions: 'No exceso cafeína.', benefits: 'Limpia cuerpo.', prep_time: '5 min', tips: 'Para sensible: sin limón.', category: 'Nutrición', favorite: false, image: 'https://pixabay.com/photos/green-tea-tea-leaves-tea-1716940/' },
                { title: 'Smoothie de Plátano y Almendras para Energía', ingredients: 'Plátano, almendras, leche', instructions: 'Licúa.', usage: 'Desayuno.', precautions: 'Alérgicos nueces evitar.', benefits: 'Mejora salud general.', prep_time: '5 min', tips: 'Para cabello: agrega biotin.', category: 'Nutrición', favorite: false, image: 'https://pixabay.com/photos/banana-almond-smoothie-1578240/' },
                { title: 'Jugo de Naranja y Espinaca para Inmunidad', ingredients: 'Naranjas, espinaca', instructions: 'Jugo.', usage: 'Mañana.', precautions: 'Diluir si ácido.', benefits: 'Vitamina C para piel.', prep_time: '7 min', tips: 'Para seca: agregar miel.', category: 'Nutrición', favorite: false, image: 'https://pixabay.com/photos/orange-juice-spinach-juice-1578240/' },
                { title: 'Smoothie de Aloe y Frutas para Hidratación', ingredients: 'Gel aloe, frutas mixtas', instructions: 'Licúa.', usage: 'Semanal.', precautions: 'Puro aloe.', benefits: 'Hidrata desde dentro.', prep_time: '5 min', tips: 'Para piel sensible: ideal.', category: 'Nutrición', favorite: false, image: 'https://pixabay.com/photos/aloe-vera-smoothie-1578240/' }
            ];
            saveRecipes(recipes);
        }
        return recipes;
    } catch (e) {
        console.error('Error al leer localStorage:', e);
        return [];
    }
}

function saveRecipes(recipes) {
    try {
        localStorage.setItem('recipes', JSON.stringify(recipes));
    } catch (e) {
        console.error('Error al guardar en localStorage:', e);
    }
}

function displayRecipes() {
    const recipes = getRecipes();
    const filter = document.getElementById('categoryFilter').value;
    const list = document.getElementById('recipeList');
    list.innerHTML = '';
    const filtered = filter === 'all' ? recipes : recipes.filter(recipe => recipe.category === filter);
    filtered.forEach((recipe, index) => {
        list.appendChild(createRecipeCard(recipe, index));
    });
}

function displayFavorites() {
    const recipes = getRecipes();
    const list = document.getElementById('favoritesList');
    list.innerHTML = '';
    const favorites = recipes.filter(recipe => recipe.favorite);
    if (favorites.length === 0) {
        list.innerHTML = '<p>No tienes recetas favoritas aún.</p>';
        return;
    }
    favorites.forEach((recipe, index) => {
        list.appendChild(createRecipeCard(recipe, index));
    });
}

function createRecipeCard(recipe, index) {
    const div = document.createElement('div');
    div.className = 'recipe';
    div.innerHTML = `
        <img src="${recipe.image || 'placeholder.jpg'}" alt="${recipe.title}">
        <h3>${recipe.title} (${recipe.category})</h3>
        <p><strong>Ingredientes:</strong> ${recipe.ingredients}</p>
        <p><strong>Instrucciones:</strong> ${recipe.instructions}</p>
        <p><strong>Cuándo usar:</strong> ${recipe.usage}</p>
        <p><strong>Precauciones:</strong> ${recipe.precautions}</p>
        <p><strong>Beneficios:</strong> ${recipe.benefits}</p>
        <p><strong>Tiempo de Prep:</strong> ${recipe.prep_time}</p>
        <p><strong>Consejos por Tipo:</strong> ${recipe.tips}</p>
        <button class="delete-btn" onclick="deleteRecipe(${index})">Eliminar</button>
        <button class="fav-btn ${recipe.favorite ? 'favorite' : ''}" onclick="toggleFavorite(${index})">${recipe.favorite ? '❤️ Quitar Favorito' : '♡ Agregar Favorito'}</button>
        <button class="download-btn" onclick="downloadRecipe(${index})">Descargar</button>
    `;
    return div;
}

function deleteRecipe(index) {
    const recipes = getRecipes();
    recipes.splice(index, 1);
    saveRecipes(recipes);
    displayRecipes();
    displayFavorites();
}

function toggleFavorite(index) {
    const recipes = getRecipes();
    recipes[index].favorite = !recipes[index].favorite;
    saveRecipes(recipes);
    displayRecipes();
    displayFavorites();
}

function downloadRecipe(index) {
    const recipe = getRecipes()[index];
    const text = `Título: ${recipe.title}\nCategoría: ${recipe.category}\nIngredientes: ${recipe.ingredients}\nInstrucciones: ${recipe.instructions}\nCuándo usar: ${recipe.usage}\nPrecauciones: ${recipe.precautions}\nBeneficios: ${recipe.benefits}\nTiempo de Prep: ${recipe.prep_time}\nConsejos: ${recipe.tips}`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${recipe.title}.txt`;
    a.click();
    URL.revokeObjectURL(url);
}

function toggleDarkMode() {
    document.body.classList.toggle('dark', document.getElementById('darkModeToggle').checked);
    localStorage.setItem('darkMode', document.getElementById('darkModeToggle').checked);
}

function toggleView() {
    const view = document.getElementById('viewToggle').value;
    document.querySelectorAll('.recipe-grid').forEach(grid => grid.classList.toggle('list', view === 'list'));
    localStorage.setItem('view', view);
}

function changeColorTheme() {
    const theme = document.getElementById('colorTheme').value;
    document.body.classList.toggle('vibrant', theme === 'vibrant');
    localStorage.setItem('colorTheme', theme);
}

function showSection(sectionId) {
    document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    if (sectionId === 'recipes') displayRecipes();
    if (sectionId === 'favorites') displayFavorites();
    if (sectionId === 'settings') loadSettings();
}

function loadSettings() {
    document.getElementById('darkModeToggle').checked = localStorage.getItem('darkMode') === 'true';
    toggleDarkMode();
    const view = localStorage.getItem('view') || 'grid';
    document.getElementById('viewToggle').value = view;
    toggleView();
    const theme = localStorage.getItem('colorTheme') || 'default';
    document.getElementById('colorTheme').value = theme;
    changeColorTheme();
}

// Inicializar la aplicación
initializeApp();
showSection('home');
displayRecipes();
loadSettings();
