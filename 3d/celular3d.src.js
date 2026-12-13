// iPhone 3D da cena "O problema". Modelo "iPhone 17 Pro" de Ranguel (Sketchfab), CC BY 4.0, adaptado.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const PX_POR_METRO = 4400;   // 150 mm de aparelho = 660 px, o tamanho do celular da cena
const DISTANCIA = 1600;      // a mesma "perspective" do CSS, para a tela HTML casar com o vidro

export async function montar(palco, url, aoPerder) {
  const canvas = document.createElement('canvas');
  canvas.className = 'cine-3d'; canvas.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.96;
  const cena = new THREE.Scene();
  cena.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  cena.environmentIntensity = 0.72;
  const luz = (cor, forca, x, y, z) => { const l = new THREE.DirectionalLight(cor, forca); l.position.set(x, y, z); cena.add(l); return l; };
  luz(0xffffff, 2.2, -3, 4, 5);        // principal neutra
  luz(0xd6e2f5, 2.6, 5, 1.5, -2.5);    // recorte frio de estúdio no titânio
  luz(0xf2ece4, 1.1, -5, -2, -3);      // preenchimento sutil

  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync(url);
  gltf.scene.traverse((o) => {
    if (!o.isMesh || !o.material) return;
    const n = o.material.name;
    if (n === 'Camera lens') {
      o.material = new THREE.MeshPhysicalMaterial({
        name: n, color: 0x05070c, roughness: 0.05, metalness: 0.1,
        clearcoat: 1.0, clearcoatRoughness: 0.04, envMapIntensity: 1.4,
      });
    } else if (n === 'Camera frame') {
      o.material = new THREE.MeshStandardMaterial({
        name: n, color: 0x15171c, roughness: 0.28, metalness: 0.85, envMapIntensity: 0.88,
      });
    }
  });
  gltf.scene.scale.setScalar(PX_POR_METRO); gltf.scene.rotation.y = Math.PI; // o arquivo vem de costas
  const grupo = new THREE.Group(); grupo.matrixAutoUpdate = false; grupo.add(gltf.scene); cena.add(grupo);

  const camera = new THREE.PerspectiveCamera(30, 1, 100, 6000);
  camera.position.z = DISTANCIA;
  const vira = new THREE.Matrix4().makeScale(1, -1, 1); // CSS tem o eixo Y para baixo
  let w = 0, h = 0, ox = -1, oy = -1;

  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); canvas.remove(); aoPerder(); });
  palco.insertBefore(canvas, palco.querySelector('.cine-camera'));

  return {
    desenhar(transformacao, centroX, centroY) {
      const nw = palco.clientWidth, nh = palco.clientHeight;
      if (!nw || !nh) return;
      if (nw !== w || nh !== h || centroX !== ox || centroY !== oy) {
        w = nw; h = nh; ox = centroX; oy = centroY;
        renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
        renderer.setSize(w, h, false);
        camera.fov = 2 * Math.atan(h / 2 / DISTANCIA) * 180 / Math.PI;
        camera.aspect = w / h;
        camera.setViewOffset(w, h, w / 2 - ox, h / 2 - oy, w, h);
        camera.updateProjectionMatrix();
      }
      grupo.matrix.fromArray(new DOMMatrix(transformacao).toFloat32Array()).premultiply(vira).multiply(vira);
      grupo.matrixWorldNeedsUpdate = true;
      renderer.render(cena, camera);
    },
    opacidade(v) { canvas.style.opacity = v; }
  };
}
