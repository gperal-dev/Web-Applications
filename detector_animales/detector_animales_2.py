from ultralytics import YOLO
import cv2
import tkinter as tk
from PIL import Image, ImageTk
import torch
from torchvision import transforms
from torchvision.models import resnet50
import requests

# Cargar modelo YOLOv8
model = YOLO("yolov8n.pt")

# Clases de animales a detectar
animales = {
    "dog", "cat", "bird", "horse", "sheep", "cow", "elephant", "zebra", "giraffe", "bear",
    "fish", "turtle", "rabbit", "frog", "deer", "monkey", "panda", "kangaroo", "fox", "crocodile"
}  # Agrega más si quieres

# Modelo de clasificación de especies exactas (usamos ResNet50 preentrenado)
species_model = resnet50(pretrained=True)
species_model.eval()  # Modo evaluación

# Transformaciones para adaptar la imagen al modelo de clasificación
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
])

# Cargar la lista de nombres de ImageNet
def cargar_nombres_imagenet():
    url = "https://raw.githubusercontent.com/pytorch/hub/master/imagenet_classes.txt"
    response = requests.get(url)
    return response.text.split("\n")

imagenet_classes = cargar_nombres_imagenet()

# Inicializar cámara
cap = cv2.VideoCapture(0)
captured_frame = None  # Imagen capturada

# Crear ventana de Tkinter
root = tk.Tk()
root.title("Detección de Animales")

# Función para cerrar la cámara y mostrar la imagen capturada
def mostrar_foto(image_path, especie):
    root.destroy()  # Cerrar la ventana principal

    img = cv2.imread(image_path)
    img = cv2.putText(img, f"Especie: {especie}", (20, 50),
                      cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 0), 2)

    cv2.imshow("Foto Capturada", img)
    cv2.waitKey(0)
    cv2.destroyAllWindows()

# Función para detectar la especie exacta
def detectar_especie(image_path):
    img = Image.open(image_path).convert("RGB")
    img = transform(img).unsqueeze(0)  # Convertir en tensor

    with torch.no_grad():
        outputs = species_model(img)  # Pasar la imagen por la red

    # Obtener la clase con mayor probabilidad
    _, predicted = outputs.max(1)
    especie_detectada = imagenet_classes[predicted.item()]  # Nombre real de la especie

    # Mostrar la imagen con los detalles de la especie
    mostrar_foto(image_path, especie_detectada)

# Función para capturar foto
def tomar_foto(event=None):  # Se activa con ENTER
    global captured_frame
    if captured_frame is not None:
        cv2.imwrite("foto.jpg", captured_frame)  # Guardar imagen
        cap.release()  # Cerrar la cámara
        detectar_especie("foto.jpg")  # Detectar la especie exacta

# Asignar la tecla ENTER para tomar la foto
root.bind("<Return>", tomar_foto)

# Función principal de detección
def detectar():
    global captured_frame
    ret, frame = cap.read()
    if not ret:
        return

    captured_frame = frame.copy()  # Guardar imagen para foto

    results = model(frame)

    for result in results:
        for box in result.boxes:
            x1, y1, x2, y2 = map(int, box.xyxy[0])
            label = result.names[int(box.cls[0])]
            confidence = box.conf[0].item()

            if label in animales and confidence > 0.80:
                cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 0), 2)
                cv2.putText(frame, f"{label} {confidence:.2f}", (x1, y1 - 10),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 0), 2)

    cv2.imshow("Detección de Animales", frame)

    root.after(10, detectar)  # Ejecutar cada 10ms

# Iniciar detección
detectar()
root.mainloop()

# Liberar recursos
cap.release()
cv2.destroyAllWindows()