import cv2
import numpy as np
import time

class TacticalHUD:
    def __init__(self, width, height):
        self.width = width
        self.height = height
        self.color_primary = (0, 255, 255)  # Cyan
        self.color_alert = (0, 0, 255)      # Red
        self.grid_size = 50
        self.start_time = time.time()

    def apply(self, frame, detections):
        # 1. Subtle Vignette
        # self._add_vignette(frame)
        
        # 2. Tactical Grid
        self._draw_grid(frame)
        
        # 3. Corner Brackets
        self._draw_corners(frame)
        
        # 4. Processing Detections
        for det in detections:
            bbox = det['bbox']
            label = det['label']
            conf = det['conf']
            is_drone = 'drone' in label.lower() or 'uav' in label.lower()
            
            color = self.color_alert if is_drone else self.color_primary
            self._draw_target_box(frame, bbox, label, conf, color)
            
        # 5. Telemetry / Status Bar
        self._draw_telemetry(frame)
        
        # 6. Scanning Line Effect
        self._draw_scan_line(frame)
        
        return frame

    def _draw_grid(self, frame):
        overlay = frame.copy()
        for x in range(0, self.width, self.grid_size):
            cv2.line(overlay, (x, 0), (x, self.height), (255, 255, 255), 1)
        for y in range(0, self.height, self.grid_size):
            cv2.line(overlay, (0, y), (self.width, y), (255, 255, 255), 1)
        
        cv2.addWeighted(overlay, 0.1, frame, 0.9, 0, frame)

    def _draw_corners(self, frame):
        l = 40
        t = 2
        # Top-Left
        cv2.line(frame, (20, 20), (20+l, 20), self.color_primary, t)
        cv2.line(frame, (20, 20), (20, 20+l), self.color_primary, t)
        # Top-Right
        cv2.line(frame, (self.width-20, 20), (self.width-20-l, 20), self.color_primary, t)
        cv2.line(frame, (self.width-20, 20), (self.width-20, 20+l), self.color_primary, t)
        # Bottom-Left
        cv2.line(frame, (20, self.height-20), (20+l, self.height-20), self.color_primary, t)
        cv2.line(frame, (20, self.height-20), (20, self.height-20-l), self.color_primary, t)
        # Bottom-Right
        cv2.line(frame, (self.width-20, self.height-20), (self.width-20-l, self.height-20), self.color_primary, t)
        cv2.line(frame, (self.width-20, self.height-20), (self.width-20, self.height-20-l), self.color_primary, t)

    def _draw_target_box(self, frame, bbox, label, conf, color):
        x1, y1, x2, y2 = map(int, bbox)
        
        # Draw Bounding Box (Corners only for tactical look)
        l = 15
        t = 2
        cv2.line(frame, (x1, y1), (x1+l, y1), color, t)
        cv2.line(frame, (x1, y1), (x1, y1+l), color, t)
        cv2.line(frame, (x2, y1), (x2-l, y1), color, t)
        cv2.line(frame, (x2, y1), (x2, y1+l), color, t)
        cv2.line(frame, (x1, y2), (x1+l, y2), color, t)
        cv2.line(frame, (x1, y2), (x1, y2-l), color, t)
        cv2.line(frame, (x2, y2), (x2-l, y2), color, t)
        cv2.line(frame, (x2, y2), (x2, y2-l), color, t)

        # Label
        text = f"{label.upper()} [{int(conf*100)}%]"
        cv2.putText(frame, text, (x1, y1-10), cv2.FONT_HERSHEY_SIMPLEX, 0.5, color, 1)
        
        # Crosshair in middle
        cx, cy = (x1+x2)//2, (y1+y2)//2
        cv2.line(frame, (cx-5, cy), (cx+5, cy), color, 1)
        cv2.line(frame, (cx, cy-5), (cx, cy+5), color, 1)

    def _draw_telemetry(self, frame):
        elapsed = int(time.time() - self.start_time)
        status_text = f"SYSTEM: ACTIVE | UPTIME: {elapsed}s | SENSORS: ONLINE"
        cv2.rectangle(frame, (20, self.height-60), (self.width-20, self.height-30), (0,0,0), -1)
        cv2.putText(frame, status_text, (40, self.height-45), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (0, 255, 0), 1)

    def _draw_scan_line(self, frame):
        line_y = int((time.time() * 150) % self.height)
        overlay = frame.copy()
        cv2.line(overlay, (0, line_y), (self.width, line_y), self.color_primary, 1)
        cv2.addWeighted(overlay, 0.3, frame, 0.7, 0, frame)
