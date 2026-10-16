from typing import List

from fastapi import APIRouter, HTTPException, status, Request
from sqlalchemy import select
import logging

from app.db.database import get_db
from app.schemas.payment_schema import PaymentMethod as PaymentMethodSchema, PaymentMethodResponse
from app.models.payments import PaymentMethod
from app.main import limiter
from app.auth import CurrentUser

router = APIRouter(prefix="/api/v1/payment/method", tags=["PaymentMethod"])
logger = logging.getLogger(name=__name__)


@router.post("/", status_code=status.HTTP_201_CREATED)
@limiter.limit("2/minute")
async def add_payment_method(request: Request, payment_method: PaymentMethodSchema):
    async with get_db() as db:
        result = await db.execute(select(PaymentMethod).where(PaymentMethod.method == payment_method.name))
        existing_guest = result.scalars().all()

        if not existing_guest:

            try:
                new_method = PaymentMethod(method=payment_method.name)

                db.add(new_method)

                await db.commit()

                await db.refresh(new_method)

                logger.info("Payment Method Created")

                return {"message": "Payment Method Created Successfully"}

            except Exception:

                logger.exception("Error Adding Method to Database")

                raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Server Error")

        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="The Method already exists")


@router.get("/", status_code=status.HTTP_200_OK, response_model=List[PaymentMethodResponse])
@limiter.limit("5/minute")
async def get_payment_method(request: Request):

    async with get_db() as db:

        result = await db.execute(select(PaymentMethod))

        existing_methods = result.scalars().all()

        return existing_methods