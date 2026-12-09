"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { feature, mesh } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { FeatureCollection, Geometry } from "geojson";
import worldData from "world-atlas/countries-110m.json";

interface HubPoint {
  id: string;
  label: string;
  city: string;
  lat: number;
  lon: number;
  primary?: boolean;
}

const HUBS: HubPoint[] = [
  { id: "pk", label: "Pakistan", city: "Islamabad & Lahore", lat: 31.5, lon: 74.3, primary: true },
  { id: "uk", label: "United Kingdom", city: "London", lat: 51.5, lon: -0.1, primary: true },
  { id: "us", label: "United States", city: "New York", lat: 40.7, lon: -74.0, primary: true },
  { id: "ae", label: "UAE", city: "Dubai", lat: 25.2, lon: 55.3 },
  { id: "sg", label: "Singapore", city: "Singapore", lat: 1.35, lon: 103.8 },
  { id: "ca", label: "Canada", city: "Toronto", lat: 43.65, lon: -79.38 },
];

const ARCS: [number, number][] = [
  [0, 1], // PK -> UK
  [1, 2], // UK -> US
  [0, 3], // PK -> UAE
  [0, 4], // PK -> SG
  [2, 5], // US -> CA
  [3, 1], // UAE -> UK
];

// ISO 3166-1 numeric codes for KMUI primary markets
const HIGHLIGHTED_COUNTRIES = new Set(["586", "826", "840"]);

function latLonToVector3(latDeg: number, lonDeg: number, radius: number): THREE.Vector3 {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return new THREE.Vector3(
    radius * Math.cos(lat) * Math.cos(lon),
    radius * Math.sin(lat),
    -radius * Math.cos(lat) * Math.sin(lon)
  );
}

