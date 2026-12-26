from fastapi import APIRouter, status
import logging


from app.client.email_service import EmailService
from app.schemas.email_schema import EmailBase as EmailBaseSchema, TripEmailConfirmation, MembershipEmailConfirmation, \
    HostEmailConfirmation, InquiryEmailConfirmation, PartnerEmailConfirmation

#from app.auth import CurrentUser



router = APIRouter(prefix="/email", tags=["Email"])
logger = logging.getLogger(__name__)
email_service = EmailService()



@router.post("/newsletter/welcome", status_code=status.HTTP_200_OK)
async def send_newsletter_welcome_email(email: EmailBaseSchema):
    try:
        logger.info(f"Sending email")
        await email_service.send_welcome_email(email_to=email.email)
        logger.info("Email Sent")
        return {"message": "success"}
    except Exception:
        logger.exception("Email Not Sent")
        return {"message": "failed"}


@router.post("/trip/confirmation", status_code=status.HTTP_200_OK)
async def send_trip_confirmation_email(email: TripEmailConfirmation):
    try:
        logger.info(f"Sending email")
        await email_service.send_plan_trip_confirmation(email_to=email.email_to,destination=email.destination,first_name=email.first_name,second_name=email.second_name, reference=email.reference, start_date=email.start_date,end_date=email.end_date)
        logger.info("Email Sent")
        return {"message": "success"}
    except Exception:
        logger.exception("Email Not Sent")
        return {"message": "failed"}


@router.post("/member/confirmation", status_code=status.HTTP_200_OK)
async def send_member_confirmation_email(email: MembershipEmailConfirmation):
    try:
        logger.info(f"Sending email")
        await email_service.send_membership_confirmation(email_to=email.email_to,full_name=email.full_name,club=email.club)
        logger.info("Email Sent")
        return {"message": "success"}
    except Exception:
        logger.exception("Email Not Sent")
        return {"message": "failed"}

@router.post("/host/confirmation", status_code=status.HTTP_200_OK)
async def send_host_confirmation_email(email: HostEmailConfirmation):
    try:
        logger.info(f"Sending email")
        await email_service.send_host_confirmation(email_to=email.email_to, full_name=email.full_name,
                                                          company=email.company)
        logger.info("Email Sent")
        return {"message": "success"}
    except Exception:
        logger.exception("Email Not Sent")
        return {"message": "failed"}

@router.post("/inquiry/confirmation", status_code=status.HTTP_200_OK)
async def send_inquiry_confirmation_email(email: InquiryEmailConfirmation):
    try:
        logger.info(f"Sending email")
        await email_service.send_inquiry_confirmation(email_to=email.email_to, full_name=email.full_name,
                                                          topic=email.topic,)
        logger.info("Email Sent")
        return {"message": "success"}
    except Exception:
        logger.exception("Email Not Sent")
        return {"message": "failed"}


@router.post("/partner/confirmation", status_code=status.HTTP_200_OK)
async def send_partner_confirmation_email(email: PartnerEmailConfirmation):
    try:
        logger.info(f"Sending email")
        await email_service.send_partner_confirmation(email_to=email.email_to, partner=email.partner,
                                                      partner_type=email.partner_type )
        logger.info("Email Sent")
        return {"message": "success"}
    except Exception:
        logger.exception("Email Not Sent")
        return {"message": "failed"}




