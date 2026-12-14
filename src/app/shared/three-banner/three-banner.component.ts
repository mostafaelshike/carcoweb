import { Component, ElementRef, OnInit, OnDestroy, ViewChild, AfterViewInit } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-three-banner',
  templateUrl: './three-banner.component.html',
  styleUrls: ['./three-banner.component.css']
})
export class ThreeBannerComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('canvas3d', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  selectedColor = '#2563EB'; // Default Ocean Blue / Primary
  availableColors = [
    { nameKey: 'banner3d.colorBlue', hex: '#2563EB' },
    { nameKey: 'banner3d.colorRed', hex: '#DC2626' },
    { nameKey: 'banner3d.colorSilver', hex: '#64748B' },
    { nameKey: 'banner3d.colorDark', hex: '#1E293B' }
  ];

  private animId: number = 0;
  private rotX: number = 0.25;
  private rotY: number = -0.4;
  private targetRotY: number = -0.4;
  private targetRotX: number = 0.25;
  private isDragging: boolean = false;
  private previousMouseX: number = 0;
  private previousMouseY: number = 0;
  private time: number = 0;

  constructor(public translationService: TranslationService) {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.initCanvas();
  }

  ngOnDestroy(): void {
    if (this.animId) {
      cancelAnimationFrame(this.animId);
    }
  }

  selectColor(hex: string): void {
    this.selectedColor = hex;
  }

  private initCanvas(): void {
    const canvas = this.canvasRef.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth || 600;
        canvas.height = parent.clientHeight || 380;
      }
    };
    resize();
    window.addEventListener('resize', resize);

    // Mouse interactive drag logic
    canvas.addEventListener('mousedown', (e) => {
      this.isDragging = true;
      this.previousMouseX = e.clientX;
      this.previousMouseY = e.clientY;
    });

    window.addEventListener('mousemove', (e) => {
      if (this.isDragging) {
        const deltaX = e.clientX - this.previousMouseX;
        const deltaY = e.clientY - this.previousMouseY;
        this.targetRotY += deltaX * 0.008;
        this.targetRotX = Math.max(-0.2, Math.min(0.6, this.targetRotX + deltaY * 0.005));
        this.previousMouseX = e.clientX;
        this.previousMouseY = e.clientY;
      }
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });

    // Touch events for mobile
    canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length > 0) {
        this.isDragging = true;
        this.previousMouseX = e.touches[0].clientX;
        this.previousMouseY = e.touches[0].clientY;
      }
    });

    window.addEventListener('touchmove', (e) => {
      if (this.isDragging && e.touches.length > 0) {
        const deltaX = e.touches[0].clientX - this.previousMouseX;
        const deltaY = e.touches[0].clientY - this.previousMouseY;
        this.targetRotY += deltaX * 0.008;
        this.targetRotX = Math.max(-0.2, Math.min(0.6, this.targetRotX + deltaY * 0.005));
        this.previousMouseX = e.touches[0].clientX;
        this.previousMouseY = e.touches[0].clientY;
      }
    });

    window.addEventListener('touchend', () => {
      this.isDragging = false;
    });

    // 3D Render Loop
    const render = () => {
      this.time += 0.015;
      if (!this.isDragging) {
        this.targetRotY += 0.003; // Gentle auto orbit
      }
      this.rotX += (this.targetRotX - this.rotX) * 0.08;
      this.rotY += (this.targetRotY - this.rotY) * 0.08;

      this.draw3dScene(ctx, canvas.width, canvas.height);
      this.animId = requestAnimationFrame(render);
    };

    render();
  }

  private draw3dScene(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2 + 20;

    // Draw soft gradient background
    const bgGradient = ctx.createRadialGradient(cx, cy - 30, 20, cx, cy, w * 0.6);
    bgGradient.addColorStop(0, 'rgba(241, 245, 249, 0.9)');
    bgGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, w, h);

    // Render 3D Perspective Grid Platform
    ctx.save();
    ctx.translate(cx, cy);

    // Floor Shadow & Glow
    const shadowGrad = ctx.createRadialGradient(0, 40, 10, 0, 40, 220);
    shadowGrad.addColorStop(0, 'rgba(15, 23, 42, 0.25)');
    shadowGrad.addColorStop(0.5, 'rgba(15, 23, 42, 0.08)');
    shadowGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(0, 45, 190, 65, 0, 0, Math.PI * 2);
    ctx.fill();

    // Floor 3D Grid Rings
    ctx.lineWidth = 1;
    for (let r = 50; r <= 200; r += 50) {
      ctx.strokeStyle = `rgba(203, 213, 225, ${0.4 - r * 0.0015})`;
      ctx.beginPath();
      ctx.ellipse(0, 45, r, r * 0.35, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 3D Luxury Sports Car Polygon Wireframe Projection
    const cosY = Math.cos(this.rotY);
    const sinY = Math.sin(this.rotY);
    const cosX = Math.cos(this.rotX);
    const sinX = Math.sin(this.rotX);

    const project = (x: number, y: number, z: number) => {
      // Rotate Y
      const rx = x * cosY - z * sinY;
      const rz = x * sinY + z * cosY;
      // Rotate X
      const ry = y * cosX - rz * sinX;
      const rz2 = y * sinX + rz * cosX;

      const perspective = 420 / (420 + rz2);
      return {
        px: rx * perspective,
        py: -ry * perspective,
        scale: perspective,
        depth: rz2
      };
    };

    // Define 3D Sports Coupe Geometry (Vertices)
    const vertices = [
      // Chassis Base (0..3)
      [-130, -5, -60], [130, -5, -60], [130, -5, 60], [-130, -5, 60],
      // Body Beltline (4..7)
      [-140, 22, -58], [140, 18, -58], [140, 18, 58], [-140, 22, 58],
      // Hood Front (8..9)
      [110, 26, -45], [110, 26, 45],
      // Roof Canopy (10..13)
      [-40, 62, -42], [45, 60, -42], [45, 60, 42], [-40, 62, 42],
      // Windshield Base (14..15)
      [55, 34, -48], [55, 34, 48],
      // Rear Glass Base (16..17)
      [-70, 32, -48], [-70, 32, 48]
    ];

    const proj = vertices.map(v => project(v[0], v[1], v[2]));

    // Draw Main Body Faces with Metallic Color
    const drawQuad = (p1: any, p2: any, p3: any, p4: any, opacity: number, isRoof = false) => {
      ctx.beginPath();
      ctx.moveTo(p1.px, p1.py);
      ctx.lineTo(p2.px, p2.py);
      ctx.lineTo(p3.px, p3.py);
      ctx.lineTo(p4.px, p4.py);
      ctx.closePath();

      const grad = ctx.createLinearGradient(p1.px, p1.py, p3.px, p3.py);
      grad.addColorStop(0, this.selectedColor);
      grad.addColorStop(1, isRoof ? '#0F172A' : '#1E293B');

      ctx.fillStyle = grad;
      ctx.globalAlpha = opacity;
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    };

    ctx.globalAlpha = 1;

    // Body Panels Rendering
    // Side Panels
    drawQuad(proj[0], proj[1], proj[5], proj[4], 0.95);
    drawQuad(proj[3], proj[2], proj[6], proj[7], 0.95);
    // Hood Panel
    drawQuad(proj[5], proj[8], proj[9], proj[6], 0.98);
    // Roof Panel
    drawQuad(proj[10], proj[11], proj[12], proj[13], 0.9, true);
    // Windshield Glass
    drawQuad(proj[14], proj[11], proj[12], proj[15], 0.65, true);
    // Rear Glass
    drawQuad(proj[16], proj[10], proj[13], proj[17], 0.65, true);

    // 3D Wheels Rendering
    const wheels = [
      [-75, 5, -58], [80, 5, -58],
      [-75, 5, 58], [80, 5, 58]
    ];

    wheels.forEach(wPos => {
      const wp = project(wPos[0], wPos[1], wPos[2]);
      const radius = 20 * wp.scale;

      ctx.save();
      ctx.translate(wp.px, wp.py);
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();

      // Alloy Rim
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 2.5 * wp.scale;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.62, 0, Math.PI * 2);
      ctx.stroke();

      // Spokes
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 3) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a + this.time) * radius * 0.6, Math.sin(a + this.time) * radius * 0.6);
        ctx.stroke();
      }
      ctx.restore();
    });

    // Front Headlight Beam
    const frontPoint = project(140, 18, 0);
    ctx.save();
    ctx.translate(frontPoint.px, frontPoint.py);
    const lightGrad = ctx.createRadialGradient(25, 0, 2, 80, 0, 70);
    lightGrad.addColorStop(0, 'rgba(59, 130, 246, 0.8)');
    lightGrad.addColorStop(0.6, 'rgba(59, 130, 246, 0.15)');
    lightGrad.addColorStop(1, 'rgba(59, 130, 246, 0)');
    ctx.fillStyle = lightGrad;
    ctx.beginPath();
    ctx.arc(25, 0, 75, -0.4, 0.4);
    ctx.lineTo(0, 0);
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }
}
