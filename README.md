# Projeto Reiniciado: Backend Python para Vídeo Sincronizado com Música

Este repositório foi reiniciado para implementar o serviço descrito: geração de vídeo de **60 segundos** com imagens sincronizadas à batida de um áudio.

## Estrutura
- `backend/app/main.py`: API FastAPI (`/generate`, `/status/{job_id}`, `/video/{job_id}`)
- `backend/app/worker.py`: fila assíncrona simples com `ThreadPoolExecutor`
- `backend/app/beat.py`: detecção de batidas com fallback uniforme
- `backend/app/pipeline.py`: construção do pipeline e renderização com FFmpeg
- `backend/tests/`: testes unitários iniciais

## Arranque rápido
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
