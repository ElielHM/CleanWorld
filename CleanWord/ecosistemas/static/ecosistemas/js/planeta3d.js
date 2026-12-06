import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const contenedor = document.getElementById('planeta-3d');

if (contenedor) {
    const escena = new THREE.Scene();

    const camara = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    contenedor.appendChild(renderer.domElement);

    escena.add(new THREE.AmbientLight(0xffffff, 1.2));

    const luz = new THREE.DirectionalLight(0xffffff, 2);
    luz.position.set(5, 3, 5);
    escena.add(luz);

    let planeta = null;
    let radioPlaneta = 1.1;

    // Ajusta cámara y renderer al tamaño real del contenedor
    function ajustarVista() {
        const ancho = contenedor.clientWidth;
        const alto = contenedor.clientHeight;
        if (!ancho || !alto) return;

        renderer.setSize(ancho, alto);
        camara.aspect = ancho / alto;
        camara.updateProjectionMatrix();

        // Distancia para que el planeta llene el lado más corto
        const fov = camara.fov * (Math.PI / 180);
        const fovHorizontal = 2 * Math.atan(Math.tan(fov / 2) * camara.aspect);
        const fovMenor = Math.min(fov, fovHorizontal);

        const distancia = radioPlaneta / Math.sin(fovMenor / 2);
        camara.position.set(0, 0, distancia * 0.60);
        camara.lookAt(0, 0, 0);
    }

    const loader = new GLTFLoader();
    loader.load(
        '/static/ecosistemas/img/planeta.glb',
        (gltf) => {
            planeta = gltf.scene;

            // Centrar el modelo en el origen
            const caja = new THREE.Box3().setFromObject(planeta);
            const centro = caja.getCenter(new THREE.Vector3());
            const tamano = caja.getSize(new THREE.Vector3()).length();
            planeta.position.sub(centro);

            // Escalar a un diámetro de 2.2 unidades
            const escala = 2.2 / tamano;
            planeta.scale.setScalar(escala);

            radioPlaneta = 1.1;
            escena.add(planeta);

            ajustarVista();
            console.log('Planeta cargado correctamente');
        },
        (progreso) => {
            if (progreso.total) {
                console.log('Cargando GLB:', Math.round(progreso.loaded / progreso.total * 100) + '%');
            }
        },
        (error) => console.error('Error cargando el GLB:', error)
    );

    ajustarVista();

    function animar() {
        requestAnimationFrame(animar);
        if (planeta) planeta.rotation.y += 0.003;
        renderer.render(escena, camara);
    }
    animar();

    window.addEventListener('resize', ajustarVista);
}
