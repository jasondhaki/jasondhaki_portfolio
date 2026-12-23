"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * A 4-axis arm (waist, shoulder, elbow, wrist) that solves its own joint angles.
 * With no pointer activity it moves a cube back and forth; when the visitor
 * points somewhere, it reaches for that spot, and a click works the gripper.
 */
const SHOULDER_Y = 0.75;
const UPPER = 1.5;
const FORE = 1.3;
const HAND = 0.62;
const CUBE = 0.26;
const SPOTS = [new THREE.Vector3(-1.3, CUBE / 2, 1.2), new THREE.Vector3(1.65, CUBE / 2, 1.0)];
const IDLE_AFTER_MS = 3500;

type Joints = { waist: number; shoulder: number; elbow: number; wrist: number };

/** Two-link inverse kinematics. Out-of-reach targets give a full stretch towards them. */
function solve(target: THREE.Vector3): Joints {
  const waist = Math.atan2(-target.z, target.x);
  // Near the floor the hand points straight down; higher up it levels out.
  const pitch = THREE.MathUtils.lerp(-Math.PI / 2, 0.1, THREE.MathUtils.smoothstep(target.y, 0.5, 2.6));
  const x = Math.hypot(target.x, target.z) - HAND * Math.cos(pitch);
  const y = target.y - HAND * Math.sin(pitch) - SHOULDER_Y;
  const d = THREE.MathUtils.clamp(Math.hypot(x, y), 0.75, UPPER + FORE - 0.01);
  const lift = Math.acos((d * d + UPPER * UPPER - FORE * FORE) / (2 * UPPER * d));
  const shoulder = Math.atan2(y, x) + lift;
  const elbow = -Math.acos(THREE.MathUtils.clamp((d * d - UPPER * UPPER - FORE * FORE) / (2 * UPPER * FORE), -1, 1));
  return { waist, shoulder, elbow, wrist: pitch - shoulder - elbow };
}

const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const drum = (r: number, h: number) => new THREE.CylinderGeometry(r, r, h, 28);

/** A solid with its edges drawn on, like a workshop drawing. */
function Part({
  geometry,
  lime = false,
  ...props
}: { geometry: THREE.BufferGeometry; lime?: boolean } & Omit<React.ComponentProps<"group">, "children">) {
  const edges = useMemo(() => new THREE.EdgesGeometry(geometry, 30), [geometry]);
  return (
    <group {...props}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color={lime ? "#6f9a1f" : "#3d419f"}
          roughness={0.75}
          polygonOffset
          polygonOffsetFactor={1}
        />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={lime ? "#d4ff85" : "#a7aaff"} />
      </lineSegments>
    </group>
  );
}

