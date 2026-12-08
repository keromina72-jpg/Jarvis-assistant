import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()
app = FastAPI(title='JARVIS API', version='1.0.0')
origins = [x.strip() for x in os.getenv('ALLOWED_ORIGINS','http://localhost:3000').split(',') if x.strip()]
app.add_middleware(CORSMiddleware, allow_origins=origins, allow_credentials=True, allow_methods=['*'], allow_headers=['*'])

class ChatRequest(BaseModel):
    message: str

@app.get('/health')
def health():
    return {'status':'ok','service':'jarvis-api'}

@app.post('/chat')
def chat(body: ChatRequest):
    key = os.getenv('OPENAI_API_KEY')
    if not key:
        return {'reply':'واجهة JARVIS متصلة بالخادم. أضف مفتاح OpenAI في إعدادات البيئة لتفعيل الذكاء الاصطناعي.'}
    client = OpenAI(api_key=key)
    response = client.responses.create(
        model='gpt-4.1-mini',
        instructions='أنت JARVIS، مساعد شخصي يتحدث باللهجة المصرية الواضحة والمهذبة. كن عملياً ومختصراً.',
        input=body.message
    )
    return {'reply': response.output_text}