function createEarthTextures(): {
  mapTexture: THREE.CanvasTexture;
  bumpTexture: THREE.CanvasTexture;
  specularTexture: THREE.CanvasTexture;
} {
  const width = 2048;
  const height = 1024;

  const mapCanvas = document.createElement("canvas");
  mapCanvas.width = width;
  mapCanvas.height = height;
  const ctx = mapCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext("2d")!;

  const specCanvas = document.createElement("canvas");
  specCanvas.width = width;
  specCanvas.height = height;
  const sCtx = specCanvas.getContext("2d")!;

  // 1. Clean Executive Royal Blue (#243f8a) Ocean Base
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, "#192e6b");
  oceanGrad.addColorStop(0.5, "#243f8a");
  oceanGrad.addColorStop(1, "#182b64");
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // Specular base: subtle satin sheen on oceans, matte land
  sCtx.fillStyle = "#5271bd";
  sCtx.fillRect(0, 0, width, height);

  // Bump base: oceans low
  bCtx.fillStyle = "#202020";
  bCtx.fillRect(0, 0, width, height);

  // Fine Latitude/Longitude Graticule over Ocean
  ctx.strokeStyle = "rgba(190, 212, 250, 0.14)";
  ctx.lineWidth = 1;
  for (let lon = -180; lon <= 180; lon += 15) {
    const x = ((lon + 180) / 360) * width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const y = ((90 - lat) / 180) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  const topo = worldData as unknown as Topology<{
    countries: GeometryCollection<{ name?: string }>;
    land: GeometryCollection;
  }>;

  const countriesGeo = feature(
    topo,
    topo.objects.countries
  ) as unknown as FeatureCollection<Geometry, { name?: string }>;
  const landGeo = feature(
    topo,
    topo.objects.land
  ) as unknown as FeatureCollection<Geometry>;
  const bordersGeo = mesh(
    topo,
    topo.objects.countries,
    (a, b) => a !== b
  );

  const project = (lon: number, lat: number): [number, number] => [
    ((lon + 180) / 360) * width,
    ((90 - lat) / 180) * height,
  ];

  const traceRing = (
    targetCtx: CanvasRenderingContext2D,
    ring: number[][],
    closePath = true
  ) => {
    if (ring.length === 0) return;
    let prevLon = ring[0][0];
    const [startX, startY] = project(ring[0][0], ring[0][1]);
    targetCtx.moveTo(startX, startY);

    for (let i = 1; i < ring.length; i++) {
      const [lon, lat] = ring[i];
      const [x, y] = project(lon, lat);
      if (Math.abs(lon - prevLon) > 180) {
        targetCtx.moveTo(x, y);
      } else {
        targetCtx.lineTo(x, y);
      }
      prevLon = lon;
    }
    if (closePath) targetCtx.closePath();
  };

  const traceGeometry = (
    targetCtx: CanvasRenderingContext2D,
    geom: Geometry,
    closePath = true
  ) => {
    if (geom.type === "Polygon") {
      geom.coordinates.forEach((ring) => traceRing(targetCtx, ring, closePath));
    } else if (geom.type === "MultiPolygon") {
      geom.coordinates.forEach((poly) =>
        poly.forEach((ring) => traceRing(targetCtx, ring, closePath))
      );
    } else if (geom.type === "MultiLineString") {
      geom.coordinates.forEach((line) => traceRing(targetCtx, line, false));
    } else if (geom.type === "LineString") {
      traceRing(targetCtx, geom.coordinates, false);
    }
  };

  // 2. Crisp Luminous Landmass Base (Bright Royal-Steel Blue for clear readability)
  ctx.save();
  ctx.beginPath();
  landGeo.features.forEach((f) => traceGeometry(ctx, f.geometry));
  ctx.shadowColor = "rgba(180, 206, 255, 0.35)";
  ctx.shadowBlur = 8;
  ctx.fillStyle = "#3c62c4";
  ctx.fill();
  ctx.restore();

  // 3. Countries Fill + Highlighted Core Markets (PK, UK, US)
  countriesGeo.features.forEach((feat) => {
    const id = String(feat.id ?? "");
    const isAntarctica = id === "010";
    const isHighlighted = HIGHLIGHTED_COUNTRIES.has(id);

    ctx.beginPath();
    traceGeometry(ctx, feat.geometry);

    if (isAntarctica) {
      ctx.fillStyle = "#2b4999";
    } else if (isHighlighted) {
      ctx.fillStyle = "#4d74d6";
    } else {
      ctx.fillStyle = "#3a60c2";
    }
    ctx.fill();

    if (isHighlighted) {
      ctx.save();
      ctx.fillStyle = "rgba(182, 93, 50, 0.42)";
      ctx.fill();
      ctx.strokeStyle = "#f2a783";
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    }

    // Bump & Specular masks
    bCtx.beginPath();
    traceGeometry(bCtx, feat.geometry);
    bCtx.fillStyle = isHighlighted ? "#efefef" : "#c4c4c4";
    bCtx.fill();

    sCtx.beginPath();
    traceGeometry(sCtx, feat.geometry);
    sCtx.fillStyle = "#182447";
    sCtx.fill();
  });

  // 4. Clean Country Borders
  ctx.beginPath();
  traceGeometry(ctx, bordersGeo, false);
  ctx.strokeStyle = "rgba(216, 230, 255, 0.36)";
  ctx.lineWidth = 0.85;
  ctx.stroke();

  // 5. Crisp Bright Coastlines
  ctx.beginPath();
  landGeo.features.forEach((f) => traceGeometry(ctx, f.geometry));
  ctx.strokeStyle = "#d5e5ff";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const mapTexture = new THREE.CanvasTexture(mapCanvas);
  mapTexture.colorSpace = THREE.SRGBColorSpace;
  mapTexture.anisotropy = 8;

  const bumpTexture = new THREE.CanvasTexture(bumpCanvas);
  const specularTexture = new THREE.CanvasTexture(specCanvas);

  return { mapTexture, bumpTexture, specularTexture };
}

