
export class AmbientLight{
    constructor(scene, THREE, intensity){
        this.scene = scene;
        this.THREE = THREE;
        this.intensity = intensity;
        this.object = this.generateAmbientLight();
    }

    generateAmbientLight(){
        const ambientLight = new this.THREE.AmbientLight( 0xf0f0f0, this.intensity ); // soft white lightD2CBAC
        this.scene.add( ambientLight ); 
        
        return ambientLight;
    }

    update(){
    }
}