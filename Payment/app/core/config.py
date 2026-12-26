from pydantic_settings import BaseSettings, SettingsConfigDict
class Settings(BaseSettings):
    postgres_user: str
    postgres_password: str
    postgres_db: str
    database_url: str
    mpesa_short_code:str
    mpesa_base_url: str
    mpesa_consumer_key: str
    mpesa_consumer_secret: str
    mpesa_password:str
    mpesa_party_a: str
    mpesa_party_b: str
    mpesa_callback_url:str
    mpesa_transaction_type:str
    paypal_base_url: str
    paypal_client_id: str
    paypal_client_secret: str
    stripe_endpoint_secret: str
    stripe_secret_key: str
    model_config = SettingsConfigDict(env_file="/home/nusytech/Documents/Software Engineering/Projects/GolfNVibes/Payments/.env")


    



settings = Settings()  # type: ignore




