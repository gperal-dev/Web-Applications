from ultralytics import YOLO
import cv2

# Cargar el modelo YOLOv8 pre-entrenado
model = YOLO("yolov8n.pt")  # Puedes cambiar a "yolov8s.pt" para más precisión

# Definir las clases de interés
animales = {"dog", "cat", "bird"}

# Iniciar captura de video en tiempo real (cámara web)
cap = cv2.VideoCapture(0)  # Usa 0 para cámara web, o pon un número diferente si tienes más cámaras

while cap.isOpened():
    ret, frame = cap.read()  # Leer un frame de la cámara
    if not ret:
        break  # Si no hay frame, salir del bucle

    # Realizar la detección de objetos con YOLO
    results = model(frame)

    # Dibujar cuadros y etiquetas en los animales detectados
    for result in results:
        for box in result.boxes:
            x1, y1, x2, y2 = map(int, box.xyxy[0])  # Obtener coordenadas del cuadro
            label = result.names[int(box.cls[0])]   # Nombre del objeto detectado
            confidence = box.conf[0].item()         # Confianza de detección

            if label in animales:  # Filtrar solo perros, gatos y pájaros
                cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 0), 2)  # Dibujar el rectángulo
                cv2.putText(frame, f"{label} {confidence:.2f}", (x1, y1 - 10),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 0), 2)  # Etiqueta con nombre y confianza

    # Mostrar la ventana con las detecciones
    cv2.imshow("Detección de Animales con YOLOv8", frame)

    # Presiona 'q' para salir
    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

# Liberar la cámara y cerrar ventanas
cap.release()
cv2.destroyAllWindows()
