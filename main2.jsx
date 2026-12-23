import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

import model1 from "../assets/images/model1.glb";
import model3 from "../assets/images/model3.glb";
import model4 from "../assets/images/model4.glb";
import model5 from "../assets/images/model5.glb";
import model8 from "../assets/images/model8.glb";

const MODEL_URLS = [model1, model3, model4, model5, model8];

const MODEL_NAMES = [
  "DIGITAL TWIN MODEL 01",
  "DIGITAL TWIN MODEL 02",
  "DIGITAL TWIN MODEL 03",
  "DIGITAL TWIN MODEL 04",
  "DIGITAL TWIN MODEL 05",
];

const ENVIRONMENTS = [
  ["forest", "Nature View"],
  ["studio", "Studio View"],
  ["sunset", "Warm View"],
  ["dark", "Night View"],
];

export default function Main2() {
  const containerRef = useRef(null);
  const sectionRef = useRef(null);

  const [modelStatus, setModelStatus] = useState("LOADING DIGITAL TWIN MODEL");
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [loadError, setLoadError] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [gridVisible, setGridVisible] = useState(true);
  const [wireframeEnabled, setWireframeEnabled] = useState(false);
  const [pointCloudEnabled, setPointCloudEnabled] = useState(false);
  const [activeEnvironment, setActiveEnvironment] = useState("forest");
  const [fullscreen, setFullscreen] = useState(false);
  const [activeModel, setActiveModel] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const section = sectionRef.current;

    if (!container || !section) return;

    let digitalTwin = null;
    let animationFrame = null;
    let switchTimer = null;
    let disposed = false;
    let loadRequestId = 0;
    let currentModelIndex = 0;
    let currentModelCenterY = 1;
    let wireframe = false;
    let pointCloud = false;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#eaf2e9");

    const camera = new THREE.PerspectiveCamera(
      38,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      1000
    );

    camera.position.set(15, 11, 17);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x8b9aaa, 2.3);
    scene.add(hemisphereLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 3.2);
    mainLight.position.set(7, 12, 8);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.set(2048, 2048);
    mainLight.shadow.camera.left = -20;
    mainLight.shadow.camera.right = 20;
    mainLight.shadow.camera.top = 20;
    mainLight.shadow.camera.bottom = -20;
    scene.add(mainLight);

    const fillLight = new THREE.DirectionalLight(0xc7e3ff, 1.4);
    fillLight.position.set(-8, 5, -6);
    scene.add(fillLight);

    const warmLight = new THREE.DirectionalLight(0xffc49c, 0.45);
    warmLight.position.set(3, 5, -8);
    scene.add(warmLight);

    const floorMaterial = new THREE.MeshStandardMaterial({
      color: "#e8eee8",
      roughness: 0.95,
    });

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(300, 300),
      floorMaterial
    );

    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.04;
    floor.receiveShadow = true;
    scene.add(floor);

    const grid = new THREE.GridHelper(40, 40, 0x91abc0, 0xc5d4e0);
    grid.position.y = -0.025;
    grid.material.transparent = true;
    grid.material.opacity = 0.25;
    scene.add(grid);

    const controls = new OrbitControls(camera, renderer.domElement);
    const isMobile = window.matchMedia("(max-width: 700px)").matches;

    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.enableZoom = false;
    controls.enableRotate = !isMobile;
    controls.enablePan = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.55;
    controls.maxPolarAngle = Math.PI / 2.02;
    controls.target.set(0, 1, 0);
    controls.update();

    renderer.domElement.style.touchAction = "pan-y";

    const loader = new GLTFLoader();

    const environments = {
      forest: {
        background: "#eaf2e9",
        floor: "#e8eee8",
        hemisphere: 2.3,
        main: 3.2,
        fill: 1.4,
        warm: 0.45,
        grid: true,
        text: "#172b43",
        muted: "#64788d",
        accent: "#438ac5",
        button: "#438ac5",
        buttonHover: "#172b43",
        panel: "rgba(255,255,255,.58)",
        panelBorder: "rgba(255,255,255,.55)",
        controlText: "#172b43",
        controlBg: "rgba(255,255,255,.40)",
        controlBorder: "rgba(255,255,255,.70)",
        statusText: "#536c83",
      },
      studio: {
        background: "#eaf2fb",
        floor: "#edf3f9",
        hemisphere: 2.7,
        main: 3.4,
        fill: 1.9,
        warm: 0.2,
        grid: false,
        text: "#15365b",
        muted: "#536e8b",
        accent: "#1769c2",
        button: "#1769c2",
        buttonHover: "#103b70",
        panel: "rgba(255,255,255,.70)",
        panelBorder: "rgba(255,255,255,.75)",
        controlText: "#15365b",
        controlBg: "rgba(255,255,255,.62)",
        controlBorder: "rgba(255,255,255,.85)",
        statusText: "#425f7c",
      },
      sunset: {
        background: "#f2d9c7",
        floor: "#ead1bf",
        hemisphere: 1.9,
        main: 2.6,
        fill: 0.9,
        warm: 1.5,
        grid: true,
        text: "#573526",
        muted: "#805c4a",
        accent: "#bd603b",
        button: "#bd603b",
        buttonHover: "#75402d",
        panel: "rgba(255,247,240,.72)",
        panelBorder: "rgba(255,255,255,.65)",
        controlText: "#573526",
        controlBg: "rgba(255,247,240,.65)",
        controlBorder: "rgba(255,255,255,.85)",
        statusText: "#74513f",
      },
      dark: {
        background: "#24394d",
        floor: "#1d3042",
        hemisphere: 1.1,
        main: 2.6,
        fill: 1.2,
        warm: 0.3,
        grid: false,
        text: "#f3f7fc",
        muted: "#c0cedc",
        accent: "#75b8f0",
        button: "#287ebd",
        buttonHover: "#1769a5",
        panel: "rgba(18,38,57,.78)",
        panelBorder: "rgba(255,255,255,.18)",
        controlText: "#f3f7fc",
        controlBg: "rgba(255,255,255,.15)",
        controlBorder: "rgba(255,255,255,.28)",
        statusText: "#d2dfec",
      },
    };

    const disposeModel = (model) => {
      if (!model) return;

      model.traverse((object) => {
        if (object.isPoints) {
          object.geometry?.dispose();
          object.material?.dispose();
          return;
        }

        if (!object.isMesh) return;

        object.geometry?.dispose();

        const materials = Array.isArray(object.material)
          ? object.material
          : object.material
            ? [object.material]
            : [];

        materials.forEach((material) => {
          Object.values(material).forEach((value) => {
            if (value && value.isTexture) value.dispose();
          });
          material.dispose();
        });
      });
    };

    const buildPointCloud = (root, totalPoints = 260000) => {
      root.updateMatrixWorld(true);

      const inverseRoot = new THREE.Matrix4().copy(root.matrixWorld).invert();
      const textureCache = new Map();
      const meshData = [];
      let totalArea = 0;

      const vA = new THREE.Vector3();
      const vB = new THREE.Vector3();
      const vC = new THREE.Vector3();
      const e1 = new THREE.Vector3();
      const e2 = new THREE.Vector3();

      const getTextureData = (texture) => {
        if (!texture || !texture.image) return null;

        if (textureCache.has(texture.uuid)) {
          return textureCache.get(texture.uuid);
        }

        let data = null;

        try {
          const image = texture.image;
          const w0 = image.width || image.videoWidth;
          const h0 = image.height || image.videoHeight;

          if (w0 && h0) {
            const scale = Math.min(1, 1024 / Math.max(w0, h0));
            const w = Math.max(1, Math.round(w0 * scale));
            const h = Math.max(1, Math.round(h0 * scale));

            const canvas = document.createElement("canvas");
            canvas.width = w;
            canvas.height = h;

            const context = canvas.getContext("2d", {
              willReadFrequently: true,
            });

            context.drawImage(image, 0, 0, w, h);

            data = {
              w,
              h,
              px: context.getImageData(0, 0, w, h).data,
              flipY: texture.flipY,
            };
          }
        } catch (error) {
          data = null;
        }

        textureCache.set(texture.uuid, data);
        return data;
      };

      root.traverse((object) => {
        if (!object.isMesh || !object.geometry) return;

        const geometry = object.geometry;
        const position = geometry.attributes.position;
        if (!position) return;

        const index = geometry.index;
        const triCount = Math.floor((index ? index.count : position.count) / 3);
        if (!triCount) return;

        const toRoot = new THREE.Matrix4().multiplyMatrices(
          inverseRoot,
          object.matrixWorld
        );

        const cumulative = new Float64Array(triCount);
        let area = 0;

        for (let t = 0; t < triCount; t++) {
          const ia = index ? index.getX(t * 3) : t * 3;
          const ib = index ? index.getX(t * 3 + 1) : t * 3 + 1;
          const ic = index ? index.getX(t * 3 + 2) : t * 3 + 2;

          vA.fromBufferAttribute(position, ia).applyMatrix4(toRoot);
          vB.fromBufferAttribute(position, ib).applyMatrix4(toRoot);
          vC.fromBufferAttribute(position, ic).applyMatrix4(toRoot);

          e1.subVectors(vB, vA);
          e2.subVectors(vC, vA);

          area += e1.cross(e2).length() * 0.5;
          cumulative[t] = area;
        }

        if (area <= 0) return;

        const material = Array.isArray(object.material)
          ? object.material[0]
          : object.material;

        meshData.push({
          position,
          uv: geometry.attributes.uv,
          colorAttr: geometry.attributes.color,
          index,
          triCount,
          cumulative,
          area,
          toRoot,
          material,
          textureData: getTextureData(material && material.map),
        });

        totalArea += area;
      });

      if (!meshData.length || totalArea <= 0) return null;

      meshData.forEach((data) => {
        data.count = Math.max(
          1,
          Math.round((totalPoints * data.area) / totalArea)
        );
      });

      const totalCount = meshData.reduce(
        (sum, data) => sum + data.count,
        0
      );

      const positions = new Float32Array(totalCount * 3);
      const colors = new Float32Array(totalCount * 3);

      const tmpColor = new THREE.Color();
      const baseColor = new THREE.Color(1, 1, 1);

      let write = 0;

      meshData.forEach((data) => {
        const {
          position,
          uv,
          colorAttr,
          index,
          triCount,
          cumulative,
          area,
          toRoot,
          material,
          textureData,
        } = data;

        if (material && material.color) {
          baseColor.copy(material.color);
        } else {
          baseColor.setRGB(1, 1, 1);
        }

        for (let i = 0; i < data.count; i++) {
          const r = Math.random() * area;

          let lo = 0;
          let hi = triCount - 1;

          while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (cumulative[mid] >= r) hi = mid;
            else lo = mid + 1;
          }

          const t = lo;

          const ia = index ? index.getX(t * 3) : t * 3;
          const ib = index ? index.getX(t * 3 + 1) : t * 3 + 1;
          const ic = index ? index.getX(t * 3 + 2) : t * 3 + 2;

          let u = Math.random();
          let v = Math.random();

          if (u + v > 1) {
            u = 1 - u;
            v = 1 - v;
          }

          const wA = 1 - u - v;
          const wB = u;
          const wC = v;

          vA.fromBufferAttribute(position, ia).applyMatrix4(toRoot);
          vB.fromBufferAttribute(position, ib).applyMatrix4(toRoot);
          vC.fromBufferAttribute(position, ic).applyMatrix4(toRoot);

          positions[write * 3] = vA.x * wA + vB.x * wB + vC.x * wC;
          positions[write * 3 + 1] = vA.y * wA + vB.y * wB + vC.y * wC;
          positions[write * 3 + 2] = vA.z * wA + vB.z * wB + vC.z * wC;

          tmpColor.copy(baseColor);

          if (textureData && uv) {
            let tu =
              uv.getX(ia) * wA +
              uv.getX(ib) * wB +
              uv.getX(ic) * wC;

            let tv =
              uv.getY(ia) * wA +
              uv.getY(ib) * wB +
              uv.getY(ic) * wC;

            tu = ((tu % 1) + 1) % 1;
            tv = ((tv % 1) + 1) % 1;

            if (textureData.flipY) tv = 1 - tv;

            const px = Math.min(
              textureData.w - 1,
              Math.floor(tu * textureData.w)
            );

            const py = Math.min(
              textureData.h - 1,
              Math.floor(tv * textureData.h)
            );

            const p = (py * textureData.w + px) * 4;

            const sampled = new THREE.Color().setRGB(
              textureData.px[p] / 255,
              textureData.px[p + 1] / 255,
              textureData.px[p + 2] / 255,
              THREE.SRGBColorSpace
            );

            tmpColor.multiply(sampled);
          }

          if (colorAttr) {
            const cr =
              colorAttr.getX(ia) * wA +
              colorAttr.getX(ib) * wB +
              colorAttr.getX(ic) * wC;

            const cg =
              colorAttr.getY(ia) * wA +
              colorAttr.getY(ib) * wB +
              colorAttr.getY(ic) * wC;

            const cb =
              colorAttr.getZ(ia) * wA +
              colorAttr.getZ(ib) * wB +
              colorAttr.getZ(ic) * wC;

            tmpColor.r *= cr;
            tmpColor.g *= cg;
            tmpColor.b *= cb;
          }

          colors[write * 3] = tmpColor.r;
          colors[write * 3 + 1] = tmpColor.g;
          colors[write * 3 + 2] = tmpColor.b;

          write++;
        }
      });

      const pointGeometry = new THREE.BufferGeometry();

      pointGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );

      pointGeometry.setAttribute(
        "color",
        new THREE.BufferAttribute(colors, 3)
      );

      const pointMaterial = new THREE.PointsMaterial({
        size: 0.03,
        vertexColors: true,
        sizeAttenuation: true,
      });

      const points = new THREE.Points(pointGeometry, pointMaterial);
      points.name = "OQLO_POINT_CLOUD";
      points.frustumCulled = false;

      return points;
    };

    const applyPointCloudState = () => {
      if (!digitalTwin) return;

      let points = digitalTwin.userData.pointCloud;

      if (pointCloud && !points) {
        points = buildPointCloud(digitalTwin);

        if (points) {
          digitalTwin.add(points);
          digitalTwin.userData.pointCloud = points;
        }
      }

      if (points) points.visible = pointCloud;

      digitalTwin.traverse((object) => {
        if (object.isMesh) {
          object.visible = !pointCloud || wireframe;
        }
      });
    };

    const frameModel = (model) => {
      const box = new THREE.Box3().setFromObject(model);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();

      box.getSize(size);
      box.getCenter(center);

      const maxDimension = Math.max(size.x, size.y, size.z, 0.001);
      const targetSize = 9;
      const scale = targetSize / maxDimension;

      model.scale.setScalar(scale);
      model.position.x = -center.x * scale;
      model.position.z = -center.z * scale;

      const scaledBox = new THREE.Box3().setFromObject(model);
      model.position.y -= scaledBox.min.y;

      const finalBox = new THREE.Box3().setFromObject(model);
      const finalSize = new THREE.Vector3();

      finalBox.getSize(finalSize);
      currentModelCenterY = finalSize.y * 0.45;

      controls.target.set(0, currentModelCenterY, 0);

      const distance = targetSize * 1.75;

      camera.position.set(
        distance,
        distance * 0.72,
        distance * 1.1
      );

      controls.update();
    };

    const loadModel = (index) => {
      const requestId = ++loadRequestId;
      const modelUrl = MODEL_URLS[index];

      currentModelIndex = index;

      setActiveModel(index);
      setLoading(true);
      setLoadError(false);
      setProgress(0);
      setModelStatus(`LOADING ${MODEL_NAMES[index]}`);

      loader.load(
        modelUrl,
        (gltf) => {
          if (disposed || requestId !== loadRequestId) {
            disposeModel(gltf.scene);
            return;
          }

          if (digitalTwin) {
            scene.remove(digitalTwin);
            disposeModel(digitalTwin);
            digitalTwin = null;
          }

          digitalTwin = gltf.scene;
          digitalTwin.name = `OQLO_DIGITAL_TWIN_${index + 1}`;

          digitalTwin.traverse((object) => {
            if (!object.isMesh) return;

            object.castShadow = true;
            object.receiveShadow = true;

            if (object.material) {
              const materials = Array.isArray(object.material)
                ? object.material
                : [object.material];

              materials.forEach((material) => {
                material.needsUpdate = true;
                material.wireframe = wireframe;
              });
            }
          });

          frameModel(digitalTwin);
          scene.add(digitalTwin);

          if (pointCloud) applyPointCloudState();

          setLoading(false);
          setProgress(100);
          setModelStatus(`${MODEL_NAMES[index]} · INTERACTIVE VIEW`);
        },
        (xhr) => {
          if (disposed || requestId !== loadRequestId) return;

          if (xhr.total > 0) {
            const percent = Math.min(100, (xhr.loaded / xhr.total) * 100);

            setProgress(percent);
            setModelStatus(
              `LOADING ${MODEL_NAMES[index]} · ${Math.round(percent)}%`
            );
          }
        },
        (error) => {
          if (disposed || requestId !== loadRequestId) return;

          console.error("3D model loading error:", error);

          setLoading(false);
          setLoadError(true);
          setModelStatus(`FAILED TO LOAD MODEL ${index + 1}`);
        }
      );
    };

    const handleRotate = () => {
      controls.autoRotate = !controls.autoRotate;
      setAutoRotate(controls.autoRotate);

      setModelStatus(
        controls.autoRotate
          ? `${MODEL_NAMES[currentModelIndex]} · AUTO ROTATING`
          : `${MODEL_NAMES[currentModelIndex]} · INTERACTIVE VIEW`
      );
    };

    const handleReset = () => {
      const distance = 9 * 1.75;

      camera.position.set(
        distance,
        distance * 0.72,
        distance * 1.1
      );

      controls.target.set(0, currentModelCenterY, 0);
      controls.update();
      controls.autoRotate = true;

      setAutoRotate(true);
    };

    const handleGrid = () => {
      grid.visible = !grid.visible;
      setGridVisible(grid.visible);
    };

    const handleWireframe = () => {
      if (!digitalTwin) return;

      wireframe = !wireframe;

      digitalTwin.traverse((object) => {
        if (!object.isMesh || !object.material) return;

        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material];

        materials.forEach((material) => {
          material.wireframe = wireframe;
        });
      });

      applyPointCloudState();
      setWireframeEnabled(wireframe);
    };

    const handlePointCloud = () => {
      if (!digitalTwin) return;

      pointCloud = !pointCloud;
      applyPointCloudState();
      setPointCloudEnabled(pointCloud);
    };

    const handleFullscreen = async () => {
      try {
        if (!document.fullscreenElement) {
          await section.requestFullscreen();
        } else {
          await document.exitFullscreen();
        }
      } catch (error) {
        console.warn("Fullscreen is not available:", error);
      }
    };

    const resizeViewer = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);

      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, 2)
      );
    };

    const handleFullscreenChange = () => {
      setFullscreen(document.fullscreenElement === section);
      resizeViewer();
    };

    const handleEnvironment = (environmentName) => {
      const preset = environments[environmentName];
      if (!preset) return;

      scene.background.set(preset.background);
      section.style.background = preset.background;
      section.dataset.environment = environmentName;

      floorMaterial.color.set(preset.floor);

      hemisphereLight.intensity = preset.hemisphere;
      mainLight.intensity = preset.main;
      fillLight.intensity = preset.fill;
      warmLight.intensity = preset.warm;

      grid.visible = preset.grid;

      section.style.setProperty("--theme-text", preset.text);
      section.style.setProperty("--theme-muted", preset.muted);
      section.style.setProperty("--theme-accent", preset.accent);
      section.style.setProperty("--theme-button", preset.button);
      section.style.setProperty("--theme-button-hover", preset.buttonHover);
      section.style.setProperty("--theme-panel", preset.panel);
      section.style.setProperty("--theme-panel-border", preset.panelBorder);
      section.style.setProperty("--theme-control-text", preset.controlText);
      section.style.setProperty("--theme-control-bg", preset.controlBg);
      section.style.setProperty("--theme-control-border", preset.controlBorder);
      section.style.setProperty("--theme-status-text", preset.statusText);

      setGridVisible(preset.grid);
      setActiveEnvironment(environmentName);
    };

    const resizeObserver = new ResizeObserver(resizeViewer);
    resizeObserver.observe(container);

    window.addEventListener("resize", resizeViewer);
    document.addEventListener("fullscreenchange", handleFullscreenChange);

    section.__oqloHandlers = {
      rotate: handleRotate,
      reset: handleReset,
      grid: handleGrid,
      wireframe: handleWireframe,
      pointcloud: handlePointCloud,
      fullscreen: handleFullscreen,
    };

    section.__oqloEnvironment = handleEnvironment;

    handleEnvironment("forest");
    loadModel(0);

    switchTimer = window.setInterval(() => {
      const nextIndex = (currentModelIndex + 1) % MODEL_URLS.length;
      loadModel(nextIndex);
    }, 30000);

    const animate = () => {
      if (disposed) return;

      animationFrame = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      loadRequestId++;

      if (switchTimer) window.clearInterval(switchTimer);
      if (animationFrame) cancelAnimationFrame(animationFrame);

      resizeObserver.disconnect();
      window.removeEventListener("resize", resizeViewer);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);

      controls.dispose();

      if (digitalTwin) {
        scene.remove(digitalTwin);
        disposeModel(digitalTwin);
      }

      floor.geometry.dispose();
      floorMaterial.dispose();
      grid.geometry.dispose();

      if (Array.isArray(grid.material)) {
        grid.material.forEach((material) => material.dispose());
      } else {
        grid.material.dispose();
      }

      renderer.dispose();
      renderer.domElement.remove();

      delete section.__oqloHandlers;
      delete section.__oqloEnvironment;
    };
  }, []);

  const handleControl = (control) => {
    sectionRef.current?.__oqloHandlers?.[control]?.();
  };

  const changeEnvironment = (environment) => {
    sectionRef.current?.__oqloEnvironment?.(environment);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');

        .oqlo-main2,
        .oqlo-main2 * {
          box-sizing: border-box;
        }

        .oqlo-main2 {
          --navy: #172b43;
          --blue: #438ac5;
          --orange: #f47d42;
          --text: #26394d;
          position: relative;
          width: 100%;
          height: 100vh;
          height: 100svh;
          min-height: 0;
          overflow: hidden;
          font-family: "DM Sans", Arial, sans-serif;
          color: var(--text);
          background: #eaf2e9;
        }

        .oqlo-showcase {
          --theme-text: #172b43;
          --theme-muted: #64788d;
          --theme-accent: #438ac5;
          --theme-button: #438ac5;
          --theme-button-hover: #172b43;
          --theme-panel: rgba(255,255,255,.58);
          --theme-panel-border: rgba(255,255,255,.55);
          --theme-control-text: #172b43;
          --theme-control-bg: rgba(255,255,255,.40);
          --theme-control-border: rgba(255,255,255,.70);
          --theme-status-text: #536c83;
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 0;
          overflow: hidden;
          isolation: isolate;
          background: #eaf2e9;
          transition: background .4s ease, color .4s ease;
        }

        .oqlo-viewer {
          position: absolute;
          z-index: 1;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .oqlo-viewer canvas {
          display: block;
          width: 100%;
          height: 100%;
          outline: none;
          touch-action: pan-y;
        }

        .oqlo-grid-overlay {
          position: absolute;
          z-index: 2;
          inset: 0;
          pointer-events: none;
          opacity: .18;
          background-image:
            linear-gradient(rgba(68,121,166,.2) 1px, transparent 1px),
            linear-gradient(90deg,rgba(68,121,166,.2) 1px,transparent 1px);
          background-size: 48px 48px;
          mask-image: linear-gradient(to bottom,transparent,black 20%,black 75%,transparent);
        }

        .oqlo-hero-copy {
          position: absolute;
          z-index: 4;
          top: clamp(135px,19vh,190px);
          left: 6%;
          width: min(490px,43vw);
          pointer-events: none;
          transition: color .35s ease;
        }

        .oqlo-hero-tag {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 22px;
          color: var(--theme-accent);
          font-size: clamp(9px,.75vw,11px);
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .oqlo-hero-tag::before {
          content: "";
          width: 28px;
          height: 3px;
          border-radius: 5px;
          background: var(--orange);
        }

        .oqlo-hero-copy h1 {
          max-width: 530px;
          margin: 0;
          color: var(--theme-text);
          font-size: clamp(38px,5.2vw,75px);
          line-height: 1.02;
          letter-spacing: -.055em;
          font-weight: 800;
          transition: color .35s ease;
        }

        .oqlo-hero-copy h1 span {
          color: var(--theme-accent);
          transition: color .35s ease;
        }

        .oqlo-hero-copy p {
          max-width: 410px;
          margin-top: 18px;
          color: var(--theme-muted);
          font-size: clamp(11px,.95vw,13px);
          line-height: 1.8;
          transition: color .35s ease;
        }

        .oqlo-start-button {
          pointer-events: auto;
          display: inline-flex;
          align-items: center;
          gap: 20px;
          margin-top: 18px;
          padding: 13px 20px;
          border-radius: 5px;
          background: var(--theme-button);
          color: #fff;
          font-size: 10px;
          font-weight: 800;
          text-decoration: none;
          box-shadow: 0 8px 22px rgba(67,138,197,.2);
          transition: background .3s ease,transform .25s ease;
        }

        .oqlo-start-button:hover {
          background: var(--theme-button-hover);
          transform: translateY(-3px);
        }

        .oqlo-start-button span {
          font-size: 18px;
          transition: transform .2s;
        }

        .oqlo-start-button:hover span {
          transform: translateX(4px);
        }

        .oqlo-model-status {
          position: absolute;
          z-index: 5;
          left: 6%;
          bottom: 35px;
          display: flex;
          align-items: center;
          gap: 10px;
          max-width: min(75%,480px);
          padding: 10px 14px;
          border: 1px solid var(--theme-panel-border);
          border-radius: 4px;
          background: var(--theme-panel);
          color: var(--theme-status-text);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .8px;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: background .35s ease,color .35s ease;
        }

        .oqlo-status-dot {
          width: 7px;
          height: 7px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #40b987;
          box-shadow: 0 0 0 4px rgba(64,185,135,.12);
        }

        .oqlo-status-dot.loading {
          background: #f0a33b;
        }

        .oqlo-status-dot.error {
          background: #df5555;
        }

        .oqlo-tools-rail {
          position: absolute;
          z-index: 10;
          top: 50%;
          right: 24px;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 7px;
          max-height: calc(100% - 110px);
          overflow-y: auto;
          overflow-x: hidden;
          padding: 10px 7px;
          border: 1px solid var(--theme-panel-border);
          border-radius: 12px;
          background: var(--theme-panel);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          scrollbar-width: none;
          transition: background .35s ease,border-color .35s ease;
        }

        .oqlo-tools-rail::-webkit-scrollbar {
          display: none;
        }

        .oqlo-control-btn,
        .oqlo-environment-button {
          flex-shrink: 0;
          display: grid;
          place-items: center;
          width: 39px;
          height: 39px;
          padding: 0;
          border: 1px solid var(--theme-control-border);
          border-radius: 8px;
          background: var(--theme-control-bg);
          color: var(--theme-control-text);
          box-shadow: 0 3px 12px rgba(35,55,75,.08);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          transition: background .25s ease,border-color .25s ease,color .25s ease,transform .2s ease;
          cursor: pointer;
        }

        .oqlo-control-btn {
          font-size: 18px;
        }

        .oqlo-control-btn:hover,
        .oqlo-control-btn.active {
          background: var(--theme-button);
          border-color: var(--theme-button);
          color: #fff;
          transform: scale(1.05);
        }

        .oqlo-tools-divider {
          width: 24px;
          height: 1px;
          flex-shrink: 0;
          margin: 3px 0;
          background: var(--theme-control-border);
        }

        .oqlo-environment-button {
          padding: 4px;
          border-radius: 50%;
        }

        .oqlo-environment-button:hover {
          transform: scale(1.08);
        }

        .oqlo-environment-button.active {
          border: 2px solid var(--theme-accent);
          box-shadow: 0 0 0 2px rgba(67,138,197,.2);
        }

        .oqlo-environment-thumb {
          display: block;
          width: 100%;
          height: 100%;
          border-radius: 50%;
        }

        .oqlo-environment-forest {
          background: linear-gradient(135deg,#d8e9df,#85a994 55%,#e8eee6);
        }

        .oqlo-environment-studio {
          background: linear-gradient(135deg,#fff,#d8eafa 55%,#a8c9e5);
        }

        .oqlo-environment-sunset {
          background: linear-gradient(135deg,#ffdbbd,#e6a27c 55%,#9b7780);
        }

        .oqlo-environment-dark {
          background: linear-gradient(135deg,#536b83,#172b43 55%,#2b435d);
        }

        .oqlo-loading {
          position: absolute;
          z-index: 15;
          left: 50%;
          top: 48%;
          transform: translate(-50%,-50%);
          width: min(290px,80%);
          padding: 16px 20px;
          border-radius: 7px;
          background: rgba(255,255,255,.94);
          color: #172b43;
          font-size: 11px;
          font-weight: 800;
          text-align: center;
          box-shadow: 0 8px 30px rgba(35,55,75,.12);
          backdrop-filter: blur(12px);
        }

        .oqlo-progress {
          width: 100%;
          height: 4px;
          margin-top: 12px;
          overflow: hidden;
          border-radius: 5px;
          background: #e8eef4;
        }

        .oqlo-progress-bar {
          height: 100%;
          border-radius: 5px;
          background: #438ac5;
          transition: width .2s;
        }

        .oqlo-model-info {
          position: absolute;
          z-index: 5;
          right: 90px;
          bottom: 35px;
          max-width: 205px;
          padding: 12px 14px;
          border: 1px solid var(--theme-panel-border);
          border-radius: 6px;
          background: var(--theme-panel);
          color: var(--theme-muted);
          font-size: 9px;
          line-height: 1.8;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: background .35s ease,color .35s ease;
        }

        .oqlo-model-info strong {
          display: block;
          margin-bottom: 3px;
          color: var(--theme-text);
          font-size: 11px;
        }

        .oqlo-showcase:fullscreen {
          width: 100vw;
          height: 100dvh;
        }

        @media (min-width:1400px) {
          .oqlo-hero-copy {
            top: 21vh;
            left: 7%;
          }

          .oqlo-hero-tag {
            margin-bottom: 28px;
            font-size: 11px;
          }

          .oqlo-hero-copy h1 {
            font-size: clamp(68px,5.3vw,86px);
          }

          .oqlo-hero-copy p {
            margin-top: 25px;
            font-size: 14px;
          }

          .oqlo-start-button {
            margin-top: 24px;
          }
        }

        @media (max-width:1000px) {
          .oqlo-hero-copy {
            top: 17%;
            width: 55vw;
          }

          .oqlo-model-info {
            display: none;
          }
        }

        @media (min-width:701px) and (max-width:1000px) {
          .oqlo-hero-copy {
            top: 20%;
            left: 5%;
            width: 55vw;
          }

          .oqlo-hero-copy h1 {
            font-size: clamp(45px,6vw,65px);
          }

          .oqlo-tools-rail {
            right: 14px;
            gap: 6px;
            padding: 8px 6px;
          }

          .oqlo-control-btn,
          .oqlo-environment-button {
            width: 35px;
            height: 35px;
          }
        }

        @media (max-width:700px) {
          .oqlo-main2 {
            width: 100%;
            height: 100vh;
            height: 100svh;
            min-height: 0;
            overflow: hidden;
          }

          .oqlo-showcase {
            width: 100%;
            height: 100%;
            min-height: 0;
          }

          .oqlo-hero-copy {
            top: clamp(75px,12vh,115px);
            left: 5%;
            width: calc(100% - 76px);
            max-width: 440px;
          }

          .oqlo-hero-copy h1 {
            font-size: clamp(30px,7.7vw,48px);
            line-height: 1.04;
            letter-spacing: -.045em;
          }

          .oqlo-hero-copy p {
            max-width: 360px;
            margin-top: 11px;
            font-size: clamp(9px,2.7vw,11px);
            line-height: 1.55;
          }

          .oqlo-hero-tag {
            gap: 7px;
            margin-bottom: 12px;
            font-size: 8px;
            letter-spacing: 1.1px;
          }

          .oqlo-hero-tag::before {
            width: 20px;
            height: 2px;
          }

          .oqlo-start-button {
            gap: 12px;
            margin-top: 12px;
            padding: 10px 13px;
            font-size: 9px;
          }

          .oqlo-start-button span {
            font-size: 16px;
          }

          .oqlo-tools-rail {
            top: 50%;
            right: 7px;
            transform: translateY(-50%);
            gap: 5px;
            max-height: calc(100% - 115px);
            padding: 6px 4px;
            border-radius: 9px;
          }

          .oqlo-control-btn,
          .oqlo-environment-button {
            width: 29px;
            height: 29px;
            border-radius: 7px;
          }

          .oqlo-control-btn {
            font-size: 14px;
          }

          .oqlo-environment-button {
            border-radius: 50%;
          }

          .oqlo-tools-divider {
            width: 18px;
            margin: 2px 0;
          }

          .oqlo-model-status {
            left: 4%;
            bottom: 12px;
            max-width: calc(100% - 75px);
            gap: 7px;
            padding: 7px 9px;
            font-size: 7px;
            letter-spacing: .45px;
          }

          .oqlo-status-dot {
            width: 6px;
            height: 6px;
          }

          .oqlo-loading {
            top: 55%;
            width: min(250px,75%);
            padding: 13px 15px;
            font-size: 10px;
          }

          .oqlo-model-info {
            display: none;
          }

          .oqlo-showcase[data-environment="forest"] .oqlo-hero-copy h1,
          .oqlo-showcase[data-environment="forest"] .oqlo-hero-copy h1 span,
          .oqlo-showcase[data-environment="forest"] .oqlo-hero-copy p,
          .oqlo-showcase[data-environment="forest"] .oqlo-hero-tag,
          .oqlo-showcase[data-environment="studio"] .oqlo-hero-copy h1,
          .oqlo-showcase[data-environment="studio"] .oqlo-hero-copy h1 span,
          .oqlo-showcase[data-environment="studio"] .oqlo-hero-copy p,
          .oqlo-showcase[data-environment="studio"] .oqlo-hero-tag,
          .oqlo-showcase[data-environment="sunset"] .oqlo-hero-copy h1,
          .oqlo-showcase[data-environment="sunset"] .oqlo-hero-copy h1 span,
          .oqlo-showcase[data-environment="sunset"] .oqlo-hero-copy p,
          .oqlo-showcase[data-environment="sunset"] .oqlo-hero-tag {
            color: #000 !important;
          }

          .oqlo-showcase[data-environment="dark"] .oqlo-hero-copy h1,
          .oqlo-showcase[data-environment="dark"] .oqlo-hero-copy h1 span,
          .oqlo-showcase[data-environment="dark"] .oqlo-hero-copy p,
          .oqlo-showcase[data-environment="dark"] .oqlo-hero-tag {
            color: #fff !important;
          }
        }

        @media (max-width:420px) {
          .oqlo-hero-copy {
            top: clamp(70px,11vh,95px);
            left: 4%;
            width: calc(100% - 68px);
          }

          .oqlo-hero-copy h1 {
            font-size: clamp(29px,8vw,38px);
          }

          .oqlo-hero-copy p {
            max-width: 275px;
            font-size: 9px;
            line-height: 1.5;
          }

          .oqlo-hero-tag {
            margin-bottom: 10px;
            font-size: 7px;
          }

          .oqlo-start-button {
            margin-top: 10px;
            padding: 9px 12px;
          }

          .oqlo-model-status {
            max-width: calc(100% - 65px);
            font-size: 6px;
            padding: 7px 8px;
          }

          .oqlo-tools-rail {
            right: 5px;
            gap: 4px;
            padding: 5px 3px;
          }

          .oqlo-control-btn,
          .oqlo-environment-button {
            width: 27px;
            height: 27px;
          }

          .oqlo-control-btn {
            font-size: 13px;
          }
        }

        @media (max-height:550px) and (max-width:700px) {
          .oqlo-hero-copy {
            top: 27%;
          }

          .oqlo-hero-tag {
            margin-bottom: 7px;
          }

          .oqlo-hero-copy h1 {
            font-size: clamp(25px,5vw,34px);
          }

          .oqlo-hero-copy p {
            max-width: 300px;
            margin-top: 7px;
            font-size: 10px;
            line-height: 1.4;
          }

          .oqlo-start-button {
            margin-top: 7px;
            padding: 7px 10px;
          }

          .oqlo-tools-rail {
            max-height: calc(100% - 65px);
            gap: 3px;
            padding: 4px;
          }

          .oqlo-control-btn,
          .oqlo-environment-button {
            width: 25px;
            height: 25px;
          }

          .oqlo-model-status {
            bottom: 5px;
          }
        }

        @media (max-height:650px) and (min-width:701px) {
          .oqlo-hero-copy {
            top: 15%;
          }

          .oqlo-hero-copy h1 {
            font-size: clamp(34px,4vw,52px);
          }

          .oqlo-hero-copy p {
            margin-top: 10px;
            font-size: 10px;
          }

          .oqlo-start-button {
            margin-top: 10px;
            padding: 10px 15px;
          }

          .oqlo-tools-rail {
            gap: 4px;
            padding: 5px;
          }

          .oqlo-control-btn,
          .oqlo-environment-button {
            width: 30px;
            height: 30px;
          }
        }

        @media (prefers-reduced-motion:reduce) {
          .oqlo-start-button,
          .oqlo-start-button span,
          .oqlo-control-btn,
          .oqlo-environment-button {
            transition: none;
          }
        }
      `}</style>

      <div className="oqlo-main2">
        <section
          className="oqlo-showcase"
          id="oqloOutputs"
          ref={sectionRef}
        >
          <div className="oqlo-viewer" ref={containerRef}></div>

          <div className="oqlo-grid-overlay"></div>

          <div className="oqlo-hero-copy">
            <div className="oqlo-hero-tag">
              DIGITAL REALITY PLATFORM
            </div>

            <h1>
              Turn reality <br />
              into a <span>digital twin.</span>
            </h1>

            <p>
              Transform drone surveys and aerial data into accurate 3D
              models, point clouds, orthomosaics and intelligent digital
              environments. Capture, visualize and analyze your projects
              in one connected platform.
            </p>

            <a href="#oqloOutputs" className="oqlo-start-button">
              Explore the platform <span>→</span>
            </a>
          </div>

          <div className="oqlo-model-status">
            <span
              className={`oqlo-status-dot ${
                loading ? "loading" : loadError ? "error" : ""
              }`}
            ></span>
            <span>{modelStatus}</span>
          </div>

          <div className="oqlo-model-info">
            <strong>{MODEL_NAMES[activeModel]}</strong>
            Interactive 3D visualization <br />
            GLB · Textured model <br />
            Drag to rotate · Scroll page to navigate <br />
            Auto switch · 30 seconds
          </div>

          {loading && (
            <div className="oqlo-loading">
              Loading 3D Digital Twin...
              <div className="oqlo-progress">
                <div
                  className="oqlo-progress-bar"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          )}

          {loadError && (
            <div className="oqlo-loading">
              Unable to load this 3D model.
              <br />
              <small>
                The next model will be attempted after the switching interval.
              </small>
            </div>
          )}

          <div className="oqlo-tools-rail">
            <button
              type="button"
              className={`oqlo-control-btn ${autoRotate ? "active" : ""}`}
              onClick={() => handleControl("rotate")}
              title="Auto Orbit"
              aria-label="Toggle auto rotation"
            >
              ↻
            </button>

            <button
              type="button"
              className="oqlo-control-btn"
              onClick={() => handleControl("reset")}
              title="Reset Camera"
              aria-label="Reset camera"
            >
              ⌂
            </button>

            <button
              type="button"
              className={`oqlo-control-btn ${gridVisible ? "active" : ""}`}
              onClick={() => handleControl("grid")}
              title="Ground Grid"
              aria-label="Toggle grid"
            >
              ▦
            </button>

            <button
              type="button"
              className={`oqlo-control-btn ${wireframeEnabled ? "active" : ""}`}
              onClick={() => handleControl("wireframe")}
              title="Wireframe View"
              aria-label="Toggle wireframe"
            >
              ◇
            </button>

            <button
              type="button"
              className={`oqlo-control-btn ${pointCloudEnabled ? "active" : ""}`}
              onClick={() => handleControl("pointcloud")}
              title="Point Cloud View"
              aria-label="Toggle point cloud"
            >
              ⁘
            </button>

            <button
              type="button"
              className={`oqlo-control-btn ${fullscreen ? "active" : ""}`}
              onClick={() => handleControl("fullscreen")}
              title="Expand Viewer"
              aria-label="Fullscreen"
            >
              ⛶
            </button>

            <div className="oqlo-tools-divider"></div>

            {ENVIRONMENTS.map(([name, label]) => (
              <button
                type="button"
                key={name}
                className={`oqlo-environment-button ${
                  activeEnvironment === name ? "active" : ""
                }`}
                onClick={() => changeEnvironment(name)}
                title={label}
                aria-label={label}
              >
                <span
                  className={`oqlo-environment-thumb oqlo-environment-${name}`}
                ></span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
