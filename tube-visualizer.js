import { SceneManager } from './scene-manager.js';
import { UIManager } from './ui-manager.js';

export class TubeVisualizer {
    constructor() {
        // Initialize managers
        this.sceneManager = new SceneManager();
        this.uiManager = new UIManager(this);
        
        // Initial tube
        this.addTube();
        
        // Start animation loop
        this.animate();
    }
    
    addTube() {
        const properties = this.uiManager.getTubeProperties();
        this.sceneManager.addTube(properties);
    }
    
    removeLastTube() {
        this.sceneManager.removeLastTube();
    }
    
    updateTubeProperties(properties) {
        this.sceneManager.updateCurrentTube(properties);
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        this.sceneManager.update();
    }
}
