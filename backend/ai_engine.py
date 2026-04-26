from ultralytics import YOLO
import cv2
from hud import TacticalHUD

class AIEngine:
    def __init__(self, model_name='yolov8n.pt'):
        # YOLOv8n is small and fast, perfect for a demo.
        # It's an official Ultralytics model that will be downloaded on first run.
        self.model = YOLO(model_name)
        # Class list: COCO dataset. Drones are not explicit but 'bird' and 'airplane' can be proxies.
        # For a professional system, we would fine-tune on drone specific dataset.
        # I'll simulate a drone class mapping from 'bird' or 'airplane' to 'UAV/Drone' for the demo.
        self.simulated_drone_classes = [4, 14, 15, 16] # bird, bird, bird etc.
        self.hud = None

    def process_frame(self, frame):
        if self.hud is None:
            self.hud = TacticalHUD(frame.shape[1], frame.shape[0])
            
        results = self.model(frame, verbose=False)
        detections = []
        
        for r in results:
            boxes = r.boxes
            for box in boxes:
                cls_id = int(box.cls[0])
                label = self.model.names[cls_id]
                conf = float(box.conf[0])
                
                # Mock high-priority if it's a simulated drone or any specific threat
                # Drones: UAV, Quadcopter etc.
                # In COCO: airplane (4), bird (14)
                if cls_id in [4, 14]:
                    label = "UAV-Intruder"
                else:
                    label = self.model.names[cls_id]
                    
                detections.append({
                    'bbox': box.xyxy[0].tolist(),
                    'label': label,
                    'conf': conf
                })
        
        frame_with_hud = self.hud.apply(frame, detections)
        return frame_with_hud, detections
