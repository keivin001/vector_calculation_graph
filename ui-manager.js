export class UIManager {
    constructor(tubeVisualizer) {
        this.tubeVisualizer = tubeVisualizer;
        this.initializeControls();
        this.setupEventListeners();
    }
    
    initializeControls() {
        // Set initial values
        document.getElementById('width').value = 1;
        document.getElementById('height').value = 1;
        document.getElementById('length').value = 5;
        document.getElementById('thickness').value = 0.2;
        document.getElementById('color').value = '#3498db';
        
        // Update display values
        this.updateDisplay('width', 1);
        this.updateDisplay('height', 1);
        this.updateDisplay('length', 5);
        this.updateDisplay('thickness', 0.2);
    }
    
    setupEventListeners() {
        // Button events
        document.getElementById('addTube').addEventListener('click', () => {
            this.tubeVisualizer.addTube();
        });
        
        document.getElementById('removeTube').addEventListener('click', () => {
            this.tubeVisualizer.removeLastTube();
        });
        
        // Update tube properties when sliders change
        const updateTube = () => {
            this.tubeVisualizer.updateTubeProperties(this.getTubeProperties());
        };
        
        // Add event listeners for sliders
        ['width', 'height', 'length', 'thickness'].forEach(id => {
            const slider = document.getElementById(id);
            if (slider) {
                slider.addEventListener('input', (e) => {
                    const value = parseFloat(e.target.value);
                    this.updateDisplay(id, value);
                    updateTube();
                });
            }
        });
        
        // Color picker
        document.getElementById('color').addEventListener('input', updateTube);
        
        // Handle window resize
        window.addEventListener('resize', () => {
            if (this.tubeVisualizer.sceneManager) {
                this.tubeVisualizer.sceneManager.onWindowResize();
            }
        });
    }
    
    getTubeProperties() {
        return {
            width: parseFloat(document.getElementById('width').value),
            height: parseFloat(document.getElementById('height').value),
            length: parseFloat(document.getElementById('length').value),
            thickness: parseFloat(document.getElementById('thickness').value),
            color: document.getElementById('color').value
        };
    }
    
    updateDisplay(id, value) {
        const display = document.getElementById(id + 'Value');
        if (display) {
            display.textContent = value.toFixed(1);
        }
    }
}
