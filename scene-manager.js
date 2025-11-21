export class SceneManager {
    constructor() {
        this.scene = new THREE.Scene();
        this.tubes = [];
        this.currentTube = null;
        
        this.initRenderer();
        this.initCamera();
        this.initLights();
        this.initHelpers();
    }
    
    initRenderer() {
        this.renderer = new THREE.WebGLRenderer({ 
            canvas: document.getElementById('canvas'),
            antialias: true 
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    initCamera() {
        this.camera = new THREE.PerspectiveCamera(
            75, 
            window.innerWidth / window.innerHeight, 
            0.1, 
            1000
        );
        this.camera.position.set(10, 10, 10);
        this.camera.lookAt(0, 0, 0);
    }
    
    initLights() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);
        
        // Directional light
        this.directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        this.directionalLight.position.set(5, 10, 7);
        this.scene.add(this.directionalLight);
    }
    
    initHelpers() {
        // Grid helper
        const gridHelper = new THREE.GridHelper(20, 20, 0x888888, 0xcccccc);
        this.scene.add(gridHelper);
        
        // Axes helper
        const axesHelper = new THREE.AxesHelper(5);
        this.scene.add(axesHelper);
    }
    
    createTubeGeometry(width, height, length, thickness) {
        // Create outer box
        const outerGeometry = new THREE.BoxGeometry(width, height, length);
        
        // Create inner box (hollow part)
        const innerGeometry = new THREE.BoxGeometry(
            width - thickness * 2,
            height - thickness * 2,
            length + 0.1  // Slightly longer to avoid z-fighting
        );
        
        return { outerGeometry, innerGeometry };
    }
    
    createTubeMaterial(color) {
        return new THREE.MeshPhongMaterial({
            color: new THREE.Color(color),
            transparent: true,
            opacity: 0.9,
            side: THREE.DoubleSide
        });
    }
    
    addTube(properties) {
        const { width, height, length, thickness, color } = properties;
        
        // Create geometries
        const { outerGeometry, innerGeometry } = this.createTubeGeometry(width, height, length, thickness);
        const material = this.createTubeMaterial(color);
        
        // Create meshes
        const outerMesh = new THREE.Mesh(outerGeometry, material.clone());
        const innerMesh = new THREE.Mesh(innerGeometry, material.clone());
        
        // Create a group to hold both meshes
        const tubeGroup = new THREE.Group();
        tubeGroup.add(outerMesh);
        tubeGroup.add(innerMesh);
        
        // Position the tube
        tubeGroup.position.set(
            (Math.random() - 0.5) * 10,
            height / 2,
            (Math.random() - 0.5) * 10
        );
        
        // Add to scene
        this.scene.add(tubeGroup);
        
        // Store tube reference
        const tube = {
            group: tubeGroup,
            outer: outerMesh,
            inner: innerMesh,
            ...properties
        };
        
        this.currentTube = tube;
        this.tubes.push(tube);
        
        return tube;
    }
    
    removeLastTube() {
        if (this.tubes.length > 0) {
            const lastTube = this.tubes.pop();
            this.scene.remove(lastTube.group);
            
            // Clean up geometries and materials
            lastTube.outer.geometry.dispose();
            lastTube.inner.geometry.dispose();
            lastTube.outer.material.dispose();
            lastTube.inner.material.dispose();
            
            // Update current tube
            this.currentTube = this.tubes[this.tubes.length - 1] || null;
        }
    }
    
    updateCurrentTube(properties) {
        if (!this.currentTube) return;
        
        // Update tube properties
        Object.assign(this.currentTube, properties);
        
        // Create new geometries
        const { outerGeometry, innerGeometry } = this.createTubeGeometry(
            this.currentTube.width,
            this.currentTube.height,
            this.currentTube.length,
            this.currentTube.thickness
        );
        
        // Update geometries
        this.currentTube.outer.geometry.dispose();
        this.currentTube.inner.geometry.dispose();
        
        this.currentTube.outer.geometry = outerGeometry;
        this.currentTube.inner.geometry = innerGeometry;
        
        // Update material color
        const colorObj = new THREE.Color(this.currentTube.color);
        this.currentTube.outer.material.color.copy(colorObj);
        this.currentTube.inner.material.color.copy(colorObj);
        
        // Update position to keep bottom at y=0
        this.currentTube.group.position.y = this.currentTube.height / 2;
    }
    
    update() {
        // Update any animations or controls here
        if (this.controls) {
            this.controls.update();
        }
        this.renderer.render(this.scene, this.camera);
    }
    
    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
}
