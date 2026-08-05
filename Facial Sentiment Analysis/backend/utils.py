import cv2
import numpy as np
from PIL import Image
import io

def process_image(image_bytes):
    """
    Process an uploaded image to the format expected by the FER model.
    The model expects a 48x48 grayscale image, normalized to [0, 1].
    """
    # Convert bytes to PIL Image
    image = Image.open(io.BytesIO(image_bytes)).convert('RGB')
    
    # Convert PIL Image to OpenCV format (numpy array)
    open_cv_image = np.array(image) 
    
    # Convert RGB to BGR 
    open_cv_image = open_cv_image[:, :, ::-1].copy()
    
    # Convert to grayscale
    gray = cv2.cvtColor(open_cv_image, cv2.COLOR_BGR2GRAY)
    
    # Load face cascade with fallback
    faces = []
    try:
        if hasattr(cv2, 'CascadeClassifier'):
            face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
            faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=4, minSize=(30, 30))
    except Exception as e:
        pass # Fallback to whole image if detection fails or is missing
    
    if len(faces) == 0:
        # If no face detected or classifier missing, resize the whole image
        roi_gray = cv2.resize(gray, (48, 48))
    else:
        # Get the first face detected
        x, y, w, h = faces[0]
        roi_gray = gray[y:y+h, x:x+w]
        roi_gray = cv2.resize(roi_gray, (48, 48))
        
    # Normalize pixel values
    roi_gray = roi_gray / 255.0
    
    # Expand dimensions to match model input shape (1, 48, 48, 1)
    roi_gray = np.expand_dims(roi_gray, axis=0)
    roi_gray = np.expand_dims(roi_gray, axis=-1)
    
    return roi_gray
