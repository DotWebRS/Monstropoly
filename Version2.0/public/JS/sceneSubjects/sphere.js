import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.127.0/examples/jsm/loaders/GLTFLoader.js';
import TWEEN from 'https://cdn.jsdelivr.net/npm/@tweenjs/tween.js@18.5.0/dist/tween.esm.js';
export class Sphere{
    constructor(scene, THREE, sceneManager){
        this.scene = scene;
        this.THREE = THREE;
        this.sm = sceneManager;
        this.object;
        this.generateSphere();
    }

    generateSphere(){
        const loader = new GLTFLoader();
        loader.load("../../OBJ/GlobeFullAnimation.glb",
        (model)=>{
            this.object = model.scene;
            this.object.scale.set(1,1,1);
            this.object.position.y = -10;
            this.object.rotation.x = 0;
            this.object.rotation.y = 0;
            this.scene.add(this.object);
            
            console.log(this.object.children[0].children[1]);
            this.scene.remove(this.sm.camera);
            this.object.children[0].children[1].add(this.sm.camera);
            this.sm.camera.position.z = -5;
            /* ANIMATIONS SETUP */

            this.animation = {};
            this.animation.mixer = new this.THREE.AnimationMixer(this.object); 
            
            this.animation.actions = {};

            this.animation.actions.one = this.animation.mixer.clipAction(model.animations[0]);
            this.pixels = document.body.scrollHeight;
            this.duration = this.animation.actions.one._clip.duration; 
            this.animation.actions.one.timeScale = 0.4;
            this.animation.actions.one.play();
            setTimeout(()=>{
                this.animation.actions.one.timeScale = 0;
                this.animation.actions.one.time = 2;                
                document.getElementById("landing").className += " animate__animated animate__fadeIn";
                //this.sm.addScrollEventListener()
            }, 2200)
            this.objectReady=true;

            /*this.animation.actions.two = this.animation.mixer.clipAction(model.animations[2]);

            this.animation.actions.three = this.animation.mixer.clipAction(model.animations[9]);

            this.animation.actions.four = this.animation.mixer.clipAction(model.animations[0]);

            this.animation.actions.five = this.animation.mixer.clipAction(model.animations[5]);

            this.animation.actions.six = this.animation.mixer.clipAction(model.animations[8]);

            this.animation.actions.seven = this.animation.mixer.clipAction(model.animations[7]);

            this.animation.actions.eight = this.animation.mixer.clipAction(model.animations[4]);

            this.animation.actions.nine = this.animation.mixer.clipAction(model.animations[1]);

            this.animation.actions.current = this.animation.actions.one;
            //this.animation.actions.current.timeScale = 0.4;
            this.animation.actions.current.loop = this.THREE.LoopOnce;
            this.animation.actions.current.clampWhenFinished = true;

            this.animation.play = (name) => {
                const newAction = this.animation.actions[name];
                const oldAction = this.animation.actions.current;
                if(newAction !== oldAction){
                    newAction.reset();
                    newAction.loop = this.THREE.LoopOnce;
                    newAction.clampWhenFinished = true;
                    newAction.timeScale = 0.4;
                    newAction.play();
                    newAction.crossFadeFrom(oldAction, 1);
                }

                this.animation.actions.current = newAction;
            }*/



            //this.introAnimation();
        },
        function ( xhr ) {

            console.log( ( xhr.loaded / xhr.total * 100 ) + '% loaded' );
    
        },
        // called when loading has errors
        function ( error ) {
    
            console.log( 'An error happened' + error );
    
        });
    }
    /*introAnimation(){
        let currentState = new this.THREE.Vector2(0.001,50);
        let finalState = new this.THREE.Vector2(1.8,-22);  
        new TWEEN.Tween(currentState)
                .onStart(()=>{
                    this.objectReady=true;
                })
                .to(finalState, 1000)
                .onUpdate(()=>{
                    this.object.scale.set(currentState.x , currentState.x, currentState.x);
                    this.object.position.y = currentState.y;
                })
                .onComplete(()=>{
                    let finalCameraPosition = new this.THREE.Vector3(0,0,18);
                    if(window.innerWidth < 1000){
                        finalCameraPosition.z = 33;
                    }
                    this.animation.actions.one.timeScale = 0.4;
                    this.sm.tweenCamera(finalCameraPosition);
                })
                .start();
    }*/

    /*scrollEvent(name){
        this.animation.play(name);   
    }*/
    scrollAnimate(scrollTop){
        if(this.tween){
            this.tween.stop();
        }
        this.animation.actions.one.time += ((((scrollTop*this.duration) / this.pixels) + 2) - this.animation.actions.one.time) * 0.2
        let inital = {time: this.animation.actions.one.time};
        let final = {time: ((scrollTop*this.duration) / this.pixels) + 2};
        this.tween = new TWEEN.Tween(inital)
                        .easing(TWEEN.Easing.Cubic.Out)
                        .to(final, 2000)
                        .onUpdate(()=>{
                            this.animation.actions.one.time = inital.time;
                        })
                        .start();
    }
    
    update(){    
        TWEEN.update();  
        if(this.objectReady){
            this.animation.mixer.update(16.6 * 0.001);  
        }
    }
}