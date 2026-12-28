import React, { useEffect, useRef } from 'react';
import styled, { useTheme } from 'styled-components';
import sourceUrl from '../../data/pipelineSource.txt';

const TILE = 2048;
const LINE = 40;
const FONT = '500 27px "IBM Plex Mono", monospace';

const VERTEX = `
attribute vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }
`;

// Each pixel casts a ray onto a tilted sheet of raised type, then lights it from a lamp just above the sheet.
const FRAGMENT = `
precision highp float;
uniform sampler2D type;
uniform vec2 size;
uniform mat3 tilt;
uniform vec3 lamp;
uniform vec3 page;
uniform vec3 approve;
uniform float dark;
uniform float warm;
uniform float narrow;
uniform vec3 waves[3]; // x, y and age in seconds; the last one comes from an approval

const float SCALE = 0.4;

float relief(vec2 at, float blur) {
  vec2 uv = at * SCALE;
  return texture2D(type, uv, blur).r * 0.55 + texture2D(type, uv, blur + 1.6).r * 0.45;
}

// Which way, and how steeply, passing ripples lean the sheet here.
vec2 swell(vec2 at) {
  vec2 lean = vec2(0.0);
  for (int i = 0; i < 3; i++) {
    vec2 away = at - waves[i].xy;
    float r = length(away) + 0.0001;
    float ahead = r - waves[i].z * 0.75;
    lean += away / r * sin(ahead * 30.0) * exp(-ahead * ahead * 34.0 - waves[i].z * 0.9);
  }
  return lean;
}

float grain(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 screen = (gl_FragCoord.xy - 0.5 * size) / size.y;
  vec3 eye = tilt * vec3(0.0, 0.0, 2.1);
  vec3 ray = tilt * normalize(vec3(screen, -1.5));
  float reach = -eye.z / ray.z;
  vec2 at = (eye + ray * reach).xy;
  vec2 spot = at;
  vec2 lean = swell(at);
  at -= lean * 0.026;

  // Shallow focus, like a macro lens.
  float blur = clamp(abs(reach - 2.05) * 3.2 - 0.35, 0.0, 4.5);
  float e = 1.4 / 2048.0 / SCALE * (1.0 + blur);
  float h = relief(at, blur);
  vec2 slope = vec2(
    relief(at + vec2(e, 0.0), blur) - relief(at - vec2(e, 0.0), blur),
    relief(at + vec2(0.0, e), blur) - relief(at - vec2(0.0, e), blur)
  );
  vec3 normal = normalize(vec3(-slope * 1.5 - lean * 0.9, 1.0));

  vec3 toLamp = lamp - vec3(at, 0.0);
  float fall = 1.0 / (1.0 + dot(toLamp, toLamp) * 3.2);
  vec3 light = normalize(toLamp);
  vec3 halfway = normalize(light - ray);
  float diffuse = max(dot(normal, light), 0.0);
  float shine = pow(max(dot(normal, halfway), 0.0), 36.0);

  float shade = 0.0;
  for (int i = 1; i <= 8; i++) {
    float s = float(i) * 0.0065;
    shade = max(shade, relief(at + light.xy * s, blur) - h - float(i) * 0.075 * light.z);
  }
  shade = clamp(shade * 1.7, 0.0, 1.0);

  vec3 metal = page + (vec3(0.055 + 0.62 * h) * diffuse * (1.0 - shade * 0.85) + vec3(1.1) * shine * (0.06 + h * 0.94) * (1.0 - shade)) * fall * 2.1;
  vec3 paper = page * (1.0 - 0.10 * (1.0 - fall) - shade * 0.22 * (0.45 + fall)) - vec3(0.4) * (1.0 - diffuse / max(light.z, 0.2)) * step(0.0, 1.0 - diffuse / max(light.z, 0.2)) * (0.3 + fall * 0.7);
  float crest = dot(lean, light.xy);
  metal += (metal - page) * crest * 1.5 + vec3(0.26) * max(crest, 0.0) * (0.25 + fall);
  paper -= vec3(0.16) * max(-crest, 0.0) * (0.4 + fall);
  vec3 color = max(mix(paper, metal, dark), 0.0);
  vec3 tint = mix(color * approve * 1.5, color * mix(vec3(1.0), approve, 0.45), 1.0 - dark);
  float soaked = 1.0 - smoothstep(-0.12, 0.06, length(spot - waves[2].xy) - waves[2].z * 0.75);
  color = mix(color, tint, warm * soaked);

  // Leave the page colour clear where the text sits.
  vec2 uv = gl_FragCoord.xy / size;
  float wide = smoothstep(0.45, 0.8, uv.x + (uv.y - 0.5) * 0.12) * smoothstep(0.0, 0.3, uv.y);
  float tall = smoothstep(0.0, 0.55, uv.y);
  float mask = mix(wide, tall, narrow);
  color = mix(page, color, mask) + (grain(gl_FragCoord.xy) - 0.5) / 180.0 * mask;
  gl_FragColor = vec4(color, 1.0);
}
`;

