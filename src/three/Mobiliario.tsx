import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Mesh, Object3D } from "three";

export function Mobiliario({ arquivo, portasAutomaticas = false }: { arquivo: string; portasAutomaticas?: boolean }) {
  const { scene } = useGLTF(`/estudos/${arquivo}.glb`, false);
  const modelo = useMemo(() => {
    const copia = scene.clone(true);
    copia.traverse((objeto) => {
      if (objeto instanceof Mesh) {
        objeto.castShadow = objeto.material.name !== "Vidro";
        objeto.receiveShadow = true;
      }
    });
    return copia;
  }, [scene]);
  return (
    <group name="mobiliario">
      <primitive object={modelo} />
      {portasAutomaticas ? <PortasAutomaticas modelo={modelo} /> : null}
    </group>
  );
}

function PortasAutomaticas({ modelo }: { modelo: Object3D }) {
  const portas = useMemo(() => [modelo.getObjectByName("Porta_E"), modelo.getObjectByName("Porta_D")], [modelo]);
  useFrame(({ camera, invalidate }, delta) => {
    const abrir = camera.position.y < 3 && Math.abs(camera.position.x - 5) < 2.6 && Math.abs(camera.position.z - 14.9) < 3.9;
    portas.forEach((porta, i) => {
      if (!porta) return;
      const destino = abrir ? (i === 0 ? -1.1 : 1.1) : 0;
      if (Math.abs(porta.position.x - destino) < .001) return;
      porta.position.x += (destino - porta.position.x) * (1 - Math.exp(-Math.min(delta, .1) * 8));
      invalidate();
    });
  });
  return null;
}
