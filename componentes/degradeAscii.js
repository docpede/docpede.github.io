/* Degradê em letras (versão sem React do GradientASCII do React Bits).
   Uso: <div data-degrade-ascii data-cores="#05603A,#0BA360,#75D6AA,#7CC4F5" data-forma="horizon"></div>
   Opções em data-*: forma (horizon, pinch, rise, eclipse), letras, celula, densidade, opacidade-letras,
   opacidade-degrade, brilho, foco, cintilar, suavidade, escala, fluxo, velocidade, grao, variacao.
   Não roda com "economia de dados" nem sem WebGL2 (fica o fundo do CSS); com "reduzir movimento" fica parado. */
(function () {
  var MAX_COLORS = 8, MAX_CLICKS = 4, MAX_TRAIL = 24, CLICK_LIFE = 1.2, TRAIL_LIFE = 0.7, TRAIL_STEP = 0.015;
  var INTRO_SECONDS = 2.4, ATLAS_W = 60, ATLAS_H = 100, ATLAS_COLUMNS = 16, FONT_SCALE = 0.78;
  var SHAPES = { horizon: 0, pinch: 1, rise: 2, eclipse: 3 };
  var FONTE = 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace';

  var VERTEX = '#version 300 es\nout vec2 vUv;\nvoid main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));vUv=p;gl_Position=vec4(p*2.0-1.0,0.0,1.0);}';
  var COMMON = '\nfloat hash12(vec2 p){vec3 q=fract(vec3(p.xyx)*0.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}\n';

  var FIELD = '#version 300 es\nprecision highp float;\nprecision highp int;\n' +
'uniform float uAspect;uniform float uTime;uniform int uShape;uniform vec3 uRamp[8];uniform int uCount;uniform float uScale;' +
'uniform float uSoftness;uniform float uFlow;uniform vec2 uSeed;uniform vec4 uTrail[24];uniform float uRadius;uniform vec4 uClicks[4];' +
'uniform float uIntro;uniform float uFrame;in vec2 vUv;layout(location=0) out vec4 outColor;layout(location=1) out vec4 outAux;\n' + COMMON +
'vec2 hash22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(0.1031,0.103,0.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy)*2.0-1.0;}\n' +
'float noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);vec2 u=f*f*f*(f*(f*6.0-15.0)+10.0);float a=dot(hash22(i),f);' +
'float b=dot(hash22(i+vec2(1.0,0.0)),f-vec2(1.0,0.0));float c=dot(hash22(i+vec2(0.0,1.0)),f-vec2(0.0,1.0));' +
'float d=dot(hash22(i+vec2(1.0,1.0)),f-vec2(1.0,1.0));return 0.5+0.5*mix(mix(a,b,u.x),mix(c,d,u.x),u.y);}\n' +
'vec3 labToRgb(vec3 lab){float l=lab.x+0.3963377774*lab.y+0.2158037573*lab.z;float m=lab.x-0.1055613458*lab.y-0.0638541728*lab.z;' +
'float s=lab.x-0.0894841775*lab.y-1.2914855480*lab.z;l=l*l*l;m=m*m*m;s=s*s*s;' +
'return vec3(4.0767416621*l-3.3077115913*m+0.2309699292*s,-1.2684380046*l+2.6097574011*m-0.3413193965*s,-0.0041960863*l-0.7034186147*m+1.7076147010*s);}\n' +
'vec3 encode(vec3 c){c=clamp(c,0.0,1.0);return mix(c*12.92,1.055*pow(c,vec3(1.0/2.4))-0.055,step(0.0031308,c));}\n' +
'vec3 horizon(vec2 p,float time,out float order){float span=0.5*max(uAspect,1.0);float x=p.x/span;float arch=-0.17-0.2*x*x+0.02*sin(time*0.6);' +
'float soft=mix(0.05,0.22,uSoftness);float edge=p.y-arch;float rim=0.38*smoothstep(-soft,0.42,edge);vec2 sun=vec2(0.08*sin(time*0.31)*span,0.58);' +
'float spread=length((p-sun)/vec2(0.95*span,0.75));float sky=mix(0.55,1.0,smoothstep(0.2,0.95,spread));order=clamp(edge*1.3,0.0,1.0);' +
'return vec3(rim,sky,smoothstep(0.18,0.62,edge));}\n' +
'vec3 pinch(vec2 p,float time,out float order){float span=0.5*max(uAspect,0.75);float x=p.x/span;float sway=0.02*sin(x*1.7+time*0.55);' +
'float breathe=1.0+0.06*sin(time*0.8);float width=(0.13+0.22*x*x)*breathe*mix(0.85,1.2,uSoftness);float y=abs(p.y-sway)/width;' +
'float t=exp(-pow(y,2.2))*(0.42+0.58*exp(-x*x*1.8));order=clamp(abs(p.y-sway)*2.4+abs(x)*0.3,0.0,1.0);return vec3(t,t,0.0);}\n' +
'vec3 rise(vec2 p,float time,out float order){float wide=max(uAspect,0.9);vec2 center=vec2(0.05*sin(time*0.45)*wide,-0.7);' +
'vec2 radius=vec2(0.82*wide,0.64*(1.0+0.04*sin(time*0.8)));float d=length((p-center)/radius);float soft=mix(0.6,1.15,uSoftness);' +
'float t=clamp(pow(clamp(1.0-d,0.0,1.0),soft)*1.35,0.0,1.0);order=clamp((d-0.2)*1.3,0.0,1.0);return vec3(t,t,0.0);}\n' +
'vec3 eclipse(vec2 p,float time,out float order){float fit=min(1.0,uAspect*1.25);float r=0.23*fit*(1.0+0.015*sin(time*0.9));' +
'float angle=atan(p.y,p.x);float rays=noise(vec2(cos(angle),sin(angle))*2.2+time*0.08)*0.8+0.6;float d=length(p)-r;' +
'float reach=mix(0.07,0.15,uSoftness)*rays*fit;float t=smoothstep(-0.006,0.006+0.02*uSoftness,d)*exp(-max(d,0.0)/reach);' +
'order=clamp(d*2.0,0.0,1.0);return vec3(t,t,0.0);}\n' +
'vec4 tone(float t){float x=smoothstep(0.3,1.0,t)*float(uCount-1);int index=int(floor(x));' +
'return vec4(mix(uRamp[index],uRamp[min(index+1,uCount-1)],fract(x)),smoothstep(0.0,0.38,t));}\n' +
'void main(){vec2 p=(vUv-0.5)*vec2(uAspect,1.0);float time=uTime;vec2 q=p/uScale;' +
'vec2 warp=vec2(noise(q*1.6+uSeed+vec2(0.0,time*0.3)),noise(q*1.6+uSeed.yx+vec2(4.3,-time*0.24)))-0.5;' +
'q+=warp*uFlow*(uShape==3?0.04:0.18);float order=0.0;vec3 shape;' +
'if(uShape==0)shape=horizon(q,time,order);else if(uShape==1)shape=pinch(q,time,order);else if(uShape==2)shape=rise(q,time,order);else shape=eclipse(q,time,order);' +
'float reveal=clamp((uIntro*1.45-order)/0.45,0.0,1.0);reveal=reveal*reveal*(3.0-2.0*reveal);float scramble=0.0;' +
'for(int i=0;i<24;i++){vec4 point=uTrail[i];if(point.z<=0.0)continue;vec2 d=p-point.xy;scramble=max(scramble,point.z*exp(-dot(d,d)/(uRadius*uRadius)));}' +
'for(int i=0;i<4;i++){vec4 c=uClicks[i];if(c.w<=0.0)continue;float d=length(p-c.xy);scramble=max(scramble,exp(-pow((d-c.z*0.75)/0.06,2.0))*c.w);}' +
'vec2 t=clamp(shape.xy*mix(0.7,1.0,reveal),0.0,1.0);vec4 mixed=mix(tone(t.x),tone(t.y),shape.z);vec3 color=encode(labToRgb(mixed.rgb));' +
'float alpha=mixed.a*reveal;float dither=(hash12(gl_FragCoord.xy+uFrame*13.7)-0.5)/255.0;' +
'outColor=clamp(vec4(color*alpha+dither,alpha+dither),0.0,1.0);outAux=vec4(reveal,scramble,0.0,1.0);}';

  var GLYPHS = '\nuniform sampler2D uField;uniform sampler2D uAux;uniform sampler2D uAtlas;uniform vec2 uResolution;uniform vec2 uCell;uniform vec2 uOffset;' +
'uniform vec2 uAtlasGrid;uniform float uCount;uniform float uDensity;uniform float uOpacity;uniform float uFlicker;uniform float uDepth;' +
'uniform float uGlyphTime;uniform float uSeedValue;\n' + COMMON +
'float sampleGlyph(float index,vec2 local,vec2 coord,float soft){float column=mod(index,uAtlasGrid.x);float row=floor(index/uAtlasGrid.x);' +
'vec2 atlasUv=vec2((column+local.x)/uAtlasGrid.x,(row+1.0-local.y)/uAtlasGrid.y);vec2 continuous=coord/uAtlasGrid;float scale=exp2(soft);' +
'return textureGrad(uAtlas,atlasUv,dFdx(continuous)*scale,dFdy(continuous)*scale).a;}\n' +
'vec4 glyphAt(vec2 px){vec2 coord=(px-uOffset)/uCell;vec2 cell=floor(coord);vec2 local=coord-cell;' +
'vec2 uv=clamp(((cell+0.5)*uCell+uOffset)/uResolution,vec2(0.0),vec2(1.0));vec4 field=texture(uField,uv);vec4 aux=texture(uAux,uv);' +
'vec3 visible=field.rgb;float value=dot(visible,vec3(0.2126,0.7152,0.0722));float pick=hash12(cell+uSeedValue*7.31);' +
'float level=hash12(cell*1.73+4.1+uSeedValue);float tick=floor(uGlyphTime*9.0+level*9.0);' +
'float wobble=(hash12(cell*2.31+tick*17.7)-0.5)*uFlicker*0.4+(level-0.5)*0.1;float tone=clamp(pow(value,0.75)+wobble,0.0,1.0);' +
'float index=floor(tone*(uCount-1.0)+0.5);float decode=max(aux.g,1.0-aux.r);' +
'if(decode>0.02){float frame=floor(uGlyphTime*20.0);if(hash12(cell*3.7+frame*5.3)<decode*1.25)index=1.0+floor(hash12(cell+frame*1.37)*(uCount-1.0));}' +
'float present=step(pick,uDensity*mix(1.0,0.3+tone*1.1,0.55));float cutoff=smoothstep(0.03,0.1,value);' +
'float focus=step(hash12(cell*0.71+9.2+uSeedValue),uDepth);float coverage=sampleGlyph(index,local,coord,focus*1.2);' +
'float alpha=uOpacity*present*cutoff*coverage*mix(1.0,0.35+0.65*level,0.55)*(1.0-focus*0.5);' +
'vec3 light=field.rgb*0.55+vec3(0.03)*field.a;return vec4(light*alpha,0.6*field.a*alpha);}\n';

  var HALO = '#version 300 es\nprecision highp float;\nuniform float uDownscale;in vec2 vUv;out vec4 outColor;' + GLYPHS +
'void main(){outColor=glyphAt(gl_FragCoord.xy*uDownscale);}';
  var BLUR = '#version 300 es\nprecision highp float;\nuniform sampler2D uSource;uniform vec2 uStep;in vec2 vUv;out vec4 outColor;' +
'void main(){vec4 sum=texture(uSource,vUv)*0.2270270270;sum+=texture(uSource,vUv+uStep*1.3846153846)*0.3162162162;' +
'sum+=texture(uSource,vUv-uStep*1.3846153846)*0.3162162162;sum+=texture(uSource,vUv+uStep*3.2307692308)*0.0702702703;' +
'sum+=texture(uSource,vUv-uStep*3.2307692308)*0.0702702703;outColor=sum;}';
  var COMPOSITE = '#version 300 es\nprecision highp float;\nuniform sampler2D uHalo;uniform float uGlow;uniform float uGradient;uniform float uGrain;' +
'uniform float uFrame;in vec2 vUv;out vec4 outColor;' + GLYPHS +
'void main(){vec4 base=texture(uField,vUv)*uGradient;vec4 glyph=glyphAt(gl_FragCoord.xy);vec4 halo=texture(uHalo,vUv)*uGlow;' +
'vec4 color=base+glyph+halo;float grain=(hash12(gl_FragCoord.xy+uFrame*vec2(17.0,59.0))+hash12(gl_FragCoord.xy*1.31+uFrame*7.0)-1.0)*uGrain;' +
'float body=clamp(color.a,0.0,1.0);color.rgb+=grain*(0.25+body)*0.5;color.a=clamp(color.a,0.0,1.0);color.rgb=clamp(color.rgb,0.0,color.a);outColor=color;}';

  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function toLinear(v) { return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
  function toLab(hex) {
    hex = hex.trim().replace('#', '');
    var r = toLinear(parseInt(hex.substr(0, 2), 16) / 255), g = toLinear(parseInt(hex.substr(2, 2), 16) / 255), b = toLinear(parseInt(hex.substr(4, 2), 16) / 255);
    var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    var m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    var s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
  }
  function programa(gl, frag) {
    function sh(t, src) { var s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return s; }
    var p = gl.createProgram(), v = sh(gl.VERTEX_SHADER, VERTEX), f = sh(gl.FRAGMENT_SHADER, frag);
    gl.attachShader(p, v); gl.attachShader(p, f); gl.linkProgram(p); gl.deleteShader(v); gl.deleteShader(f);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
    var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (var i = 0; i < n; i++) { var inf = gl.getActiveUniform(p, i); if (!inf) continue; var nome = inf.name.replace(/\[0\]$/, ''); u[nome] = gl.getUniformLocation(p, nome); }
    return { program: p, uniforms: u };
  }
  function alvo(gl, n) {
    var tex = [];
    for (var i = 0; i < n; i++) {
      var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      tex.push(t);
    }
    return { textures: tex, framebuffer: gl.createFramebuffer(), width: 0, height: 0 };
  }
  function medirAlvo(gl, a, w, h) {
    if (a.width === w && a.height === h) return; a.width = w; a.height = h;
    gl.bindFramebuffer(gl.FRAMEBUFFER, a.framebuffer);
    a.textures.forEach(function (t, i) {
      gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0);
    });
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  function atlasDe(gl, letras) {
    var lista = []; Array.from(letras).forEach(function (c) { if (lista.indexOf(c) < 0 && c !== '\n') lista.push(c); });
    if (!lista.length) lista.push(' ');
    var cols = Math.min(ATLAS_COLUMNS, lista.length), linhas = Math.ceil(lista.length / cols);
    var c = document.createElement('canvas'); c.width = ATLAS_W * cols; c.height = ATLAS_H * linhas;
    var x = c.getContext('2d');
    x.font = '300 ' + Math.round(ATLAS_H * FONT_SCALE) + 'px ' + FONTE; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff';
    lista.forEach(function (ch, i) { x.fillText(ch, (i % cols) * ATLAS_W + ATLAS_W / 2, Math.floor(i / cols) * ATLAS_H + ATLAS_H / 2 + 3); });
    var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return { texture: t, count: lista.length, grid: [cols, linhas] };
  }

  function montar(caixa) {
    if (caixa._ascii) return; caixa._ascii = 1;
    var d = caixa.dataset, n = function (k, p) { return d[k] !== undefined ? +d[k] : p; };
    var toque = !matchMedia('(hover: hover)').matches;
    var s = {
      cores: (d.cores || '#05603A,#0BA360,#75D6AA,#7CC4F5').split(',').slice(0, MAX_COLORS),
      forma: SHAPES[d.forma] || 0, letras: d.letras || ' =+xX0S8#@',
      celula: clamp(n('celula', 18), 6, 64), densidade: clamp(n('densidade', 0.8), 0, 1), opLetras: clamp(n('opacidadeLetras', 0.85), 0, 1),
      brilho: clamp(n('brilho', 0.2), 0, 2), foco: clamp(n('foco', 0), 0, 1), cintilar: clamp(n('cintilar', 0.2), 0, 1),
      suavidade: clamp(n('suavidade', 0.5), 0, 1), escala: clamp(n('escala', 1), 0.4, 2.5), fluxo: clamp(n('fluxo', 0.5), 0, 2),
      velocidade: Math.max(0, n('velocidade', 1)), opDegrade: clamp(n('opacidadeDegrade', 0.9), 0, 1), grao: clamp(n('grao', 0.08), 0, 0.4),
      variacao: Math.max(0, n('variacao', 0)), raio: clamp(n('raio', 0.1), 0.02, 0.4)
    };
    if (s.cores.length < 2) s.cores.push(s.cores[0]);
    var canvas = document.createElement('canvas'); canvas.className = 'degrade-ascii-canvas'; canvas.setAttribute('aria-hidden', 'true');
    var gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
    if (!gl) return;
    var field = programa(gl, FIELD), halo = programa(gl, HALO), blur = programa(gl, BLUR), comp = programa(gl, COMPOSITE);
    if (!field || !halo || !blur || !comp) return;
    caixa.appendChild(canvas); caixa.classList.add('anima');

    var vao = gl.createVertexArray(), fT = alvo(gl, 2), hA = alvo(gl, 1), hB = alvo(gl, 1);
    var ramp = new Float32Array(MAX_COLORS * 3); s.cores.forEach(function (c, i) { ramp.set(toLab(c), i * 3); });
    var atlas = atlasDe(gl, s.letras);
    var parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var view = { w: 1, h: 1, r: 1 }, clickData = new Float32Array(MAX_CLICKS * 4), clicks = [], trailData = new Float32Array(MAX_TRAIL * 4), trail = [];
    var tempo = 0, tempoLetras = 0, intro = parado ? 1 : 0, semente = 0, graoRel = 0, raf = 0, ultimo = 0, visivel = true;

    function ligarLetras(p, w, h) {
      var u = p.uniforms, ch = s.celula * view.r, cw = ch * (ATLAS_W / ATLAS_H);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, fT.textures[0]); gl.uniform1i(u.uField, 0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, fT.textures[1]); gl.uniform1i(u.uAux, 1);
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, atlas.texture); gl.uniform1i(u.uAtlas, 2);
      gl.uniform2f(u.uResolution, w, h); gl.uniform2f(u.uCell, cw, ch);
      gl.uniform2f(u.uOffset, (w - Math.ceil(w / cw) * cw) / 2, (h - Math.ceil(h / ch) * ch) / 2);
      gl.uniform2f(u.uAtlasGrid, atlas.grid[0], atlas.grid[1]); gl.uniform1f(u.uCount, atlas.count);
      gl.uniform1f(u.uDensity, s.densidade); gl.uniform1f(u.uOpacity, s.opLetras); gl.uniform1f(u.uFlicker, parado ? 0 : s.cintilar);
      gl.uniform1f(u.uDepth, s.foco); gl.uniform1f(u.uGlyphTime, tempoLetras); gl.uniform1f(u.uSeedValue, s.variacao);
    }
    function desenhar() {
      gl.bindVertexArray(vao); gl.disable(gl.BLEND);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fT.framebuffer); gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
      gl.viewport(0, 0, fT.width, fT.height); gl.useProgram(field.program);
      var fu = field.uniforms;
      gl.uniform1f(fu.uAspect, view.w / view.h); gl.uniform1f(fu.uTime, tempo); gl.uniform1i(fu.uShape, s.forma);
      gl.uniform3fv(fu.uRamp, ramp); gl.uniform1i(fu.uCount, s.cores.length); gl.uniform1f(fu.uScale, s.escala);
      gl.uniform1f(fu.uSoftness, s.suavidade); gl.uniform1f(fu.uFlow, s.fluxo); gl.uniform2f(fu.uSeed, s.variacao * 3.17, s.variacao * 1.91);
      gl.uniform4fv(fu.uTrail, trailData); gl.uniform1f(fu.uRadius, s.raio); gl.uniform4fv(fu.uClicks, clickData);
      gl.uniform1f(fu.uIntro, intro); gl.uniform1f(fu.uFrame, semente);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      var comBrilho = s.brilho > 0.001;
      if (comBrilho) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, hA.framebuffer); gl.drawBuffers([gl.COLOR_ATTACHMENT0]);
        gl.viewport(0, 0, hA.width, hA.height); gl.useProgram(halo.program); ligarLetras(halo, canvas.width, canvas.height);
        gl.uniform1f(halo.uniforms.uDownscale, canvas.width / hA.width); gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.useProgram(blur.program); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(blur.uniforms.uSource, 0);
        gl.bindFramebuffer(gl.FRAMEBUFFER, hB.framebuffer); gl.bindTexture(gl.TEXTURE_2D, hA.textures[0]);
        gl.uniform2f(blur.uniforms.uStep, 1 / hA.width, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindFramebuffer(gl.FRAMEBUFFER, hA.framebuffer); gl.bindTexture(gl.TEXTURE_2D, hB.textures[0]);
        gl.uniform2f(blur.uniforms.uStep, 0, 1 / hA.height); gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(comp.program); ligarLetras(comp, canvas.width, canvas.height);
      var cu = comp.uniforms;
      gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, hA.textures[0]); gl.uniform1i(cu.uHalo, 3);
      gl.uniform1f(cu.uGlow, comBrilho ? s.brilho : 0); gl.uniform1f(cu.uGradient, s.opDegrade); gl.uniform1f(cu.uGrain, s.grao); gl.uniform1f(cu.uFrame, semente);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function medir() {
      view.w = Math.max(1, caixa.clientWidth); view.h = Math.max(1, caixa.clientHeight);
      view.r = Math.min(window.devicePixelRatio || 1, toque ? 1.5 : 2);
      canvas.width = Math.round(view.w * view.r); canvas.height = Math.round(view.h * view.r);
      medirAlvo(gl, fT, Math.max(1, Math.round(canvas.width / 2)), Math.max(1, Math.round(canvas.height / 2)));
      var hw = Math.max(1, Math.round(canvas.width / 4)), hh = Math.max(1, Math.round(canvas.height / 4));
      medirAlvo(gl, hA, hw, hh); medirAlvo(gl, hB, hw, hh);
      desenhar(); acordar();
    }
    function entrada(dt) {
      trail.forEach(function (p) { p.age += dt; }); while (trail.length && trail[trail.length - 1].age > TRAIL_LIFE) trail.pop();
      for (var i = 0; i < MAX_TRAIL; i++) { var p = trail[i]; if (!p) { trailData[i * 4 + 2] = 0; continue; } var k = 1 - p.age / TRAIL_LIFE; trailData.set([p.x, p.y, k * k, 0], i * 4); }
      clicks.forEach(function (c) { c.age += dt; }); while (clicks.length && clicks[clicks.length - 1].age > CLICK_LIFE) clicks.pop();
      for (var j = 0; j < MAX_CLICKS; j++) { var c = clicks[j]; if (!c) { clickData[j * 4 + 3] = 0; continue; }
        var q = c.age / CLICK_LIFE; clickData.set([c.x, c.y, c.age, Math.min(1, c.age / 0.08) * (1 - q) * (1 - q)], j * 4); }
    }
    function quadro(agora) {
      raf = 0; if (!visivel || document.hidden) return;
      var dt = ultimo ? clamp((agora - ultimo) / 1000, 0.001, 0.05) : 1 / 60; ultimo = agora;
      if (!parado) { tempo += dt * s.velocidade * 0.5; tempoLetras += dt * Math.max(s.velocidade, 0.15); }
      if (intro < 1) intro = Math.min(1, intro + dt / INTRO_SECONDS);
      graoRel += dt; if (!parado && graoRel > 1 / 24) { graoRel = 0; semente = (semente + 1) % 97; }
      entrada(dt); desenhar();
      if (!parado || intro < 1 || clicks.length || trail.length) raf = requestAnimationFrame(quadro); else ultimo = 0;
    }
    function acordar() { if (!raf && visivel && !document.hidden) { raf = requestAnimationFrame(quadro); } }
    function onde(e) {
      var r = caixa.getBoundingClientRect(), x = (e.clientX - r.left) / Math.max(1, r.width), y = 1 - (e.clientY - r.top) / Math.max(1, r.height);
      return { dentro: x >= 0 && x <= 1 && y >= 0 && y <= 1, x: (x - 0.5) * (r.width / Math.max(1, r.height)), y: y - 0.5 };
    }
    if (!parado) {
      window.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var p = onde(e); if (!p.dentro) return;
        var cab = trail[0], gap = cab ? Math.hypot(p.x - cab.x, p.y - cab.y) : Infinity;
        if (gap < TRAIL_STEP) return;
        if (cab && cab.age < 0.1) { var passos = Math.min(6, Math.floor(gap / (TRAIL_STEP * 2)));
          for (var i = 1; i <= passos; i++) { var k = i / (passos + 1); trail.unshift({ x: cab.x + (p.x - cab.x) * k, y: cab.y + (p.y - cab.y) * k, age: 0 }); } }
        trail.unshift({ x: p.x, y: p.y, age: 0 }); trail.length = Math.min(trail.length, MAX_TRAIL); acordar();
      }, { passive: true });
      window.addEventListener('pointerdown', function (e) {
        var p = onde(e); if (!p.dentro || e.target.closest('a,button,input,textarea')) return;
        clicks.unshift({ x: p.x, y: p.y, age: 0 }); if (clicks.length > MAX_CLICKS) clicks.pop(); acordar();
      }, { passive: true });
    }
    new ResizeObserver(medir).observe(caixa);
    new IntersectionObserver(function (e) { visivel = e.some(function (x) { return x.isIntersecting; }); if (visivel) { ultimo = 0; acordar(); } }).observe(caixa);
    document.addEventListener('visibilitychange', function () { ultimo = 0; acordar(); });
    medir();
  }

  function iniciar() {
    var c = navigator.connection; if (c && c.saveData) return;
    document.querySelectorAll('[data-degrade-ascii]').forEach(montar);
  }
  window.docpedeDegradeAscii = montar;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
