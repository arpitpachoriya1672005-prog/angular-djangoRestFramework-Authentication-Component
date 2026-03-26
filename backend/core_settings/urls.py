# Clean Architecture Refactor - Original Implementation
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

from apps.shared.views import api_root_view

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/', api_root_view, name='api-root'),
    path('api/v1/auth/', include('apps.auth_flow.urls')),
    path('api/v1/users/', include('apps.accounts.urls')),
    path('api/v1/profiles/', include('apps.user_data.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