function Arm({ still }: { still: boolean }) {
  const { camera, gl } = useThree();
  const waist = useRef<THREE.Group>(null);
  const shoulder = useRef<THREE.Group>(null);
  const elbow = useRef<THREE.Group>(null);
  const wrist = useRef<THREE.Group>(null);
  const fingerA = useRef<THREE.Group>(null);
  const fingerB = useRef<THREE.Group>(null);
  const cube = useRef<THREE.Group>(null);

  const parts = useMemo(
    () => ({
      foot: drum(0.72, 0.14),
      turret: drum(0.46, 0.4),
      cheek: box(0.42, 0.5, 0.1),
      joint: drum(0.23, 0.46).rotateX(Math.PI / 2),
      smallJoint: drum(0.17, 0.4).rotateX(Math.PI / 2),
      upper: box(UPPER, 0.26, 0.24),
      fore: box(FORE, 0.2, 0.2),
      palm: box(0.24, 0.16, 0.42),
      finger: box(0.34, 0.12, 0.06),
      cube: box(CUBE, CUBE, CUBE),
    }),
    [],
  );

  const sim = useRef({
    pos: new THREE.Vector3(1.5, 1.7, 1.1),
    goal: new THREE.Vector3(1.5, 1.7, 1.1),
    cube: SPOTS[1].clone(),
    grip: 0,
    closed: false,
    held: false,
    step: 0,
    stepTime: 0,
    lastPointer: -Infinity,
  });

  useEffect(() => {
    if (still) return;
    const ray = new THREE.Raycaster();
    const wall = new THREE.Plane(new THREE.Vector3(0, 0, 1), -1);
    const ndc = new THREE.Vector2();
    const hit = new THREE.Vector3();

    const aim = (e: PointerEvent) => {
      const rect = gl.domElement.getBoundingClientRect();
      if (e.clientY > rect.bottom || rect.bottom < 0) return false;
      ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, 1 - ((e.clientY - rect.top) / rect.height) * 2);
      ray.setFromCamera(ndc, camera);
      if (!ray.ray.intersectPlane(wall, hit)) return false;
      const s = sim.current;
      s.goal.set(THREE.MathUtils.clamp(hit.x, -3, 3), THREE.MathUtils.clamp(hit.y, CUBE / 2, 3.6), 1);
      s.lastPointer = performance.now();
      return true;
    };
    const onDown = (e: PointerEvent) => {
      // Links and buttons over the scene keep their own job.
      if (e.target instanceof Element && e.target.closest("a, button")) return;
      if (aim(e)) sim.current.closed = !sim.current.closed;
    };
    window.addEventListener("pointermove", aim, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => {
      window.removeEventListener("pointermove", aim);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [camera, gl, still]);

  useFrame((_, rawDt) => {
    const s = sim.current;
    const dt = Math.min(rawDt, 0.05);

    if (!still && performance.now() - s.lastPointer > IDLE_AFTER_MS) {
      // Pick up the cube, carry it to the far spot, let go, repeat.
      const drop = s.cube.x > 0 ? SPOTS[0] : SPOTS[1];
      if (s.step === 0 && s.held) s.step = 3;
      const spot = s.step < 3 ? s.cube : s.step === 3 ? drop : s.goal;
      const height = s.step === 0 || s.step === 3 ? 1.5 : s.step === 5 ? 1.5 : CUBE / 2;
      if (s.stepTime === 0) s.goal.set(spot.x, height, spot.z);
      s.closed = s.step >= 2 && s.step <= 4 && !(s.step === 4 && s.stepTime > 1.1);
      s.stepTime += dt;
      const wait = [1.5, 1.1, 0.6, 1.9, 1.6, 0.8][s.step];
      if (s.stepTime > wait) {
        s.step = (s.step + 1) % 6;
        s.stepTime = 0;
      }
    } else {
      s.step = 0;
      s.stepTime = 0;
    }

    s.pos.lerp(s.goal, 1 - Math.exp(-dt * 4.5));
    s.grip = THREE.MathUtils.damp(s.grip, s.closed ? 1 : 0, 12, dt);

    // The cube is held when the fingers close around it, and falls when they open.
    if (!s.closed) s.held = false;
    else if (!s.held && s.grip > 0.5 && s.grip < 0.95 && s.pos.distanceTo(s.cube) < 0.4) s.held = true;

    const j = solve(s.pos);
    if (waist.current) waist.current.rotation.y = j.waist;
    if (shoulder.current) shoulder.current.rotation.z = j.shoulder;
    if (elbow.current) elbow.current.rotation.z = j.elbow;
    if (wrist.current) wrist.current.rotation.z = j.wrist;
    const gap = THREE.MathUtils.lerp(0.25, s.held ? CUBE / 2 + 0.03 : 0.05, s.grip);
    if (fingerA.current) fingerA.current.position.z = gap;
    if (fingerB.current) fingerB.current.position.z = -gap;

    if (cube.current && wrist.current) {
      if (s.held) {
        wrist.current.updateWorldMatrix(true, false);
        s.cube.set(HAND, 0, 0).applyMatrix4(wrist.current.matrixWorld);
        wrist.current.getWorldQuaternion(cube.current.quaternion);
      } else {
        s.cube.y = Math.max(CUBE / 2, s.cube.y - dt * 5);
        if (s.cube.y <= CUBE / 2) cube.current.quaternion.identity();
      }
      cube.current.position.copy(s.cube);
    }
  });

  return (
    <>
      <Part geometry={parts.foot} position-y={0.07} />
      <group ref={waist}>
        <Part geometry={parts.turret} position-y={0.34} />
        <Part geometry={parts.cheek} position={[0, SHOULDER_Y, 0.21]} />
        <Part geometry={parts.cheek} position={[0, SHOULDER_Y, -0.21]} />
        <group ref={shoulder} position-y={SHOULDER_Y}>
          <Part geometry={parts.joint} />
          <Part geometry={parts.upper} position-x={UPPER / 2} />
          <group ref={elbow} position-x={UPPER}>
            <Part geometry={parts.joint} />
            <Part geometry={parts.fore} position-x={FORE / 2} />
            <group ref={wrist} position-x={FORE}>
              <Part geometry={parts.smallJoint} />
              <Part geometry={parts.palm} position-x={0.26} lime />
              <group ref={fingerA}>
                <Part geometry={parts.finger} position-x={0.55} lime />
              </group>
              <group ref={fingerB}>
                <Part geometry={parts.finger} position-x={0.55} lime />
              </group>
            </group>
          </group>
        </group>
      </group>
      <group ref={cube}>
        <Part geometry={parts.cube} lime />
      </group>
    </>
  );
}

/** Keeps the whole reach of the arm in frame at any canvas shape. */
function Frame() {
  const { camera, size, invalidate } = useThree();
  const distance = Math.max(8.2, (9.6 * size.height) / size.width);
  useEffect(() => {
    camera.position.set(0, 1.5 + distance * 0.24, distance);
    camera.lookAt(0, 1.45, 0);
    invalidate(); // the still version only draws when asked
  }, [camera, distance, invalidate]);
  // Fog starts behind the arm, so it fades the floor and nothing else.
  return <fog attach="fog" args={["#12142b", distance + 1.5, distance + 9]} />;
}

export default function RobotArm({ still }: { still: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="h-full">
      <Canvas
        camera={{ fov: 30, position: [0, 3.5, 8.2] }}
        dpr={[1, 1.75]}
        frameloop={still ? "demand" : visible ? "always" : "never"}
        style={{ touchAction: "pan-y" }}
      >
        <Frame />
        <ambientLight intensity={1.1} />
        <directionalLight position={[3, 6, 5]} intensity={2.2} />
        <gridHelper args={[24, 40, "#383e78", "#262b58"]} />
        <Arm still={still} />
      </Canvas>
    </div>
  );
}
