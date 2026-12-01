
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function House() {
  return (
    <group position={[0, 0, 0]}>
      {/* House body */}
      <mesh position={[0, 1, 0]} castShadow>
        <boxGeometry args={[3, 2, 2.5]} />
        <meshStandardMaterial color="#d9a16d" />
      </mesh>

      {/* Roof */}
      <mesh
        position={[0, 2.5, 0]}
        rotation={[0, Math.PI / 4, 0]}
        castShadow
      >
        <coneGeometry args={[2.1, 1.4, 4]} />
        <meshStandardMaterial color="#80452f" />
      </mesh>
    </group>
  );
}

function Tree({ position }: {
  position: [number, number, number]
}) {
  return (
    <group position={position}>
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.15, 0.2, 2]} />
        <meshStandardMaterial color="#765034" />
      </mesh>

      <mesh position={[0, 2.3, 0]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial color="#397b43" />
      </mesh>
    </group>
  );
}

export default function SceneViewport() {
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <Canvas
        shadows
        camera={{
          position: [9, 7, 9],
          fov: 50
        }}
      >
        <color attach="background" args={["#a9c8df"]} />

        <ambientLight intensity={0.7} />

        <directionalLight
          position={[8, 12, 5]}
          intensity={2}
          castShadow
        />

        {/* Ground */}
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.05, 0]}
          receiveShadow
        >
          <planeGeometry args={[30, 30]} />
          <meshStandardMaterial color="#77965c" />
        </mesh>

        <gridHelper args={[30, 30]} />

        <House />

        <Tree position={[4, 0, 2]} />
        <Tree position={[-4, 0, -2]} />
        <Tree position={[5, 0, -4]} />

        <OrbitControls makeDefault />
      </Canvas>
    </div>
  );
}
