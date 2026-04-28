export class DirectionLight{
    constructor(scene, THREE, position, color){
        this.scene = scene;
        this.THREE = THREE;
        this.position = position;
        this.object = this.generateDirectionLight(color);
    }

    generateDirectionLight(color){
        const directionalLight = new this.THREE.DirectionalLight( color, 4 );
        directionalLight.position.set(this.position.x, this.position.y, this.position.z);
        this.scene.add( directionalLight );
        return directionalLight 
    }

    update(){        
    }
}