export function InteractiveGlobe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredHub, setHoveredHub] = useState<HubPoint | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const hoverRef = useRef<{ x: number; y: number; inside: boolean }>({
    x: 0,
    y: 0,
    inside: false,
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    // Closer camera so the globe fills cleanly inside its container without outer halo padding
    camera.position.set(0, 0.08, 3.38);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Clean Balanced Lighting matched to Royal Blue (#243f8a)
    const ambientLight = new THREE.AmbientLight(0xdce8ff, 1.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.65);
    keyLight.position.set(-4.2, 2.6, 4.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x8da5d6, 0.9);
    fillLight.position.set(3.5, -1.5, 2.5);
    scene.add(fillLight);

    // Globe Group
    const globeGroup = new THREE.Group();
    globeGroup.rotation.x = 0.32;
    globeGroup.rotation.y = 1.95;
    scene.add(globeGroup);

    const RADIUS = 1;
    const { mapTexture, bumpTexture, specularTexture } = createEarthTextures();

    const earthGeo = new THREE.SphereGeometry(RADIUS, 72, 72);
    const earthMat = new THREE.MeshPhongMaterial({
      map: mapTexture,
      bumpMap: bumpTexture,
      bumpScale: 0.014,
      specularMap: specularTexture,
      specular: new THREE.Color(0x8da5d6),
      shininess: 20,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    globeGroup.add(earthMesh);

    // 3D Elevated Trade Arcs & Traveling Pulses in Gold Rust (#b65d32)
    const arcPulses: {
      curve: THREE.CatmullRomCurve3;
      mesh: THREE.Mesh;
      offset: number;
    }[] = [];

    const arcMaterial = new THREE.MeshBasicMaterial({
      color: 0xe3936b,
      transparent: true,
      opacity: 0.78,
    });
    const pulseGeo = new THREE.SphereGeometry(0.015, 12, 12);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0xffe4d1 });

    ARCS.forEach(([iA, iB], idx) => {
      const start = latLonToVector3(HUBS[iA].lat, HUBS[iA].lon, RADIUS * 1.004);
      const end = latLonToVector3(HUBS[iB].lat, HUBS[iB].lon, RADIUS * 1.004);
      const dist = start.distanceTo(end);
      const mid1 = start
        .clone()
        .lerp(end, 0.33)
        .normalize()
        .multiplyScalar(RADIUS * (1.03 + dist * 0.13));
      const mid2 = start
        .clone()
        .lerp(end, 0.67)
        .normalize()
        .multiplyScalar(RADIUS * (1.03 + dist * 0.13));

      const curve = new THREE.CatmullRomCurve3([start, mid1, mid2, end]);
      const tubeGeo = new THREE.TubeGeometry(curve, 44, 0.0038, 6, false);
      globeGroup.add(new THREE.Mesh(tubeGeo, arcMaterial));

      const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
      globeGroup.add(pulseMesh);
      arcPulses.push({ curve, mesh: pulseMesh, offset: idx * 0.19 });
    });

    // Hub Beacons & Subtle Pulsing Rings
    const hubObjects: {
      hub: HubPoint;
      position: THREE.Vector3;
      ring: THREE.Mesh;
    }[] = [];

    const pinGeo = new THREE.SphereGeometry(0.016, 14, 14);
    const pinPrimaryMat = new THREE.MeshBasicMaterial({ color: 0xffb38a });
    const pinSecondaryMat = new THREE.MeshBasicMaterial({ color: 0xdce8ff });
    const ringGeo = new THREE.RingGeometry(0.022, 0.032, 24);

    HUBS.forEach((hub) => {
      const pos = latLonToVector3(hub.lat, hub.lon, RADIUS * 1.007);
      const pin = new THREE.Mesh(
        pinGeo,
        hub.primary ? pinPrimaryMat : pinSecondaryMat
      );
      pin.position.copy(pos);
      globeGroup.add(pin);

      const ringMat = new THREE.MeshBasicMaterial({
        color: hub.primary ? 0xb65d32 : 0x8da5d6,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(pos.clone().multiplyScalar(1.003));
      ring.lookAt(pos.clone().multiplyScalar(2));
      globeGroup.add(ring);

      hubObjects.push({ hub, position: pos, ring });
    });

    // Drag & Hover Interaction
    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0.0018;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      setIsDragging(true);
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      hoverRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        inside: true,
      };

      if (!dragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;

      velY = dx * 0.005;
      velX = dy * 0.004;
      globeGroup.rotation.y += velY;
      globeGroup.rotation.x = Math.max(
        -0.75,
        Math.min(0.85, globeGroup.rotation.x + velX)
      );
    };

    const onPointerUp = (e: PointerEvent) => {
      dragging = false;
      setIsDragging(false);
      if (renderer.domElement.hasPointerCapture(e.pointerId)) {
        renderer.domElement.releasePointerCapture(e.pointerId);
      }
    };

    const onPointerLeave = () => {
      dragging = false;
      hoverRef.current.inside = false;
      setIsDragging(false);
      setHoveredHub(null);
    };

    const el = renderer.domElement;
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("pointercancel", onPointerUp);
    el.addEventListener("pointerleave", onPointerLeave);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let frameId = 0;
    const clock = new THREE.Clock();
    const worldPos = new THREE.Vector3();
    const worldNormal = new THREE.Vector3();
    const camDir = new THREE.Vector3();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      if (!dragging && !prefersReducedMotion) {
        globeGroup.rotation.y += velY;
        globeGroup.rotation.x = Math.max(
          -0.75,
          Math.min(0.85, globeGroup.rotation.x + velX)
        );
        velY += (0.0017 - velY) * 0.03;
        velX *= 0.92;
        globeGroup.rotation.x += (0.32 - globeGroup.rotation.x) * 0.01;
      }

      arcPulses.forEach((p) => {
        const t = (elapsed * 0.24 + p.offset) % 1;
        p.mesh.position.copy(p.curve.getPointAt(t));
      });

      let closestHub: HubPoint | null = null;
      let closestDist = 28;
      const cw = container.clientWidth;
      const ch = container.clientHeight;

      hubObjects.forEach((item, idx) => {
        const s = 1 + ((elapsed * 0.9 + idx * 0.25) % 1) * 1.45;
        item.ring.scale.set(s, s, 1);
        const mat = item.ring.material as THREE.MeshBasicMaterial;
        mat.opacity = (1 - ((elapsed * 0.9 + idx * 0.25) % 1)) * 0.75;

        if (hoverRef.current.inside) {
          worldPos.copy(item.position).applyMatrix4(globeGroup.matrixWorld);
          worldNormal.copy(worldPos).normalize();
          camDir.copy(camera.position).sub(worldPos).normalize();
          if (worldNormal.dot(camDir) > 0.15) {
            const projected = worldPos.clone().project(camera);
            const sx = (projected.x * 0.5 + 0.5) * cw;
            const sy = (-projected.y * 0.5 + 0.5) * ch;
            const d = Math.hypot(
              hoverRef.current.x - sx,
              hoverRef.current.y - sy
            );
            if (d < closestDist) {
              closestDist = d;
              closestHub = item.hub;
            }
          }
        }
      });

      setHoveredHub((prev) =>
        prev?.id === closestHub?.id ? prev : closestHub
      );

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("pointercancel", onPointerUp);
      el.removeEventListener("pointerleave", onPointerLeave);
      if (frameId) window.cancelAnimationFrame(frameId);
      mapTexture.dispose();
      bumpTexture.dispose();
      specularTexture.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      renderer.dispose();
      if (el.parentNode === container) {
        container.removeChild(el);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D Global Opportunity Globe — drag to rotate"
      className={`relative w-full h-full touch-none select-none ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {hoveredHub && (
        <div className="pointer-events-none absolute top-[18%] left-[12%] px-3.5 py-2 rounded-xl bg-[#16285a]/92 border border-[#b65d32]/65 backdrop-blur-md shadow-xl transition-opacity duration-150">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#b65d32]" />
            <span className="text-[12px] font-semibold text-white">
              {hoveredHub.label}
            </span>
          </div>
          <p className="text-[11px] text-[#dce8ff] pl-4">{hoveredHub.city}</p>
        </div>
      )}
    </div>
  );
}
