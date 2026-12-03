from django.db import models
class Cultivos(models.Model):
    nombre = models.CharField(max_length=50)
    tipo = models.CharField(max_length=50)
    tiempo_cosecha_dias = models.IntegerField()
    clima_ideal = models.CharField(max_length=50)
    descripcion = models.TextField(blank=True, null=True)
    cuidados = models.TextField(blank=True, null=True)
    temperatura_ideal = models.CharField(max_length=50, blank=True, null=True)

    def __str__(self):
        return self.nombre

    class Meta:
        db_table = "cultivos"
class Bitacora(models.Model):
    cultivo = models.ForeignKey(
        Cultivos, on_delete=models.CASCADE, db_column="cultivo_id"
    )
    actividad = models.CharField(max_length=100)
    tipo_tarea = models.CharField(max_length=50)
    fecha = models.DateField(auto_now_add=True)
    observaciones = models.TextField(blank=True, null=True)
    def __str__(self):
        return f"{self.actividad} - {self.cultivo.nombre}"
    class Meta:
        db_table = "bitacora"
class Gasto(models.Model):
    concepto = models.CharField(max_length=100)
    tipo = models.CharField(max_length=50)
    monto = models.DecimalField(max_digits=10, decimal_places=2)
    fecha = models.DateField(auto_now_add=True)
    def __str__(self):
        return f"{self.concepto} - ${self.monto}"
    class Meta:
        db_table = "gastos"
class Recoleccion(models.Model):
    cultivo = models.ForeignKey(
        Cultivos, on_delete=models.CASCADE, db_column="cultivo_id"
    )
    cantidad_recolectada = models.DecimalField(
        max_digits=10, decimal_places=2)
    ganancia_total = models.DecimalField(max_digits=10, decimal_places=2)
    fecha_recoleccion = models.DateField(auto_now_add=True)
    def __str__(self):
        return f"Recolección - ${self.ganancia_total}"
    class Meta:
        db_table = "recoleccion"