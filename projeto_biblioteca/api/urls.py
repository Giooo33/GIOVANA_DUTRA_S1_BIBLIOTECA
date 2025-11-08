# api/urls.py (novo arquivo)
from django.urls import path
from .views import LogoutView

urlpatterns = [
    path('logout/', LogoutView.as_view(), name='api_logout'),
]