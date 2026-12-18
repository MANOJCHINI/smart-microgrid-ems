# from fastapi import FastAPI
# from fastapi.middleware.cors import CORSMiddleware
# import os

# from app.database import init_db
# from app.api import dashboard, predictions, simulation, analytics

# app = FastAPI(
#     title="Smart Microgrid Energy Management System API",
#     description="Backend services for Load/Solar prediction and Rule-based EMS optimization.",
#     version="1.0.0"
# )

# # CORS setup for local React development
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["http://localhost:5173",
#         "http://127.0.0.1:5173",
#         "https://smart-microgrid-ems-iinl.vercel.app"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # Initialize database on startup
# @app.on_event("startup")
# def startup_event():
#     init_db()
#     print("Database & Services initialized.")

# # Include routers
# app.include_router(dashboard.router, prefix="/api", tags=["Dashboard"])
# app.include_router(predictions.router, prefix="/api", tags=["Predictions"])
# app.include_router(simulation.router, prefix="/api", tags=["Simulation"])
# app.include_router(analytics.router, prefix="/api", tags=["Analytics"])

# @app.get("/")
# def read_root():
#     return {
#         "status": "Online",
#         "system": "Smart Microgrid Energy Management System",
#         "version": "1.0.0",
#         "docs": "/docs"
#     }

# if __name__ == "__main__":
#     import uvicorn
#     uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)


from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import init_db
from app.api import dashboard, predictions, simulation, analytics

app = FastAPI(
    title="Smart Microgrid Energy Management System API",
    description="Backend services for Load/Solar prediction and Rule-based EMS optimization.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://smart-microgrid-ems-iinl.vercel.app",
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup_event():
    init_db()
    print("Database & Services initialized.")

app.include_router(dashboard.router, prefix="/api", tags=["Dashboard"])
app.include_router(predictions.router, prefix="/api", tags=["Predictions"])
app.include_router(simulation.router, prefix="/api", tags=["Simulation"])
app.include_router(analytics.router, prefix="/api", tags=["Analytics"])

@app.get("/")
def read_root():
    return {
        "status": "Online",
        "system": "Smart Microgrid Energy Management System",
        "version": "1.0.0",
        "docs": "/docs"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)