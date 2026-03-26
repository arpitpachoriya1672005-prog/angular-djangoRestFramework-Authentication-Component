# Clean Architecture Refactor - Original Implementation
import os
from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core_settings.settings.development')

application = get_wsgi_application()
