// funciones.js — Clean Word

document.addEventListener("DOMContentLoaded", () => {

    // ---------- 1. MODO BLANCO Y NEGRO ----------

    const botonTema = document.getElementById("cambiar-tema");

    function aplicarModo(bn) {
        document.body.classList.toggle("modo-bn", bn);
        localStorage.setItem("modo-bn", bn ? "1" : "0");

        if (botonTema) {
            botonTema.textContent = bn ? "◐ Iluminar " : "◐ Oscurecer";
        }
    }

    aplicarModo(localStorage.getItem("modo-bn") === "1");

    if (botonTema) {
        botonTema.addEventListener("click", () => {
            const bn = !document.body.classList.contains("modo-bn");
            aplicarModo(bn);
        });
    }


    // ---------- 2. DATOS CURIOSOS POR ZONA ----------

    const datosPorZona = {
        costera: [
            "🌊 Las playas de arena blanca están formadas por conchas y corales triturados por el mar.",
            "🐢 Las tortugas marinas regresan a la playa donde nacieron para poner sus huevos.",
            "🦀 Los cangrejos ermitaños cambian de concha varias veces en su vida.",
            "🐚 Una sola ostra puede filtrar hasta 190 litros de agua al día.",
            "🌴 Los manglares protegen la costa de huracanes y son criadero de peces.",
            "🐬 Los delfines duermen con un solo hemisferio del cerebro a la vez.",
            "🦈 Los tiburones existían antes que los árboles.",
            "🐙 El pulpo tiene tres corazones y sangre azul.",
            "🪸 Los arrecifes ocupan menos del 1% del océano pero albergan el 25% de las especies marinas.",
            "🌅 El plancton marino produce cerca de la mitad del oxígeno que respiramos.",
            "🐋 La ballena azul es el animal más grande que ha existido, más que cualquier dinosaurio.",
            "🐠 Los peces payaso cambian de sexo si la hembra del grupo desaparece.",
            "🦩 Los flamencos nacen grises y se vuelven rosas por lo que comen.",
            "🌊 La fosa de las Marianas tiene casi 11,000 metros de profundidad.",
            "🐡 El pez globo es uno de los vertebrados más venenosos del mundo.",
            "🦑 El calamar gigante tiene ojos del tamaño de un balón de fútbol.",
            "🐚 Las conchas marinas están hechas de carbonato de calcio, el mismo material de los huesos.",
            "🌊 Las olas pueden viajar miles de kilómetros sin perder fuerza.",
            "🦞 Las langostas pueden vivir más de 50 años.",
            "🐚 Las mareas las provoca la gravedad de la Luna, no el viento."
        ],

        bosque: [
            "🌳 Un árbol maduro puede absorber hasta 22 kilos de CO₂ al año.",
            "🍄 Los hongos conectan las raíces de los árboles y les pasan nutrientes.",
            "🦉 Los búhos pueden girar la cabeza 270 grados.",
            "🐿️ Las ardillas olvidan dónde escondieron semillas, y así nacen nuevos árboles.",
            "🌲 Los pinos liberan sustancias que limpian el aire y reducen el estrés.",
            "🦇 Un murciélago come hasta 1,000 mosquitos en una noche.",
            "🌳 El árbol más viejo del mundo tiene casi 5,000 años.",
            "🌱 En un metro cuadrado de suelo de bosque viven más seres vivos que personas en una ciudad.",
            "🍃 Los bosques generan lluvia: sin ellos, las regiones se vuelven secas.",
            "🦋 Las mariposas monarca viajan hasta 4,000 km para llegar a México.",
            "🌲 Un solo pino puede soltar más de un millón de semillas en su vida.",
            "🐺 Los lobos aúllan para comunicarse a kilómetros de distancia.",
            "🍂 Las hojas caídas se convierten en abono que alimenta al bosque entero.",
            "🦌 Los venados pierden y vuelven a crecer sus astas cada año.",
            "🌳 Las raíces de los árboles pueden unirse y compartir agua entre ellos.",
            "🐻 Los osos pueden oler comida a más de 1 kilómetro de distancia.",
            "🕷️ Las arañas de bosque tejen telas que resisten más que el acero del mismo grosor.",
            "🌰 Un solo roble puede producir 90,000 bellotas en un año.",
            "🐦 Algunas aves del bosque imitan sonidos de otras especies para engañarlas.",
            "🌳 Los árboles se comunican por señales químicas cuando los atacan insectos."
        ],

        montana: [
            "⛰️ Las montañas se forman cuando dos placas de la Tierra chocan durante millones de años.",
            "🦅 El cóndor puede volar a más de 5,000 metros de altura.",
            "❄️ La nieve de las cumbres es una reserva de agua para millones de personas.",
            "🐐 Las cabras de montaña pueden trepar paredes casi verticales.",
            "💧 Los glaciares guardan el 70% del agua dulce del planeta.",
            "🌫️ Las nubes se forman al chocar el aire húmedo con las montañas.",
            "🌡️ Cada 100 metros de altura, la temperatura baja alrededor de 0.6 grados.",
            "🌊 Los ríos nacen en las montañas y riegan todo lo de abajo.",
            "🐻 Los osos de montaña hibernan hasta 6 meses sin comer ni beber.",
            "🌲 Los bosques de niebla atrapan agua del aire y la sueltan al suelo.",
            "🏔️ El Everest crece unos 4 milímetros cada año.",
            "🦅 Las águilas pueden ver un conejo a 3 kilómetros de distancia.",
            "🌋 Muchas montañas son volcanes dormidos que aún podrían despertar.",
            "🐆 El leopardo de las nieves vive donde casi ningún otro felino podría.",
            "❄️ En las cumbres altas el agua hierve a menos de 90 grados.",
            "🪨 Las rocas de las montañas guardan fósiles de animales marinos antiguos.",
            "🌬️ El viento en las cumbres puede superar los 200 km/h.",
            "🐐 Las cabras montesas tienen pezuñas que se agarran como ventosas.",
            "🌄 Las montañas más antiguas del planeta están muy erosionadas y bajas.",
            "💧 Un glaciar puede tardar siglos en formarse y días en derretirse."
        ],

        desierto: [
            "🌵 Un cactus puede almacenar cientos de litros de agua en su interior.",
            "🦂 Los escorpiones brillan bajo la luz ultravioleta.",
            "🌡️ En el desierto la temperatura puede bajar 30 grados en una sola noche.",
            "🐫 Un camello puede pasar semanas sin beber agua.",
            "🌸 El desierto florece de golpe después de una lluvia, en cuestión de días.",
            "🌬️ El viento del desierto puede mover dunas enteras varios metros al año.",
            "🏜️ El desierto más grande del mundo es la Antártida, no el Sahara.",
            "🌾 Las semillas del desierto pueden dormir décadas esperando la lluvia.",
            "🦊 El zorro fennec tiene orejas enormes para disipar el calor.",
            "🌵 Un cactus puede vivir más de 150 años.",
            "🐍 Las serpientes del desierto se mueven en zigzag para no quemarse con la arena.",
            "🦎 Algunos lagartos del desierto absorben agua por la piel.",
            "🌵 Las espinas del cactus son hojas modificadas que evitan perder agua.",
            "🐜 Las hormigas del desierto se orientan con el sol y las estrellas.",
            "🌡️ En el Sahara se han registrado temperaturas de casi 57 grados.",
            "🦂 Un escorpión puede aguantar un año sin comer.",
            "🌪️ Los remolinos de arena del desierto pueden alcanzar varios metros de altura.",
            "🐫 La joroba del camello guarda grasa, no agua.",
            "🌵 Las raíces de un cactus se extienden anchas y poco profundas para atrapar lluvia.",
            "🌙 En el desierto el cielo nocturno es de los más limpios del mundo."
        ],

        selva: [
            "🌴 La selva amazónica regula la lluvia de todo un continente.",
            "🐒 Los monos aulladores se escuchan a 5 kilómetros de distancia.",
            "🐸 Algunas ranas de selva son tan pequeñas que caben en una uña.",
            "🌿 En un solo árbol de la selva pueden vivir más especies que en todo un país.",
            "🐆 El jaguar es el felino más grande de América.",
            "🦋 La selva alberga cerca de la mitad de las especies del planeta.",
            "🌧️ En algunas selvas llueve más de 200 días al año.",
            "🦥 Los perezosos se mueven tan lento que les crecen algas en el pelaje.",
            "🐜 Las hormigas cortadoras de hojas cultivan hongos bajo tierra.",
            "🌺 Muchas medicinas vienen de plantas de la selva.",
            "🦜 Los guacamayos pueden vivir más de 50 años.",
            "🌳 La Amazonía produce oxígeno y también lo consume; su valor real es la biodiversidad.",
            "🐍 La anaconda puede medir más de 6 metros de largo.",
            "🦋 Algunas mariposas de selva imitan ojos de búho para espantar depredadores.",
            "🌱 Una hectárea de selva puede tener más de 300 especies de árboles.",
            "🐊 Los caimanes de la selva ayudan a mantener el equilibrio de los ríos.",
            "🦇 Los murciélagos de la selva polinizan flores que nadie más puede abrir.",
            "🌿 Las lianas trepan los árboles buscando luz y pueden medir cientos de metros.",
            "🐸 Las ranas venenosas obtienen su toxina de los insectos que comen.",
            "🌧️ La humedad de la selva es tan alta que las hojas gotean sin llover."
        ],

        riberena: [
            "🏞️ Los ríos transportan nutrientes que alimentan valles enteros.",
            "🐟 Los salmones regresan al río donde nacieron para reproducirse.",
            "🦦 Las nutrias se toman de las manos mientras duermen para no separarse.",
            "🐸 Las ranas de río indican qué tan limpia está el agua.",
            "🪵 Los troncos caídos en el río crean refugios para peces.",
            "🌿 Las plantas de la orilla filtran la contaminación antes de que llegue al agua.",
            "🏞️ Las orillas con árboles evitan que el río se desborde.",
            "🦩 Los flamencos obtienen su color rosa de los crustáceos que comen.",
            "🌊 Los ríos llevan plástico al mar, y por eso importa no tirarlo.",
            "🌾 Los valles de río son las tierras más fértiles del planeta.",
            "🐟 Algunos peces de río pueden nadar contra corrientes muy fuertes.",
            "🦆 Los patos impermeabilizan sus plumas con una grasa que producen.",
            "🌊 El río más caudaloso del mundo es el Amazonas.",
            "🐊 Los cocodrilos de río pueden pasar horas sin respirar bajo el agua.",
            "🪨 Los ríos tallan cañones durante millones de años.",
            "🐌 Los caracoles de río limpian las algas de las piedras.",
            "🌿 Las raíces de los árboles de la orilla sostienen el suelo y evitan la erosión.",
            "🐟 Los peces de agua dulce son el 40% de todas las especies de peces.",
            "💧 Un río puede cambiar de color según los minerales que arrastra.",
            "🦟 Los mosquitos ponen sus huevos en agua quieta, no en corriente."
        ],

        humedal: [
            "💧 Los humedales filtran el agua como una esponja gigante.",
            "🦆 Los humedales son parada obligatoria para las aves migratorias.",
            "🌾 Un humedal puede absorber tanta agua como una presa pequeña.",
            "🐊 Los pantanos son el hogar de cocodrilos y caimanes.",
            "🌿 Las plantas de humedal limpian el agua de metales pesados.",
            "💦 Los humedales reducen el impacto de las inundaciones.",
            "🌱 La turba de los humedales guarda carbono durante miles de años.",
            "🐟 Muchos peces nacen en humedales y luego migran al mar.",
            "💧 Un humedal puede recargar los mantos acuíferos de una región.",
            "🌿 Los humedales son de los ecosistemas más amenazados del mundo.",
            "🦢 Los cisnes construyen nidos flotantes en los humedales.",
            "🐸 Las ranas de humedal croan más fuerte cuando va a llover.",
            "🪷 Los nenúfares flotan gracias a bolsas de aire en sus hojas.",
            "🦟 Los humedales son criadero de mosquitos, pero también de sus depredadores.",
            "🌾 El junco y la espadaña se usan para tejer canastas y techos.",
            "🦅 Los humedales alimentan a aves rapaces que cazan desde el aire.",
            "💧 Algunos humedales se secan en verano y reviven con las lluvias.",
            "🐢 Las tortugas de pantano pueden vivir más de 50 años.",
            "🌿 Las raíces de las plantas de humedal oxigenan el lodo.",
            "🦆 Un humedal puede albergar miles de aves en una sola temporada."
        ],

        polar: [
            "❄️ La Antártida guarda el 90% del hielo del planeta.",
            "🐧 Los pingüinos emperador aguantan temperaturas de -60 grados.",
            "🐻‍❄️ Los osos polares tienen la piel negra debajo del pelaje blanco.",
            "🌡️ En el Ártico el sol no se pone durante semanas en verano.",
            "🦭 Las focas pueden bucear más de 500 metros de profundidad.",
            "🧊 El hielo marino refleja la luz del sol y ayuda a mantener fresco el planeta.",
            "🐟 Los peces del Ártico tienen anticongelante natural en la sangre.",
            "🐻 Los osos polares pueden oler una foca a 30 kilómetros de distancia.",
            "🐧 Los pingüinos se abrazan en grupo para calentarse.",
            "🌡️ El Ártico se está calentando más rápido que cualquier otra región.",
            "🐋 Las ballenas jorobadas migran miles de kilómetros para alimentarse en el polo.",
            "❄️ Un copo de nieve puede tener hasta 200 formas distintas de cristal.",
            "🐧 Los pingüinos no vuelan, pero nadan a más de 30 km/h.",
            "🦌 Los renos cambian el color de sus ojos en invierno para ver mejor.",
            "🧊 Los icebergs pueden ser más grandes que una ciudad.",
            "🐻 Los osos polares ayunan meses mientras esperan que se forme el hielo.",
            "🌌 En el polo sur se pueden ver auroras boreales y australes.",
            "🦭 Las focas de Weddell cantan bajo el hielo para encontrar pareja.",
            "❄️ La nieve fresca refleja hasta el 90% de la luz del sol.",
            "🐧 Los pingüinos reconocen a su pareja por la voz entre miles."
        ]
    };


    // ---------- 3. UN DATO POR CARGA, SIN REPETIR EL ANTERIOR ----------

    const todosLosDatos = Object.values(datosPorZona).flat();

    function mostrarDatoCurioso() {
        const caja = document.getElementById("dato-curioso");
        if (!caja) return;

        const zona = document.body.dataset.zona;
        const lista = datosPorZona[zona] || todosLosDatos;

        const anterior = localStorage.getItem("ultimo-dato");

        let dato;
        let intentos = 0;

        do {
            dato = lista[Math.floor(Math.random() * lista.length)];
            intentos++;
        } while (dato === anterior && intentos < 20);

        caja.textContent = dato;
        localStorage.setItem("ultimo-dato", dato);
    }


    // ---------- 4. PANTALLA DE CARGA ----------

    const pantallaCarga = document.getElementById("cargando");

    if (pantallaCarga) {
        pantallaCarga.classList.add("visible");

        // Un solo dato, distinto al de la carga anterior
        mostrarDatoCurioso();

        // Se oculta a los 3 segundos
        setTimeout(() => {
            pantallaCarga.classList.remove("visible");
            pantallaCarga.classList.add("oculta");
        }, 3000);
    }

});


    // ---------- 5. DATO CURIOSO DENTRO DE LA PÁGINA ----------

    const cajaDatoZona = document.getElementById("dato-zona");

    if (cajaDatoZona) {
        const zona = document.body.dataset.zona;
        const lista = datosPorZona[zona] || todosLosDatos;
        const index = Math.floor(Math.random() * lista.length);

        cajaDatoZona.textContent = lista[index];
    }
