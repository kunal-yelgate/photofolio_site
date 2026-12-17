"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uMotionScale;
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 transformed = position;
    float phase = position.x * 0.52 + position.y * 0.24 - uTime * 0.62;
    float swell = sin(phase + sin(position.y * 0.36 - uTime * 0.16) * 1.2) * 1.3;
    float crossWave = sin(position.x * 0.55 - position.y * 0.48 + uTime * 0.46) * 0.34;
    float drift = cos(position.y * 0.44 + position.x * 0.18 - uTime * 0.31) * 0.3;
    transformed.z += (swell + crossWave + drift) * uMotionScale;
    transformed.y += sin(phase * 0.55 + position.y * 0.22 - uTime * 0.22) * 0.28 * uMotionScale;
    vElevation = transformed.z;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uOpacity;
  uniform float uContact;
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    float light = 0.35 + 0.65 * smoothstep(-0.72, 0.88, vElevation);
    vec3 copper = mix(vec3(0.25, 0.05, 0.018), vec3(0.88, 0.29, 0.095), light);
    float edgeFade = smoothstep(0.0, 0.11, vUv.y) * (1.0 - smoothstep(0.72, 1.0, vUv.y));
    float heroFade = smoothstep(0.18, 0.4, vUv.x) * (1.0 - smoothstep(0.9, 1.0, vUv.x) * 0.35);
    float contactFade = 1.0 - smoothstep(0.48, 0.67, vUv.x);
    float horizontalFade = mix(heroFade, contactFade, uContact);
    gl_FragColor = vec4(copper, uOpacity * edgeFade * horizontalFade);
  }
`;

type HeroMeshProps = { mobile: boolean; reducedMotion: boolean; variant: "hero" | "contact" };

export default function HeroMesh({ mobile, reducedMotion, variant }: HeroMeshProps) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMotionScale: { value: reducedMotion ? 0.55 : 1 },
    uOpacity: { value: variant === "contact" ? (mobile ? 0.2 : 0.24) : (mobile ? 0.56 : 0.7) },
    uContact: { value: variant === "contact" ? 1 : 0 },
  }), [mobile, reducedMotion, variant]);

  useFrame((_, delta) => {
    if (!material.current) return;
    const motionSpeed = reducedMotion ? 0.7 : 1;
    material.current.uniforms.uTime.value = (material.current.uniforms.uTime.value + delta * motionSpeed) % 1000;
  });

  const position: [number, number, number] = [
    variant === "contact" ? (mobile ? -0.7 : -3.8) : 3.8,
    -0.55,
    -1.6,
  ];

  return (
    <mesh rotation={[-0.48, 0.05, variant === "contact" ? 0.18 : -0.18]} position={position}>
      <planeGeometry args={[14, 9, mobile ? 38 : 82, mobile ? 24 : 50]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        side={THREE.DoubleSide}
        wireframe
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
