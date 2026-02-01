from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Tarea(BaseModel):
    tarea: str

@app.post("/consejo")
def generar_consejo(data: Tarea):
    t = data.tarea.lower()

    if "estudio" in t or "estudiar" in t:
        consejo = "Estudia en bloques cortos y usa resúmenes."
    elif "trabajo" in t:
        consejo = "Prioriza lo importante y evita interrupciones."
    elif "salud" in t or "gimnasio" in t:
        consejo = "Mantén una rutina constante y cuida la hidratación."
    elif "compras" in t:
        consejo = "Haz una lista previa para ahorrar tiempo."
    elif "hogar" in t:
        consejo = "Divide la tarea en pasos pequeños."
    else:
        consejo = "Organiza bien el tiempo y establece un objetivo claro."

    return {"consejo": consejo}