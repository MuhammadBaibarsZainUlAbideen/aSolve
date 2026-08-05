import numpy as np
from backend.data_base import stroing_embedings,stroing_question,printing_crumbs_embeddings
import uuid
def to_blob(vector):
    return np.array(vector, dtype=np.float32).tobytes()

async def stroing_question_and_embedding(user_id,Question, fact, topic, sub_topic, confidence,concept_embeding,fact_embeding):
    random_id = str(uuid.uuid4())
    print(f"[crumbs] stroing_question_and_embedding | crumb_id={random_id} | user={user_id} | topic={topic} | sub_topic={sub_topic}")
    try:
        await stroing_question(random_id, user_id, Question, fact, topic, sub_topic, confidence)
        await stroing_embedings(random_id, concept_embeding, fact_embeding)
        print(f"[crumbs] stroing_question_and_embedding: DONE crumb_id={random_id}")
    except Exception as e:
        print("Error storing data:", e)
        raise

def cosine_similarity():
    pass
async def is_duplicate(user_id, new_question_embedding, new_fact_embedding, threshold=0.85):
    rows = await printing_crumbs_embeddings(user_id,new_question_embedding,new_fact_embedding)  

    return rows
