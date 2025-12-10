// Realistic Plan Animation - Fixed Complete Display
class PlanAnimation {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.animationFrame = null;
        this.progress = 0;
        this.drawingComplete = false;
        this.phase = 0;
        this.showCompletePlan = false;
        
        this.init();
    }
    
    init() {
        this.createCanvas();
        this.startAnimation();
    }
    
    createCanvas() {
        const container = document.getElementById('plan-animation');
        if (!container) return;
        
        this.canvas = document.createElement('canvas');
        this.canvas.className = 'plan-canvas';
        container.appendChild(this.canvas);
        
        this.canvas.width = container.offsetWidth;
        this.canvas.height = container.offsetHeight;
        
        this.ctx = this.canvas.getContext('2d');
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';
        this.ctx.textBaseline = 'middle';
    }
    
    startAnimation() {
        if (!this.ctx) return;
        
        const animate = () => {
            this.clearCanvas();
            
            if (this.showCompletePlan) {
                // Show complete plan for 3 seconds
                this.drawCompletePlan();
            } else {
                // Show animated progression
                this.drawAnimatedPlan();
            }
            
            this.updateAnimationState();
            
            this.animationFrame = requestAnimationFrame(animate);
        };
        
        animate();
    }
    
    updateAnimationState() {
        if (!this.drawingComplete) {
            this.progress += 0.01;
            
            if (this.phase === 0 && this.progress >= 0.3) {
                this.phase = 1;
                this.progress = 0;
            } else if (this.phase === 1 && this.progress >= 0.3) {
                this.phase = 2;
                this.progress = 0;
            } else if (this.phase === 2 && this.progress >= 0.3) {
                this.phase = 3;
                this.progress = 0;
            } else if (this.phase === 3 && this.progress >= 0.3) {
                this.drawingComplete = true;
                this.showCompletePlan = true;
                setTimeout(() => {
                    this.showCompletePlan = false;
                    this.drawingComplete = false;
                    this.phase = 0;
                    this.progress = 0;
                }, 3000);
            }
        }
    }
    
    drawAnimatedPlan() {
        const width = this.canvas.width;
        const height = this.canvas.height;
        const progress = this.progress / 0.3; // Normalize progress for current phase
        
        const houseX = width * 0.15;
        const houseY = height * 0.2;
        const houseWidth = width * 0.7;
        const houseHeight = height * 0.6;
        
        // Always draw completed phases
        if (this.phase >= 0) this.drawStructure(1, houseX, houseY, houseWidth, houseHeight);
        if (this.phase >= 1) this.drawWalls(1, houseX, houseY, houseWidth, houseHeight);
        if (this.phase >= 2) this.drawFeatures(1, houseX, houseY, houseWidth, houseHeight);
        
        // Draw current phase with animation
        switch (this.phase) {
            case 0:
                this.drawStructure(progress, houseX, houseY, houseWidth, houseHeight);
                break;
            case 1:
                this.drawWalls(progress, houseX, houseY, houseWidth, houseHeight);
                break;
            case 2:
                this.drawFeatures(progress, houseX, houseY, houseWidth, houseHeight);
                break;
            case 3:
                this.drawAnnotations(progress, houseX, houseY, houseWidth, houseHeight);
                break;
        }
    }
    
    drawCompletePlan() {
        const width = this.canvas.width;
        const height = this.canvas.height;
        
        const houseX = width * 0.15;
        const houseY = height * 0.2;
        const houseWidth = width * 0.7;
        const houseHeight = height * 0.6;
        
        this.drawStructure(1, houseX, houseY, houseWidth, houseHeight);
        this.drawWalls(1, houseX, houseY, houseWidth, houseHeight);
        this.drawFeatures(1, houseX, houseY, houseWidth, houseHeight);
        this.drawAnnotations(1, houseX, houseY, houseWidth, houseHeight);
    }
    
    clearCanvas() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw architectural grid
        this.ctx.strokeStyle = 'rgba(201, 163, 74, 0.1)';
        this.ctx.lineWidth = 1;
        
        for (let x = 0; x <= this.canvas.width; x += 20) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvas.height);
            this.ctx.stroke();
        }
        
        for (let y = 0; y <= this.canvas.height; y += 20) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvas.width, y);
            this.ctx.stroke();
        }
    }
    
    drawStructure(progress, x, y, width, height) {
        const ctx = this.ctx;
        
        // Draw main outline
        ctx.strokeStyle = '#C9A34A';
        ctx.lineWidth = 3;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#C9A34A';
        
        this.drawAnimatedRectangle(x, y, width, height, progress);
        ctx.shadowBlur = 0;
    }
    
    drawWalls(progress, x, y, width, height) {
        const ctx = this.ctx;
        ctx.strokeStyle = 'rgba(201, 163, 74, 0.9)';
        ctx.lineWidth = 2.5;
        
        // Living room wall
        if (progress >= 0.2) {
            ctx.beginPath();
            ctx.moveTo(x + width * 0.4, y);
            ctx.lineTo(x + width * 0.4, y + height * 0.4);
            ctx.stroke();
        }
        
        // Kitchen wall
        if (progress >= 0.4) {
            ctx.beginPath();
            ctx.moveTo(x, y + height * 0.4);
            ctx.lineTo(x + width * 0.4, y + height * 0.4);
            ctx.stroke();
        }
        
        // Bedroom wall
        if (progress >= 0.6) {
            ctx.beginPath();
            ctx.moveTo(x + width * 0.4, y + height * 0.4);
            ctx.lineTo(x + width, y + height * 0.4);
            ctx.stroke();
        }
        
        // Bathroom wall
        if (progress >= 0.8) {
            ctx.beginPath();
            ctx.moveTo(x + width * 0.7, y + height * 0.4);
            ctx.lineTo(x + width * 0.7, y + height * 0.6);
            ctx.stroke();
        }
    }
    
    drawFeatures(progress, x, y, width, height) {
        const ctx = this.ctx;
        
        // Kitchen counter
        if (progress >= 0.3) {
            ctx.fillStyle = 'rgba(201, 163, 74, 0.4)';
            ctx.strokeStyle = 'rgba(201, 163, 74, 0.8)';
            ctx.lineWidth = 1;
            
            ctx.fillRect(x + width * 0.05, y + height * 0.35, width * 0.3, height * 0.08);
            ctx.strokeRect(x + width * 0.05, y + height * 0.35, width * 0.3, height * 0.08);
            
            ctx.fillRect(x + width * 0.05, y + height * 0.35, width * 0.08, height * 0.2);
            ctx.strokeRect(x + width * 0.05, y + height * 0.35, width * 0.08, height * 0.2);
        }
        
        // Furniture
        if (progress >= 0.6) {
            // Sofa
            ctx.fillRect(x + width * 0.45, y + height * 0.1, width * 0.2, height * 0.12);
            ctx.strokeRect(x + width * 0.45, y + height * 0.1, width * 0.2, height * 0.12);
            
            // Bed
            ctx.fillRect(x + width * 0.1, y + height * 0.5, width * 0.25, height * 0.18);
            ctx.strokeRect(x + width * 0.1, y + height * 0.5, width * 0.25, height * 0.18);
            
            // Dining table
            ctx.beginPath();
            ctx.arc(x + width * 0.7, y + height * 0.25, width * 0.06, 0, 2 * Math.PI);
            ctx.fill();
            ctx.stroke();
        }
        
        // Doors
        if (progress >= 0.9) {
            ctx.strokeStyle = 'rgba(201, 163, 74, 0.7)';
            ctx.lineWidth = 2;
            
            // Living room door
            this.drawDoor(x + width * 0.4, y + height * 0.4, 20, true);
            // Bedroom door
            this.drawDoor(x + width * 0.7, y + height * 0.4, 18, false);
        }
    }
    
    drawAnnotations(progress, x, y, width, height) {
        const ctx = this.ctx;
        
        ctx.fillStyle = '#C9A34A';
        ctx.strokeStyle = 'rgba(201, 163, 74, 0.5)';
        ctx.lineWidth = 1;
        ctx.font = '10px Inter, sans-serif';
        ctx.textAlign = 'center';
        
        // Room labels
        if (progress >= 0.3) {
            ctx.fillText('LIVING ROOM', x + width * 0.2, y + height * 0.2);
            ctx.fillText('KITCHEN', x + width * 0.15, y + height * 0.3);
            ctx.fillText('DINING', x + width * 0.7, y + height * 0.2);
            ctx.fillText('BEDROOM', x + width * 0.2, y + height * 0.6);
            ctx.fillText('BATHROOM', x + width * 0.8, y + height * 0.5);
        }
        
        // Dimension lines
        if (progress >= 0.6) {
            this.drawDimensionLine(x, y - 30, x + width, y - 30, '12.5m');
            this.drawDimensionLine(x - 30, y, x - 30, y + height, '8.2m');
        }
        
        // Room dimensions and scale
        if (progress >= 0.9) {
            ctx.font = '9px Inter, sans-serif';
            ctx.fillText('4.2m × 3.8m', x + width * 0.2, y + height * 0.1);
            ctx.fillText('3.5m × 2.8m', x + width * 0.15, y + height * 0.25);
            ctx.fillText('4.0m × 3.5m', x + width * 0.2, y + height * 0.7);
            
            this.drawScaleIndicator(x + width - 80, y + height + 20);
        }
    }
    
    drawDimensionLine(x1, y1, x2, y2, label) {
        const ctx = this.ctx;
        
        // Dimension line
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        
        // Arrowheads
        const angle = Math.atan2(y2 - y1, x2 - x1);
        this.drawArrowhead(x1, y1, angle + Math.PI, 8);
        this.drawArrowhead(x2, y2, angle, 8);
        
        // Dimension label
        const labelX = (x1 + x2) / 2;
        const labelY = (y1 + y2) / 2;
        
        // Background for readability
        ctx.fillStyle = 'rgba(10, 10, 10, 0.8)';
        ctx.fillRect(labelX - 15, labelY - 8, 30, 16);
        
        ctx.fillStyle = '#C9A34A';
        ctx.fillText(label, labelX, labelY);
    }
    
    drawArrowhead(x, y, angle, size) {
        const ctx = this.ctx;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-size, -size/2);
        ctx.lineTo(-size, size/2);
        ctx.closePath();
        ctx.fillStyle = '#C9A34A';
        ctx.fill();
        
        ctx.restore();
    }
    
    drawDoor(x, y, size, horizontal) {
        const ctx = this.ctx;
        
        ctx.beginPath();
        if (horizontal) {
            ctx.moveTo(x, y);
            ctx.lineTo(x + size, y);
        } else {
            ctx.moveTo(x, y);
            ctx.lineTo(x, y + size);
        }
        ctx.stroke();
        
        // Door swing arc
        ctx.beginPath();
        if (horizontal) {
            ctx.arc(x, y, size * 0.6, 0, Math.PI / 2);
        } else {
            ctx.arc(x, y, size * 0.6, -Math.PI / 2, 0);
        }
        ctx.stroke();
    }
    
    drawScaleIndicator(x, y) {
        const ctx = this.ctx;
        const scaleLength = 100;
        
        // Scale bar
        ctx.strokeStyle = '#C9A34A';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + scaleLength, y);
        ctx.stroke();
        
        // Scale label
        ctx.fillStyle = '#C9A34A';
        ctx.font = '10px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SCALE: 1:100', x + scaleLength/2, y + 20);
        
        // Measurement ticks
        ctx.beginPath();
        ctx.moveTo(x, y - 5);
        ctx.lineTo(x, y + 5);
        ctx.moveTo(x + scaleLength, y - 5);
        ctx.lineTo(x + scaleLength, y + 5);
        ctx.stroke();
    }
    
    drawAnimatedRectangle(x, y, width, height, progress) {
        const ctx = this.ctx;
        const totalLength = (width + height) * 2;
        const drawnLength = totalLength * progress;
        
        ctx.beginPath();
        
        if (drawnLength <= width) {
            ctx.moveTo(x, y);
            ctx.lineTo(x + drawnLength, y);
        } else if (drawnLength <= width + height) {
            ctx.moveTo(x, y);
            ctx.lineTo(x + width, y);
            ctx.lineTo(x + width, y + (drawnLength - width));
        } else if (drawnLength <= width * 2 + height) {
            ctx.moveTo(x, y);
            ctx.lineTo(x + width, y);
            ctx.lineTo(x + width, y + height);
            ctx.lineTo(x + width - (drawnLength - width - height), y + height);
        } else {
            ctx.moveTo(x, y);
            ctx.lineTo(x + width, y);
            ctx.lineTo(x + width, y + height);
            ctx.lineTo(x, y + height);
            ctx.lineTo(x, y + height - (drawnLength - width * 2 - height));
        }
        
        ctx.stroke();
    }
    
    destroy() {
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
    }
}

// Initialize the fixed plan animation
document.addEventListener('DOMContentLoaded', function() {
    new PlanAnimation();
});