from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import (
    BitacoraViewSet,
    CultivoViewSet,
    GastoViewSet,
    RecoleccionViewSet,
    ai_assistant_view,
    login_view,
    recuperar_password,
    register_view,
)

router = DefaultRouter()
router.register(r'cultivos', CultivoViewSet)
router.register(r'bitacora', BitacoraViewSet)
router.register(r'gastos', GastoViewSet)
router.register(r'recoleccion', RecoleccionViewSet)

urlpatterns = [
    path('login/', login_view, name='api_login'),
    path('register/', register_view, name='api_register'),
    path('recuperar/', recuperar_password, name='api_recuperar'),
    path('ia/', ai_assistant_view, name='api_ia'),
    path('', include(router.urls)),
]