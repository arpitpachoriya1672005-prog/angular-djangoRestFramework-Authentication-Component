# Clean Architecture Refactor - Original Implementation
from django.apps import AppConfig

class ProfilesConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'apps.user_data'

    def ready(self):
        import apps.user_data.signals
