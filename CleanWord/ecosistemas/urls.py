
from django.urls import path
from . import views

urlpatterns = [
    path('', views.inicio, name='inicio'),
    path('ecosistemas/', views.ecosistemas, name='ecosistemas'),
    path('ecosistemas/<slug:zona>/', views.detalle_zona, name='detalle_zona'),
]
