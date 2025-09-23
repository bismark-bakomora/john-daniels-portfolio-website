import React from 'react';
import { canvas } from '@react-three/fiber';
import { OrbitControls, Stars} from '@react-three/drei';
import * as THREE from 'three';

function Earth() {
    return (
        <mesh rotation={[0, 0, 0]}>
            <sphereGeometry args={[2, 64, 64]} />
            <meshStandardMaterial
                map={new THREE.TextureLoader().load('/earth-texture.jpg')}
            />
        </mesh>
    )
}

const EarthHero = () => {
    return (
        <div className="h-screen w-full">
            <Canvas camera={{ position: [0, 0, 8] }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />
                <Stars radius={100} depth={50} count={5000} factor={4} fade />
                <Earth />
                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
            </Canvas>
            <div className="absolute top-0 left-0 w-full flex flex-col items-center justify-center text-white z-10">
                <h1 className="text-5xl font-bold">Welcome to My Portfolio</h1>
                <p className="mt-4 text-lg">Exploring Innovation & Creativity</p>
            </div>
        </div>
    )
}


export default EartHero;