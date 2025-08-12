"use client";
import { useEffect, useRef } from "react";
import styles from "./Sketch.module.css";

export default function ShaderSketch({
  className,
  paletteA = "#4400ffff",
  paletteB = "#FE7026",
  paletteC = "#E68EE8",
  paletteD = "#FF9500",
  animationSpeed = 1.0,
  noiseScale = 1.0,
  noiseIntensity = 1.0,
  noiseOctaves = 6,
  contrast = 1.0,
  brightness = 1.0,
}) {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) {
      console.warn("WebGL not available");
      return;
    }

    // --- Helpers ---
    const hexToRgb01 = (hex) => {
      if (Array.isArray(hex)) return hex;
      const h = hex.replace("#", "");
      const r = parseInt(h.slice(0, 2), 16) / 255;
      const g = parseInt(h.slice(2, 4), 16) / 255;
      const b = parseInt(h.slice(4, 6), 16) / 255;
      return [r, g, b];
    };

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        const log = gl.getShaderInfoLog(sh);
        gl.deleteShader(sh);
        throw new Error(log || "Shader compile failed");
      }
      return sh;
    };

    const link = (vsSrc, fsSrc) => {
      const prog = gl.createProgram();
      const vs = compile(gl.VERTEX_SHADER, vsSrc);
      const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        const log = gl.getProgramInfoLog(prog);
        gl.deleteProgram(prog);
        throw new Error(log || "Program link failed");
      }
      return prog;
    };

    // Fullscreen big triangle (fewer verts, no precision seams)
    const vs = `
      attribute vec2 position;
      void main(){
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    const fs = `
      precision mediump float;

      // === Uniforms ===
      uniform vec2  uResolution;
      uniform float uTime;
      uniform float uAnimationSpeed;
      uniform float uNoiseScale;
      uniform float uNoiseIntensity;
      uniform int   uNoiseOctaves; // 1..8
      uniform float uContrast;
      uniform float uBrightness;
      uniform vec3  uPA;
      uniform vec3  uPB;
      uniform vec3  uPC;
      uniform vec3  uPD;

      // Inigo Quilez palette
      vec3 paletteIQ(float t, vec3 a, vec3 b, vec3 c, vec3 d){
        return a + b * cos(6.2831853 * (c * t + d));
      }

      vec3 sampleGradient(float t){
        // expand 0..1 range a bit to expose edges
        t = (t - 0.5) * 2.0 + 0.5;
        t = clamp(t, 0.0, 1.0);
        return paletteIQ(t, uPA, uPB, uPC, uPD);
      }

      // rand + noise (value noise)
      float rand(vec2 n){
        return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453);
      }

      float noise(vec2 p){
        vec2 ip = floor(p);
        vec2 u = fract(p);
        u = u*u*(3.0-2.0*u);
        float a = rand(ip);
        float b = rand(ip + vec2(1.0,0.0));
        float c = rand(ip + vec2(0.0,1.0));
        float d = rand(ip + vec2(1.0,1.0));
        return mix(mix(a,b,u.x), mix(c,d,u.x), u.y);
      }

      const mat2 mtx = mat2(0.80, 0.60, -0.60, 0.80);

      float fbm(vec2 p){
        float f = 0.0;
        float amp = 0.5;
        float sumAmp = 0.0;
        p *= uNoiseScale;                      // user scale
        float t = uTime * uAnimationSpeed;     // user speed
        for(int i=0;i<8;i++){
          if(i >= uNoiseOctaves) break;
          if(i == 0)      f += amp * noise(p + t);
          else if(i == 5) f += amp * noise(p + sin(t));
          else            f += amp * noise(p);
          sumAmp += amp;
          amp *= 0.5;
          p = mtx * p * 2.02;
        }
        return (f / sumAmp) * uNoiseIntensity;
      }

      float pattern(vec2 p){
        return fbm(p + fbm(p + fbm(p)));
      }

      void main(){
        vec2 fragCoord = gl_FragCoord.xy;
        vec2 uv = fragCoord / uResolution.x; // keep square aspect based on width
        float shade = pattern(uv);
        vec3 col = sampleGradient(shade);
        col = col * uContrast + vec3(uBrightness - 1.0);
        gl_FragColor = vec4(col, 1.0);
      }
    `;

    const program = link(vs, fs);
    gl.useProgram(program);

    // Geometry
    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    // Big triangle covering the screen
    const verts = new Float32Array([-1, -1, 3, -1, -1, 3]);
    gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    const uResolution = gl.getUniformLocation(program, "uResolution");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uAnimationSpeed = gl.getUniformLocation(program, "uAnimationSpeed");
    const uNoiseScale = gl.getUniformLocation(program, "uNoiseScale");
    const uNoiseIntensity = gl.getUniformLocation(program, "uNoiseIntensity");
    const uNoiseOctaves = gl.getUniformLocation(program, "uNoiseOctaves");
    const uContrast = gl.getUniformLocation(program, "uContrast");
    const uBrightness = gl.getUniformLocation(program, "uBrightness");
    const uPA = gl.getUniformLocation(program, "uPA");
    const uPB = gl.getUniformLocation(program, "uPB");
    const uPC = gl.getUniformLocation(program, "uPC");
    const uPD = gl.getUniformLocation(program, "uPD");

    // Initial uniform values
    gl.uniform1f(uAnimationSpeed, animationSpeed);
    gl.uniform1f(uNoiseScale, noiseScale);
    gl.uniform1f(uNoiseIntensity, noiseIntensity);
    gl.uniform1i(
      uNoiseOctaves,
      Math.max(1, Math.min(8, Math.floor(noiseOctaves)))
    );
    gl.uniform1f(uContrast, contrast);
    gl.uniform1f(uBrightness, brightness);

    const [aR, aG, aB] = hexToRgb01(paletteA);
    const [bR, bG, bB] = hexToRgb01(paletteB);
    const [cR, cG, cB] = hexToRgb01(paletteC);
    const [dR, dG, dB] = hexToRgb01(paletteD);
    gl.uniform3f(uPA, aR, aG, aB);
    gl.uniform3f(uPB, bR, bG, bB);
    gl.uniform3f(uPC, cR, cG, cB);
    gl.uniform3f(uPD, dR, dG, dB);

    // Handle DPR + resize
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.floor((canvas.clientWidth || 640) * dpr);
      const h = Math.floor((canvas.clientHeight || 640) * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
    };

    const obs = new ResizeObserver(resize);
    obs.observe(canvas);
    resize();

    // Render loop
    const t0 = performance.now();
    const draw = () => {
      const t = (performance.now() - t0) * 0.001; // seconds
      gl.uniform1f(uTime, t);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);

    // Cleanup
    return () => {
      cancelAnimationFrame(rafRef.current);
      obs.disconnect();
      gl.useProgram(null);
      gl.bindBuffer(gl.ARRAY_BUFFER, null);
      gl.deleteBuffer(quad);
      gl.deleteProgram(program);
    };
  }, [
    paletteA,
    paletteB,
    paletteC,
    paletteD,
    animationSpeed,
    noiseScale,
    noiseIntensity,
    noiseOctaves,
    contrast,
    brightness,
  ]);

  return (
    <div className={`${styles.sketchBg} ${className || ""}`}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <defs>
          <clipPath id="circleClip">
            <circle cx="50" cy="50" r="50" />
          </clipPath>
        </defs>
        <foreignObject
          x="0"
          y="0"
          width="100"
          height="100"
          clipPath="url(#circleClip)"
        >
          <canvas
            ref={canvasRef}
            style={{ width: "100%", height: "100%", display: "block" }}
          />
        </foreignObject>
      </svg>
    </div>
  );
}
