

from django.shortcuts import render
from django.http import Http404


ZONAS = {
    'costero': {
        'nombre': 'Zona costera',
        'imagen': 'costero.png',
        'descripcion': 'Ecosistemas cercanos al mar, playas y costas.',
        'recomendaciones': [
            'Deposita la basura en contenedores adecuados.',
            'Utiliza productos reutilizables para evitar plásticos.',
            'Respeta los espacios de anidación de las tortugas.',
            'Participa en jornadas de limpieza de playas.'
        ],
        'actividades': [
            'Realizar limpieza de playas.',
            'Separar residuos reciclables.',
            'Observar la fauna marina sin molestarla.'
        ],
        'evitar': [
            'Dejar botellas o bolsas de plástico en la playa.',
            'Extraer conchas o animales de su hábitat.',
            'Alimentar a los animales silvestres.',
            'Dañar los arrecifes de coral.'
        ],
        'flora': ['Manglares', 'Pastos marinos', 'Palmeras costeras'],
        'fauna': ['Tortugas marinas', 'Delfines', 'Cangrejos'],
        'curiosidad': 'Los manglares ayudan a proteger las costas de la erosión.'
    },

    'bosque': {
        'nombre': 'Zona boscosa',
        'imagen': 'bosque.png',
        'descripcion': 'Entornos naturales con árboles, vegetación y fauna silvestre.',
        'recomendaciones': [
            'Permanece en los senderos establecidos.',
            'Lleva contigo todos tus residuos.',
            'Respeta los árboles y la vegetación.',
            'Utiliza el agua responsablemente.'
        ],
        'actividades': [
            'Participar en reforestaciones.',
            'Recoger residuos durante una caminata.',
            'Aprender a identificar especies locales.'
        ],
        'evitar': [
            'Dejar vidrios o materiales contaminantes.',
            'Encender fogatas en lugares no autorizados.',
            'Cortar árboles o plantas.',
            'Molestar o capturar animales.'
        ],
        'flora': ['Pinos', 'Encinos', 'Helechos'],
        'fauna': ['Venados', 'Ardillas', 'Zorros'],
        'curiosidad': 'Los árboles ayudan a capturar dióxido de carbono.'
    },

    'montanoso': {
        'nombre': 'Zona montañosa',
        'imagen': 'montanoso.png',
        'descripcion': 'Regiones elevadas con pendientes, montañas y vegetación diversa.',
        'recomendaciones': [
            'Respeta los senderos y señalizaciones.',
            'Evita contaminar ríos y manantiales.',
            'Regresa con todos tus residuos.',
            'Respeta la vegetación de altura.'
        ],
        'actividades': [
            'Realizar caminatas responsables.',
            'Participar en campañas de conservación.',
            'Observar aves desde una distancia adecuada.'
        ],
        'evitar': [
            'Dejar basura en los caminos.',
            'Extraer plantas silvestres.',
            'Provocar incendios.',
            'Alterar los refugios de animales.'
        ],
        'flora': ['Pinos', 'Musgos', 'Plantas alpinas'],
        'fauna': ['Águilas', 'Conejos', 'Venados'],
        'curiosidad': 'En las montañas, la vegetación cambia según la altitud.'
    },

    'desertico': {
        'nombre': 'Zona desértica',
        'imagen': 'desertico.png',
        'descripcion': 'Regiones con escasas precipitaciones y especies adaptadas a la sequía.',
        'recomendaciones': [
            'Ahorra agua en las actividades diarias.',
            'Evita dañar los cactus y otras plantas.',
            'Respeta los refugios de la fauna.',
            'Mantén limpios los espacios naturales.'
        ],
        'actividades': [
            'Participar en campañas de ahorro de agua.',
            'Conocer las especies nativas.',
            'Apoyar programas de conservación.'
        ],
        'evitar': [
            'Extraer plantas del desierto.',
            'Dejar residuos en el suelo.',
            'Capturar reptiles o insectos.',
            'Desperdiciar fuentes de agua.'
        ],
        'flora': ['Cactus', 'Agaves', 'Mezquites'],
        'fauna': ['Correcaminos', 'Lagartijas', 'Coyotes'],
        'curiosidad': 'Algunos cactus almacenan agua para sobrevivir a largos periodos de sequía.'
    },

    'selvatico': {
        'nombre': 'Zona selvática',
        'imagen': 'selvatico.png',
        'descripcion': 'Ecosistemas tropicales con abundante vegetación y biodiversidad.',
        'recomendaciones': [
            'No extraigas plantas ni animales.',
            'Reduce el consumo de productos desechables.',
            'Respeta los caminos establecidos.',
            'Apoya iniciativas de conservación.'
        ],
        'actividades': [
            'Participar en proyectos de reforestación.',
            'Aprender sobre especies nativas.',
            'Colaborar en campañas de limpieza.'
        ],
        'evitar': [
            'Talar árboles sin autorización.',
            'Comprar animales silvestres.',
            'Dejar residuos en la vegetación.',
            'Alterar los nidos de las aves.'
        ],
        'flora': ['Ceibas', 'Orquídeas', 'Bromelias'],
        'fauna': ['Jaguares', 'Tucanes', 'Monos'],
        'curiosidad': 'Las selvas tropicales albergan una enorme diversidad de especies.'
    },

    'ribereno': {
        'nombre': 'Zona ribereña o lacustre',
        'imagen': 'ribereno.png',
        'descripcion': 'Entornos cercanos a ríos, lagos, lagunas y otros cuerpos de agua.',
        'recomendaciones': [
            'Evita arrojar residuos al agua.',
            'Reduce el uso de productos contaminantes.',
            'Cuida la vegetación de las orillas.',
            'Utiliza el agua de manera responsable.'
        ],
        'actividades': [
            'Participar en limpiezas de ríos.',
            'Observar aves acuáticas.',
            'Promover el cuidado del agua.'
        ],
        'evitar': [
            'Verter aceites o químicos al agua.',
            'Dejar plásticos en las orillas.',
            'Dañar los nidos de aves.',
            'Capturar peces de forma irresponsable.'
        ],
        'flora': ['Juncos', 'Nenúfares', 'Tules'],
        'fauna': ['Patos', 'Ranas', 'Peces de agua dulce'],
        'curiosidad': 'Los humedales ayudan a filtrar el agua y sirven de refugio para muchas especies.'
    },

    'campo': {
        'nombre': 'Llanura o campo abierto',
        'imagen': 'campo.png',
        'descripcion': 'Espacios abiertos con pastizales, cultivos y vegetación baja.',
        'recomendaciones': [
            'Evita quemar residuos agrícolas.',
            'Cuida el suelo y evita su contaminación.',
            'Protege a los polinizadores.',
            'Utiliza responsablemente los recursos naturales.'
        ],
        'actividades': [
            'Crear jardines para polinizadores.',
            'Separar residuos orgánicos.',
            'Promover prácticas agrícolas responsables.'
        ],
        'evitar': [
            'Dejar envases de productos agrícolas.',
            'Provocar incendios en pastizales.',
            'Destruir nidos de aves.',
            'Utilizar productos químicos sin control.'
        ],
        'flora': ['Pastos', 'Girasoles silvestres', 'Flores nativas'],
        'fauna': ['Mariposas', 'Conejos', 'Abejas'],
        'curiosidad': 'Las abejas y otros polinizadores ayudan a la reproducción de muchas plantas.'
    },

    'polar': {
        'nombre': 'Zona polar o fría',
        'imagen': 'polar.png',
        'descripcion': 'Regiones de temperaturas muy bajas y condiciones climáticas extremas.',
        'recomendaciones': [
            'Reduce el consumo de energía.',
            'Evita generar residuos innecesarios.',
            'Apoya iniciativas contra el cambio climático.',
            'Respeta la fauna de las regiones frías.'
        ],
        'actividades': [
            'Aprender sobre el cambio climático.',
            'Promover el ahorro energético.',
            'Difundir información sobre especies polares.'
        ],
        'evitar': [
            'Dejar residuos en ambientes naturales.',
            'Molestar a los animales.',
            'Contaminar cuerpos de agua.',
            'Alterar los espacios de reproducción de la fauna.'
        ],
        'flora': ['Musgos', 'Líquenes', 'Pequeños arbustos'],
        'fauna': ['Pingüinos', 'Focas', 'Zorros árticos'],
        'curiosidad': 'Los líquenes pueden sobrevivir en condiciones ambientales muy extremas.'
    }
}


def inicio(request):
    zonas = [
        {'slug': slug, **datos}
        for slug, datos in ZONAS.items()
    ]

    return render(request, 'ecosistemas/index.html', {
        'zonas': zonas
    })


def ecosistemas(request):
    zonas = [
        {'slug': slug, **datos}
        for slug, datos in ZONAS.items()
    ]

    return render(request, 'ecosistemas/ecosistemas.html', {
        'zonas': zonas
    })


def detalle_zona(request, zona):
    if zona not in ZONAS:
        raise Http404('El ecosistema solicitado no existe.')

    datos = ZONAS[zona]

    return render(request, 'ecosistemas/detalle.html', {
        'zona': datos,
        'slug': zona
    })
