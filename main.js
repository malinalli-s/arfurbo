// Three.js = dibujar objetos 3D
import * as THREE from "three";

// MindARThree = cámara + reconocimiento de imagen + escena 3D lista
import { MindARThree } from "mindar-image-three";

const startButton = document.getElementById("startButton");

startButton.addEventListener("click", async () => {
  // Ocultamos el botón porque ya iniciaremos la experiencia
  startButton.style.display = "none";

  try {
    // 1) Crear MindAR
    // container: dónde se “pega” la experiencia (la pantalla completa)
    // imageTargetSrc: el archivo .mind con tus targets
    const mindarThree = new MindARThree({
      container: document.body,
      imageTargetSrc: "furby.mind",
    });

    // 2) Extraer los elementos principales ya listos
    // renderer: dibuja en pantalla
    // scene: el “mundo” 3D
    // camera: cámara virtual alineada a la cámara real
    const { renderer, scene, camera } = mindarThree;

    // 3) Crear un objeto de prueba (un plano)
    // Esto es solo para comprobar que el target se detecta.
    //const geometry = new THREE.PlaneGeometry(1, 1);
    //const material = new THREE.MeshBasicMaterial({
    //color: 0x00ffff,
    //transparent: true,
    //opacity: 0.5,
    //});


   // --- VIDEO como textura (recomendado) ---
const video = document.createElement("video");
video.src = "video/furbyvideo1.mp4";
video.crossOrigin = "anonymous";
video.loop = true;
video.muted = true;        // importante para autoplay
video.playsInline = true;  // importante en iOS
video.autoplay = true;

// La textura de video
const videoTexture = new THREE.VideoTexture(video);
videoTexture.colorSpace = THREE.SRGBColorSpace;

// Plano
const geometry = new THREE.PlaneGeometry(1, 1);
const material = new THREE.MeshBasicMaterial({
  map: videoTexture,
  transparent: true,
});


    const plane = new THREE.Mesh(geometry, material);


    // 4) Crear un ANCLA (anchor)
    // addAnchor(0) = se pega al primer target del archivo .mind
    // Si tu .mind tiene varios targets, sería 0, 1, 2, etc.
    const anchor = mindarThree.addAnchor(0);
//Y ahora lo más importante: reproducir el video cuando el target se detecta.
// Cuando detecta el target: play
anchor.onTargetFound = () => {
  video.play();
};

// Cuando pierde el target: pause (opcional)
anchor.onTargetLost = () => {
  video.pause();
};


    // 5) Agregar el objeto al anchor
    // Todo lo que agregues aquí aparecerá sobre el target cuando se detecte.
    anchor.group.add(plane);

    // 6) Iniciar AR (cámara + detección)
    await mindarThree.start();

    // 7) Loop de render (actualiza la pantalla muchas veces por segundo)
    renderer.setAnimationLoop(() => {
      renderer.render(scene, camera);
    });

    // 8) Limpieza recomendada al salir
    window.addEventListener("beforeunload", () => {
      mindarThree.stop();
      renderer.setAnimationLoop(null);
    });

  } catch (error) {
    console.error("Error iniciando MindAR:", error);
    alert("No se pudo iniciar AR. Revisa permisos de cámara y que targets.mind cargue bien.");
  }
});
