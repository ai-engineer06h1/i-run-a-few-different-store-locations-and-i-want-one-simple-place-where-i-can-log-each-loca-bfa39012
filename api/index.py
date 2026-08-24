from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
import os
import psycopg2

app = FastAPI()

DATABASE_URL = os.environ['DATABASE_URL']

class SaleEntry(BaseModel):
    store: str
    sales: float
    date: str

@app.get('/api/sales', response_model=List[SaleEntry])
async def get_sales():
    try:
        connection = psycopg2.connect(DATABASE_URL)
        cursor = connection.cursor()
        cursor.execute('SELECT store, sales, date FROM sales ORDER BY store;')
        sales = cursor.fetchall()
        return [SaleEntry(store=row[0], sales=row[1], date=row[2]) for row in sales]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cursor.close()
        connection.close()

@app.post('/api/sales/add')
async def add_sales(entry: SaleEntry):
    try:
        connection = psycopg2.connect(DATABASE_URL)
        cursor = connection.cursor()
        cursor.execute('INSERT INTO sales (store, sales, date) VALUES (%s, %s, %s)', (entry.store, entry.sales, entry.date))
        connection.commit()
        return {'detail': 'Sales entry added successfully.'}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cursor.close()
        connection.close()