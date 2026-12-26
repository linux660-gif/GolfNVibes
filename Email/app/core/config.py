from pydantic_settings import BaseSettings, SettingsConfigDict
class Settings(BaseSettings):
    mail_username: str
    mail_password: str
    mail_from: str
    mail_server: str
    mail_port: int = 465
    mail_starttls: bool = False
    mail_ssl_tls: bool = True
    use_credentials: bool = True
    validate_certs: bool = True
   
    model_config = SettingsConfigDict(env_file="/home/nusytech/Documents/Software Engineering/Projects/GolfNVibes/Email/.env")


    



settings = Settings()  # type: ignore




