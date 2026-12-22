
import React,{ useEffect , useRef } from "react";
import * as THREE from "three";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF , useTexture, useAnimations} from "@react-three/drei";
import { DirectionalLight } from "three";
import { normalMap } from "three/tsl";
import gsap from "gsap"
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'



const Dog = () => {
    gsap.registerPlugin(useGSAP);
    gsap.registerPlugin(ScrollTrigger);

    const model = useGLTF("/models/dog.drc.glb");

    useThree(({camera,scene,gl})=>{
        console.log(camera.position)
        camera.position.z = 0.7
        gl.toneMapping = THREE.ReinhardToneMapping
        gl.outputcolorSpace = THREE.SRGBColorSpace
    })
    const texture = useTexture({
    normalMap: "/dog_normals.jpg",
    matcap: "/mat-2.png",
    })

    const texture_2 = useTexture({
        normalMap: "/branches_normals.jpeg",
        matcap: "/branches_diffuse.jpeg"
    })

    texture.normalMap.flipY = false;

    texture.matcap.colorSpace = THREE.SRGBColorSpace;

    texture_2.normalMap.flipY = true;
    
    texture_2.matcap.colorSpace = THREE.SRGBColorSpace;

    const dog_material = new THREE.MeshMatcapMaterial({
        normalMap: texture.normalMap,
        matcap: texture.matcap
    })
    
    const branch_material = new THREE.MeshMatcapMaterial({
        normalMap: texture_2.normalMap,
        matcap: texture_2.matcap
    })

    const { actions } = useAnimations(model.animations, model.scene);

    useEffect(() => {
        actions["Take 001"].play();
    }, [actions])

    model.scene.traverse((child)=>{
        if(child.name.includes("DOG")){
            child.material = dog_material;
        }
        if(child.name.includes("BRANCH")){
            child.material = branch_material;
        }
    })

    const dog_model = useRef(model)

    useGSAP(()=>{
        const tl = gsap.timeline({
            scrollTrigger:{
                trigger:"#section-1",
                start:"top top",
                endTrigger:"#section-3",
                end:"bottom bottom",
                // markers : true,
                scrub : true
            }
        })
        tl.to(dog_model.current.scene.position,{
            z:'-=0.75',
            y:'+=0.1'
        })
        .to(dog_model.current.scene.rotation,{
            x:Math.PI/15
        })
        .to(dog_model.current.scene.rotation,{
            y:Math.PI/0.75
        },"third")
        .to(dog_model.current.scene.position,{
            x:'-=0.4',
            z:'+=0.5',
        },"third")
    },[])

    return (
        <>
            <primitive object={model.scene} position = {[0.2,-0.6,0]} rotation = {[0,Math.PI/5,0]}/>
            <directionalLight position = {[0,5,5]} color = "0xFFFFFF" intensity={10}/>
            {/* <OrbitControls/> */}
        </>
    );
};

export default Dog;
