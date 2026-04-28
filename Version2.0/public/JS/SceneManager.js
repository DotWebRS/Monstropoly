import * as THREE from '/build/three.module.js';
import { Sphere } from './sceneSubjects/sphere.js';
import {OrbitControls} from '/jsm/controls/OrbitControls.js';
import TWEEN from 'https://cdn.jsdelivr.net/npm/@tweenjs/tween.js@18.5.0/dist/tween.esm.js';
import { AmbientLight } from './sceneSubjects/AmbientLight.js';
import { DirectionLight } from './sceneSubjects/DirectionLight.js';
import SkyDome from './sceneSubjects/SkyDome.js';

export class SceneManager{
    constructor(canvas) {
        this.canvas = canvas;
        this.clock = new THREE.Clock();
        this.screenDimensions = {
            width: canvas.width,
            height: canvas.height
        }
        this.cameraTweenInProgress = false;
        this.scene = this.buildScene();
        this.renderer = this.buildRenderer(this.screenDimensions);
        this.camera = this.buildCamera(this.screenDimensions);
        this.controls = this.buildControls();
        this.sceneSubjects = this.createSceneSubjects(this.scene);
    }

    buildScene(){
        const scene = new THREE.Scene();
        scene.background = new THREE.Color("#000000");
        return scene;
    }

    buildRenderer({width, height}){
        const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
        renderer.setSize(width, height);
        renderer.gammaOutput = true;
        return renderer;
    }

    buildCamera({width, height}){
        const aspectRation = width/height;
        const fieldOfView = 75;
        const nearPlane = 0.1;
        const farPlane = 600;
        const camera = new THREE.PerspectiveCamera(fieldOfView, aspectRation, nearPlane, farPlane);
        if(window.innerWidth < 1000){
            camera.position.z = 70;
        }else{
            camera.position.z = 55;
        }

        return camera;
    }

    buildControls(){
        const controls = new OrbitControls(this.camera, this.renderer.domElement);

        return controls;
    }

    createSceneSubjects(scene){
        const sceneSubjects = [
            new Sphere(scene, THREE, this),
            new AmbientLight(scene, THREE, 1),
            new DirectionLight(scene, THREE, new THREE.Vector3(0,50,0), "#ffffff"),
            new SkyDome(scene, THREE, 500)
        ];

        return sceneSubjects;
    }

    onScroll(scrollTop){
        console.log(scrollTop);
        this.sceneSubjects[0].scrollAnimate(scrollTop);
    }
    tweenCamera(finalPosition){
        let initialPosition = new THREE.Vector3(this.camera.position.x, this.camera.position.y, this.camera.position.z);
        new TWEEN.Tween(initialPosition)
                .to(finalPosition)
                .onUpdate(()=>{
                    this.camera.position.set(initialPosition.x, initialPosition.y, initialPosition.z);
                })
                .onComplete(()=>{
                    this.cameraTweenInProgress = false;
                    document.getElementById("landing").className += " animate__animated animate__fadeIn";
                    setTimeout(()=>{
                        this.sceneSubjects[0].animation.actions.one.timeScale = 0;
                    }, 1000)
                })
                .start();
    }
    update(){
        TWEEN.update();
        const elapsedTime = this.clock.getElapsedTime();
        this.sceneSubjects.forEach(sceneSubject => {
            sceneSubject.update();
        });
        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }

    onWindowResize(){
        const {width, height} = canvas;

        this.screenDimensions.width = width;
        this.screenDimensions.height = height;
        this.camera.aspect = width/height;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(width, height);
        this.renderer.render(this.scene, this.camera);
    }
}