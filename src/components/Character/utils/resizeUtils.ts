import * as THREE from "three";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";

/**
 * Zoom de la camera selon le format du canvas. Sur un ecran vertical
 * (telephone), le champ horizontal se resserre : on recule la camera pour
 * garder la tete et les epaules de l'avatar dans le cadre.
 */
export function getCameraZoom(width: number, height: number): number {
  const aspect = width / height;
  if (aspect >= 1) return 1.1;
  return Math.max(0.62, 1.1 * aspect * 1.05);
}

export default function handleResize(
  renderer: THREE.WebGLRenderer,
  camera: THREE.PerspectiveCamera,
  canvasDiv: React.RefObject<HTMLDivElement>,
  character: THREE.Object3D
) {
  if (!canvasDiv.current) return;
  let canvas3d = canvasDiv.current.getBoundingClientRect();
  const width = canvas3d.width;
  const height = canvas3d.height;
  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.zoom = getCameraZoom(width, height);
  camera.updateProjectionMatrix();
  const workTrigger = ScrollTrigger.getById("work");
  ScrollTrigger.getAll().forEach((trigger) => {
    if (trigger != workTrigger) {
      trigger.kill();
    }
  });
  setCharTimeline(character, camera);
  setAllTimeline();
}
