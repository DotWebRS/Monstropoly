import TWEEN from 'https://cdn.jsdelivr.net/npm/@tweenjs/tween.js@18.5.0/dist/tween.esm.js';
import StarrySkyShader from './StarrySkyShader.js';

export default class SkyDome{
    constructor(scene, THREE, skyDomeRadius){
        this.scene = scene;
        this.THREE = THREE;
        this.setGeometry(skyDomeRadius);
        this.setMaterial(skyDomeRadius);
        this.setMesh();
    }

    setGeometry(skyDomeRadius){
        this.geometry = new this.THREE.SphereGeometry(skyDomeRadius, 20, 20);
    }
    setMaterial(skyDomeRadius){
        this.material = new this.THREE.ShaderMaterial({
            uniforms: {
                skyRadius: { value: skyDomeRadius },
                env_c1: { value: new this.THREE.Color("#13032e") },
                env_c2: { value: new this.THREE.Color("#551285") },
                noiseOffset: { value: new this.THREE.Vector3(100.01, 100.01, 100.01) },
                starSize: { value: 0.01 },
                starDensity: { value: 0.09 },
                clusterStrength: { value: 0.2 },
                clusterSize: { value: 0.2 },
                time: { value: 0 }
            },
            vertexShader: StarrySkyShader.vertexShader,
            fragmentShader: StarrySkyShader.fragmentShader,
            side: this.THREE.DoubleSide,
        })
    }
    setMesh(){
        this.mesh = new this.THREE.Mesh(this.geometry, this.material);
        this.mesh.receiveShadow = true;
        this.mesh.overdraw = true;
        this.scene.add(this.mesh);
    }
    destroy(){
        this.scene.remove(this.mesh);
    }
    update(){
        this.mesh.rotation.x += 0.0004;
        this.mesh.rotation.y += 0.0009;
        this.mesh.rotation.z += 0.0005;
    }
}