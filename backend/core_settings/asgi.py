# Clean Architecture Refactor - Original Implementation
import os
from django.core.asgi import get_asgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core_settings.settings.development')

application = get_asgi_application()
