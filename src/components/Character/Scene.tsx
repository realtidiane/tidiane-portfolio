import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingProvider";
import handleResize, { getCameraZoom } from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../Loading";
import AvatarFallback from "./AvatarFallback";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef(new THREE.Scene());
  const { setLoading, avatarFailed, setAvatarFailed } = useLoading();

  const [, setChar] = useState<THREE.Object3D | null>(null);
  useEffect(() => {
    if (canvasDiv.current) {
      let rect = canvasDiv.current.getBoundingClientRect();
      let container = { width: rect.width, height: rect.height };
      const aspect = container.width / container.height;
      const scene = sceneRef.current;

      // Sur telephone : resolution plafonnee et pas d'antialiasing, pour
      // garder la scene fluide sans chauffer l'appareil.
      const isSmallScreen = window.innerWidth <= 1024;
      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: !isSmallScreen && window.devicePixelRatio < 2,
          powerPreference: isSmallScreen ? "default" : "high-performance",
        });
      } catch (error) {
        // WebGL present mais inutilisable : image fixe de l'avatar.
        console.error("WebGL indisponible :", error);
        setAvatarFailed(true);
        return;
      }
      renderer.setSize(container.width, container.height);
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, isSmallScreen ? 1.25 : 2)
      );
      const onContextLost = (event: Event) => {
        event.preventDefault();
        cancelAnimationFrame(frameId);
        setAvatarFailed(true);
      };
      renderer.domElement.addEventListener("webglcontextlost", onContextLost);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1;
      canvasDiv.current.appendChild(renderer.domElement);

      const camera = new THREE.PerspectiveCamera(14.5, aspect, 0.1, 1000);
      camera.position.z = 10;
      camera.position.set(0, 13.1, 24.7);
      camera.zoom = getCameraZoom(container.width, container.height);
      camera.updateProjectionMatrix();

      let headBone: THREE.Object3D | null = null;
      let screenLight: any | null = null;
      let mixer: THREE.AnimationMixer;

      const clock = new THREE.Clock();

      const light = setLighting(scene);
      let progress = setProgress((value) => setLoading(value));
      const { loadCharacter } = setCharacter(renderer, scene, camera);

      const onResize = () => {
        if (character3d) handleResize(renderer, camera, canvasDiv, character3d);
      };
      let character3d: THREE.Object3D | null = null;
      let frameId = 0;

      loadCharacter(light.envReady).then((gltf) => {
        if (gltf) {
          const animations = setAnimations(gltf);
          hoverDivRef.current && animations.hover(gltf, hoverDivRef.current);
          mixer = animations.mixer;
          let character = gltf.scene;
          setChar(character);
          scene.add(character);
          headBone = character.getObjectByName("spine006") || null;
          screenLight = character.getObjectByName("screenlight") || null;
          progress.loaded().then(() => {
            setTimeout(() => {
              light.turnOnLights();
              animations.startIntro();
            }, 2500);
          });
          character3d = character;
          window.addEventListener("resize", onResize);
        }
      }).catch((error) => {
        // Modele introuvable ou dechiffrement impossible : on n'attend pas,
        // l'ecran de chargement se termine et l'image fixe prend le relais.
        console.error("Chargement de l'avatar impossible :", error);
        progress.clear();
        cancelAnimationFrame(frameId);
        setAvatarFailed(true);
      });

      let mouse = { x: 0, y: 0 },
        interpolation = { x: 0.1, y: 0.2 };

      const onMouseMove = (event: MouseEvent) => {
        handleMouseMove(event, (x, y) => (mouse = { x, y }));
      };
      let debounce: number | undefined;
      const onTouchStart = (event: TouchEvent) => {
        const element = event.target as HTMLElement;
        debounce = setTimeout(() => {
          element?.addEventListener("touchmove", (e: TouchEvent) =>
            handleTouchMove(e, (x, y) => (mouse = { x, y }))
          );
        }, 200);
      };

      const onTouchEnd = () => {
        handleTouchEnd((x, y, interpolationX, interpolationY) => {
          mouse = { x, y };
          interpolation = { x: interpolationX, y: interpolationY };
        });
      };

      document.addEventListener("mousemove", onMouseMove);
      const landingDiv = document.getElementById("landingDiv");
      if (landingDiv) {
        landingDiv.addEventListener("touchstart", onTouchStart);
        landingDiv.addEventListener("touchend", onTouchEnd);
      }
      // On ne dessine que lorsque l'avatar est a l'ecran et l'onglet actif :
      // sur telephone, la scene ne consomme plus rien une fois depassee.
      let onScreen = true;
      const visibilityObserver = new IntersectionObserver(
        ([entry]) => {
          onScreen = entry.isIntersecting;
        },
        { threshold: 0 }
      );
      visibilityObserver.observe(canvasDiv.current);

      // Sur petit ecran, 30 images/s suffisent pour l'animation de repos et
      // menagent la batterie. Pendant l'ecran de chargement, qui couvre la
      // scene, on ne dessine pas du tout.
      const minFrameMs = isSmallScreen ? 1000 / 30 : 0;
      let lastFrame = 0;
      let warmedUp = false;

      const animate = (now: number = performance.now()) => {
        frameId = requestAnimationFrame(animate);
        const hiddenByLoader =
          warmedUp && document.body.classList.contains("is-loading");
        if (!onScreen || document.hidden || hiddenByLoader) {
          clock.getDelta();
          return;
        }
        if (minFrameMs && now - lastFrame < minFrameMs - 1) return;
        lastFrame = now;
        if (character3d) warmedUp = true;
        if (headBone) {
          handleHeadRotation(
            headBone,
            mouse.x,
            mouse.y,
            interpolation.x,
            interpolation.y,
            THREE.MathUtils.lerp
          );
          light.setPointLight(screenLight);
        }
        const delta = clock.getDelta();
        if (mixer) {
          mixer.update(delta);
        }
        renderer.render(scene, camera);
      };
      animate();
      return () => {
        clearTimeout(debounce);
        cancelAnimationFrame(frameId);
        visibilityObserver.disconnect();
        scene.clear();
        renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
        renderer.dispose();
        window.removeEventListener("resize", onResize);
        if (canvasDiv.current) {
          canvasDiv.current.removeChild(renderer.domElement);
        }
        if (landingDiv) {
          document.removeEventListener("mousemove", onMouseMove);
          landingDiv.removeEventListener("touchstart", onTouchStart);
          landingDiv.removeEventListener("touchend", onTouchEnd);
        }
      };
    }
  }, []);

  if (avatarFailed) return <AvatarFallback />;

  return (
    <>
      <div className="character-container">
        <div className="character-model" ref={canvasDiv}>
          <div className="character-rim"></div>
          <div className="character-hover" ref={hoverDivRef}></div>
        </div>
      </div>
    </>
  );
};

export default Scene;

