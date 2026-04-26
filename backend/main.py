import cv2
import time
import json
import asyncio
from fastapi import FastAPI, WebSocket, Request
from fastapi.responses import StreamingResponse
from ai_engine import AIEngine
import uvicorn

app = FastAPI()
ai = AIEngine()

# Shared state to track latest detections for the WebSocket
latest_detections = []

def generate_frames():
    # camera = cv2.VideoCapture(0) # Use webcam
    # For a battlefield surveillance demo, a sample video would be better.
    # If no camera or video, we'll generate noise/simulated frames.
    
    # Check if a camera/video is available
    cap = cv2.VideoCapture(0)
    static_img = None
    if not cap.isOpened():
        print("Camera not found. Using static image fallback.")
        # Create a dark gray frame with noise
        static_img = np.zeros((480, 640, 3), dtype=np.uint8) + 30
        cv2.putText(static_img, "SIGNAL LOST - RECONNECTING...", (150, 240), 
                    cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 255), 2)
    
    while True:
        if cap.isOpened():
            success, frame = cap.read()
            if not success: cap.set(cv2.CAP_PROP_POS_FRAMES, 0); continue
        else:
            frame = static_img.copy()
            # Random static noise
            noise = np.random.randint(0, 50, (480, 640, 3), dtype='uint8')
            frame = cv2.add(frame, noise)
            time.sleep(0.1) # Simulate FPS status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status status (truncated output)
            
        # Process frame
        processed_frame, detections = ai.process_frame(frame)
        
        # Store detections globally for the websocket
        global latest_detections
        latest_detections = detections
        
        # Encode for HTTP Streaming
        ret, buffer = cv2.imencode('.jpg', processed_frame)
        frame_bytes = buffer.tobytes()
        
        yield (b'--frame\r\n'
               b'Content-Type: image/jpeg\r\n\r\n' + frame_bytes + b'\r\n')
               
        # Small delay to keep it smooth and not max out CPU
        # time.sleep(0.01)

@app.get("/video_feed")
async def video_feed():
    return StreamingResponse(generate_frames(), media_type="multipart/x-mixed-replace; boundary=frame")

@app.websocket("/ws/events")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            # Send latest detections to the frontend for the event log
            if latest_detections:
                msg = {
                    "timestamp": time.time(),
                    "detections": latest_detections
                }
                await websocket.send_text(json.dumps(msg))
            await asyncio.sleep(0.5) # Poll every 500ms
    except Exception as e:
        print(f"WS Error: {e}")
    finally:
        await websocket.close()

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