const Canvas = styled.canvas`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
`;

const WAVE_SECONDS = 4;
const GONE = -1e6;

const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

// Column-major rotation: spin the sheet, then lean it away from the viewer.
const tiltMatrix = (lean, spin) => {
  const [cl, sl, cs, ss] = [Math.cos(lean), Math.sin(lean), Math.cos(spin), Math.sin(spin)];
  return [cs, ss, 0, -ss * cl, cs * cl, sl, ss * sl, -cs * sl, cl];
};
const TILT = tiltMatrix(0.78, 0.3);
const turn = ([x, y, z]) => [0, 1, 2].map((i) => TILT[i] * x + TILT[i + 3] * y + TILT[i + 6] * z);

// Where a point on the canvas (0 to 1, from the bottom left) lands on the sheet.
const onSheet = (u, v, aspect) => {
  const eye = turn([0, 0, 2.1]);
  const ray = turn([(u - 0.5) * aspect, v - 0.5, -1.5]);
  const reach = -eye[2] / ray[2];
  return [eye[0] + ray[0] * reach, eye[1] + ray[1] * reach];
};

// fonts.load() resolves empty until the stylesheet has arrived, so ask again for up to three seconds.
const loadFont = async () => {
  for (let tries = 0; tries < 30; tries += 1) {
    const faces = await document.fonts.load(FONT).catch(() => []);
    if (faces.length) return;
    await new Promise((done) => setTimeout(done, 100));
  }
};

const typeset = (source) => {
  const canvas = document.createElement('canvas');
  canvas.width = TILE;
  canvas.height = TILE;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, TILE, TILE);
  ctx.fillStyle = '#fff';
  ctx.font = FONT;
  // Set solid, like a compositor would: line breaks become spaces and every row is filled.
  const text = source.replace(/\s+/g, ' ');
  const rows = Math.floor(TILE / LINE);
  const perRow = Math.ceil(TILE / ctx.measureText('0').width);
  for (let i = 0; i < rows; i += 1) {
    const start = (i * perRow) % text.length;
    ctx.fillText((text + text).slice(start, start + perRow), 0, (i + 0.72) * (TILE / rows));
  }
  return canvas;
};

const program = (gl) => {
  const built = gl.createProgram();
  [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ].forEach(([kind, code]) => {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    gl.attachShader(built, shader);
  });
  gl.linkProgram(built);
  return built;
};

