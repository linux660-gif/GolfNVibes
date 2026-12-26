from pydantic_settings import BaseSettings, SettingsConfigDict
class Settings(BaseSettings):
    app_env:str
    debug:bool
    postgres_password:str
    postgres_db:str
    postgres_user:str
    database_url:str
 
    model_config = SettingsConfigDict(env_file="Inquiries/.env")

settings = Settings()  # type: ignore




