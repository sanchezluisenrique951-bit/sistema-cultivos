from rest_framework import serializers
from .models import Bitacora, Cultivos, Gasto, Recoleccion
class CultivosSerializer(serializers.ModelSerializer):
  class Meta:
    model = Cultivos
    fields = '__all__'
CultivoSerializer = CultivosSerializer
class BitacoraSerializer(serializers.ModelSerializer):
  class Meta:
    model = Bitacora
    fields = '__all__'
class GastoSerializer(serializers.ModelSerializer):
  class Meta:
    model = Gasto
    fields = '__all__'
class RecoleccionSerializer(serializers.ModelSerializer):
  class Meta:
    model = Recoleccion
    fields = '__all__'