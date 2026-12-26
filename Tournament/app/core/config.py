from pydantic_settings import BaseSettings, SettingsConfigDict
class Settings(BaseSettings):
    app_env:str
    debug:bool
    postgres_password:str
    postgres_db:str
    postgres_user:str
    database_url:str
    algorithm:str = "HS256"
    access_token_secret_key :str 
    access_token_expire_time_minutes:int = 10
    model_config = SettingsConfigDict(env_file="/home/nusytech/Documents/Software Engineering/Projects/GolfNVibes/Tournaments/.env")


    



settings = Settings()  # type: ignore




