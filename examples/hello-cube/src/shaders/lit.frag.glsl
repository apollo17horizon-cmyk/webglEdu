#version 300 es
precision highp float;

in vec3 vWorldNormal;
in vec3 vWorldPos;

uniform vec3 uLightDir;
uniform vec3 uLightColor;
uniform vec3 uAlbedo;
uniform vec3 uCameraPos;

out vec4 outColor;

void main() {
  vec3 n = normalize(vWorldNormal);
  vec3 l = normalize(uLightDir);
  vec3 v = normalize(uCameraPos - vWorldPos);
  vec3 h = normalize(l + v);

  float diff = max(dot(n, l), 0.0);
  float spec = pow(max(dot(n, h), 0.0), 32.0);
  vec3 ambient = uAlbedo * 0.12;
  vec3 color = ambient + uAlbedo * diff * uLightColor + spec * uLightColor * 0.35;

  outColor = vec4(color, 1.0);
}