const CodeRelief = ({ approvals }) => {
  const ref = useRef(null);
  const view = useRef(null);
  const theme = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas.parentElement;
    const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
    if (!gl) return undefined;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rest = () => (host.clientWidth < 760 ? [0.62, 0.72] : [0.76, 0.56]);
    const state = { at: still ? rest() : [1.05, 0.95], to: rest(), warm: 0, warmUntil: 0, visible: true };
    state.waves = [0, 1, 2].map(() => ({ x: 0, y: 0, start: GONE }));
    state.next = 0;
    let frame = 0;
    let gone = false;
    let uniforms = null;

    const draw = (now) => {
      frame = 0;
      if (!uniforms || !state.visible) return;
      const ease = still ? 1 : 0.07;
      state.at = state.at.map((value, i) => value + (state.to[i] - value) * ease);
      const warmTo = now < state.warmUntil ? 1 : 0;
      state.warm += (warmTo - state.warm) * (still ? 1 : 0.06);

      const aspect = canvas.width / canvas.height;
      const [x, y] = onSheet(state.at[0], state.at[1], aspect);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uniforms.size, canvas.width, canvas.height);
      gl.uniform3f(uniforms.lamp, x, y, 0.34);
      const ages = state.waves.map((wave) => Math.max(0, now - wave.start) / 1000);
      gl.uniform3fv(uniforms.waves, state.waves.flatMap((wave, i) => [wave.x, wave.y, ages[i]]));
      gl.uniform1f(uniforms.warm, state.warm);
      gl.uniform1f(uniforms.narrow, host.clientWidth < 760 ? 1 : 0);
      gl.uniform3fv(uniforms.page, state.page);
      gl.uniform3fv(uniforms.approve, state.approve);
      gl.uniform1f(uniforms.dark, state.page[0] < 0.5 ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      const moving = Math.hypot(state.to[0] - state.at[0], state.to[1] - state.at[1]) > 0.0005;
      const rippling = ages.some((age) => age < WAVE_SECONDS);
      if (moving || rippling || now < state.warmUntil || state.warm > 0.004) kick();
    };
    const kick = () => {
      if (!frame && !gone) frame = requestAnimationFrame(draw);
    };
    view.current = { state, kick };

    const resize = () => {
      const ratio = Math.min(1.5, window.devicePixelRatio || 1);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      kick();
    };
    const move = (event) => {
      if (still || event.pointerType === 'touch') return;
      const box = canvas.getBoundingClientRect();
      state.to = [(event.clientX - box.left) / box.width, 1 - (event.clientY - box.top) / box.height];
      kick();
    };
    const ripple = (event) => {
      if (still || event.target.closest('a, button, [data-panel]')) return;
      if (String(window.getSelection())) return;
      const box = canvas.getBoundingClientRect();
      const [u, v] = [(event.clientX - box.left) / box.width, 1 - (event.clientY - box.top) / box.height];
      const [x, y] = onSheet(u, v, canvas.width / canvas.height);
      state.waves[state.next] = { x, y, start: performance.now() };
      state.next = 1 - state.next;
      kick();
    };
    const leave = () => {
      state.to = rest();
      kick();
    };

    const sizes = new ResizeObserver(resize);
    const sight = new IntersectionObserver(([entry]) => {
      state.visible = entry.isIntersecting;
      kick();
    });

    const setUp = async () => {
      const [source] = await Promise.all([
        fetch(sourceUrl).then((response) => response.text()),
        loadFont(),
      ]);
      if (gone) return;
      const built = program(gl);
      gl.useProgram(built);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const corner = gl.getAttribLocation(built, 'corner');
      gl.enableVertexAttribArray(corner);
      gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, typeset(source));
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      const sharp = gl.getExtension('EXT_texture_filter_anisotropic');
      if (sharp) gl.texParameteri(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 8);

      const names = ['size', 'lamp', 'warm', 'narrow', 'page', 'approve', 'dark', 'tilt', 'waves'];
      uniforms = Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(built, name)]));
      gl.uniformMatrix3fv(uniforms.tilt, false, TILT);
      sizes.observe(canvas);
      sight.observe(canvas);
      host.addEventListener('pointermove', move);
      host.addEventListener('pointerleave', leave);
      host.addEventListener('click', ripple);
      canvas.dataset.ready = 'true';
      kick();
    };
    // The page reads fine without the background, so a failure here only leaves it plain.
    setUp().catch((error) => console.warn('Hero background is off:', error.message));

    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      sight.disconnect();
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
      host.removeEventListener('click', ripple);
    };
  }, []);

  useEffect(() => {
    if (!view.current) return;
    view.current.state.page = toRgb(theme.bg);
    view.current.state.approve = toRgb(theme.highlight);
    view.current.kick();
  }, [theme]);

  useEffect(() => {
    if (!approvals || !view.current) return;
    const { state, kick } = view.current;
    const canvas = ref.current;
    const [x, y] = onSheet(state.at[0], state.at[1], canvas.width / canvas.height);
    state.waves[2] = { x, y, start: performance.now() };
    state.warmUntil = performance.now() + 3200;
    kick();
  }, [approvals]);

  return <Canvas ref={ref} aria-hidden="true" />;
};

export default CodeRelief;
