# Gerador de Vídeo Sincronizado com Batida (Python)

Backend em **Python + FastAPI** para receber imagens + áudio e gerar um vídeo MP4 de 60 segundos sincronizado com batidas.

## Endpoints
- `POST /generate` (multipart):
  - `audio`: ficheiro de áudio
  - `images`: lista de imagens
  - `options` (opcional): JSON serializado com `width`, `height`, `fps`, `duration_seconds`, `transition`, `beat_strategy`
- `GET /status/{job_id}`
- `GET /video/{job_id}`

## Execução
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## Testes
```bash
cd backend
PYTHONPATH=. pytest -q
```

## Arquitetura resumida
- API FastAPI recebe upload e cria `job_id`.
- `JobRegistry` enfileira processamento em `ThreadPoolExecutor`.
- `pipeline.render_video`:
  1. detecta batidas (librosa, com fallback uniforme);
  2. mapeia imagens por intervalos;
  3. gera arquivo concat do ffmpeg;
  4. codifica MP4 H.264 + AAC com duração alvo.
