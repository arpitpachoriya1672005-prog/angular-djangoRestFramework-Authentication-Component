# Clean Architecture Refactor - Original Implementation
from django.apps import AppConfig

class AuthenticationConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'apps.auth_flow'

    def ready(self):
        import apps.auth_flow.signals
